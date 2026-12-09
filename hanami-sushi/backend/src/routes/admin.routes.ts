/**
 * @file admin.routes.ts
 * @description Routes de l'administration (statistiques, commandes, produits).
 * @author Adam Foued Balbali
 * @copyright 2026 Adam Foued Balbali — projet Hanami Sushi du livre « Angular 22 par la pratique »
 */

import { Router } from 'express';
import { query, withTransaction } from '../db/pool.ts';
import { requireAdmin, requireAuth } from '../middlewares/auth.ts';
import { validateBody } from '../middlewares/validate.ts';
import { UpdateStatusSchema } from '../schemas/order.schema.ts';
import { ProductInputSchema, type ProductInput } from '../schemas/product.schema.ts';
import * as orders from '../services/order.service.ts';
import { HttpError } from '../utils/http-error.ts';

export const adminRouter = Router();
adminRouter.use(requireAuth, requireAdmin);

// ---------- Tableau de bord ----------
adminRouter.get('/stats', async (_req, res) => {
  const [today] = await query(
    `SELECT count(*)::int AS orders, coalesce(sum(total_cents), 0)::int AS "revenueCents"
     FROM orders WHERE created_at::date = current_date AND status <> 'CANCELLED'`);
  const daily = await query(`SELECT * FROM v_daily_sales LIMIT 14`);
  const top = await query(`SELECT * FROM v_top_products LIMIT 5`);
  res.json({ today, daily, top });
});

// ---------- Commandes ----------
adminRouter.get('/orders', async (req, res) => {
  res.json(await orders.listAllOrders(req.query.status as string | undefined));
});

adminRouter.patch('/orders/:id/status', validateBody(UpdateStatusSchema), async (req, res) => {
  res.json(await orders.updateStatus(req.params.id as string, req.body.status));
});

// ---------- Produits ----------
async function saveProduct(p: ProductInput, id?: string) {
  return withTransaction(async (db) => {
    const values = [p.categoryId, p.slug, p.name, p.description, p.priceCents, p.pieces,
      p.imageUrl ?? null, p.isVegetarian, p.isSpicy, p.isAvailable, p.stock, JSON.stringify(p.tags)];
    const sql = id
      ? `UPDATE products SET category_id=$1, slug=$2, name=$3, description=$4, price_cents=$5,
           pieces=$6, image_url=$7, is_vegetarian=$8, is_spicy=$9, is_available=$10,
           stock=$11, tags=$12 WHERE id=$13 RETURNING id`
      : `INSERT INTO products (category_id, slug, name, description, price_cents, pieces,
           image_url, is_vegetarian, is_spicy, is_available, stock, tags)
         VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12) RETURNING id`;
    const { rows } = await db.query<{ id: string }>(sql, id ? [...values, id] : values);
    if (!rows[0]) throw HttpError.notFound('Produit introuvable');
    const productId = rows[0].id;

    await db.query(`DELETE FROM product_allergens WHERE product_id = $1`, [productId]);
    if (p.allergens.length) {
      await db.query(
        `INSERT INTO product_allergens (product_id, allergen_code)
         SELECT $1, unnest($2::text[])`, [productId, p.allergens]);
    }
    return { id: productId };
  });
}

adminRouter.post('/products', validateBody(ProductInputSchema), async (req, res) => {
  res.status(201).json(await saveProduct(req.body));
});

adminRouter.put('/products/:id', validateBody(ProductInputSchema), async (req, res) => {
  res.json(await saveProduct(req.body, req.params.id as string));
});

// Suppression « logique » : le produit reste lié aux anciennes commandes
adminRouter.delete('/products/:id', async (req, res) => {
  await query(`UPDATE products SET is_available = false WHERE id = $1`, [req.params.id]);
  res.status(204).end();
});
