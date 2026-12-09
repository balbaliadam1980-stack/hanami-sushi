/**
 * @file order.service.ts
 * @description Création des commandes : contrôles, frais de livraison, stock.
 * @author Adam Foued Balbali
 * @copyright 2026 Adam Foued Balbali — projet Hanami Sushi du livre « Angular 22 par la pratique »
 */

import { env } from '../config/env.ts';
import { query, withTransaction } from '../db/pool.ts';
import type { CreateOrderDto } from '../schemas/order.schema.ts';
import { HttpError } from '../utils/http-error.ts';

interface PricedProduct {
  id: string;
  name: string;
  priceCents: number;
  stock: number;
  isAvailable: boolean;
}

/** Frais de livraison : offerts au-delà d'un seuil, nuls en retrait. */
export function computeDeliveryFee(subtotal: number, mode: 'DELIVERY' | 'PICKUP'): number {
  if (mode === 'PICKUP' || subtotal >= env.FREE_DELIVERY_FROM_CENTS) return 0;
  return env.DELIVERY_FEE_CENTS;
}

/**
 * Crée une commande de façon atomique :
 *  1. verrouille les produits (SELECT … FOR UPDATE) ;
 *  2. recalcule les prix côté serveur (on ne fait JAMAIS confiance au client) ;
 *  3. décrémente le stock et insère commande + lignes.
 */
export async function createOrder(userId: string, dto: CreateOrderDto) {
  const slot = new Date(dto.slotStart);
  if (slot.getTime() < Date.now() + 30 * 60_000) {
    throw HttpError.badRequest('Le créneau doit être au moins 30 minutes après la commande');
  }

  return withTransaction(async (db) => {
    const ids = dto.items.map((i) => i.productId);
    const { rows: products } = await db.query<PricedProduct>(
      `SELECT id, name, price_cents AS "priceCents", stock, is_available AS "isAvailable"
       FROM products WHERE id = ANY($1::uuid[]) FOR UPDATE`,
      [ids],
    );
    const byId = new Map(products.map((p) => [p.id, p]));

    let subtotal = 0;
    for (const item of dto.items) {
      const p = byId.get(item.productId);
      if (!p || !p.isAvailable) throw HttpError.badRequest(`Produit indisponible : ${item.productId}`);
      if (p.stock < item.quantity) throw HttpError.conflict(`Stock insuffisant pour « ${p.name} »`);
      subtotal += p.priceCents * item.quantity;
    }
    if (subtotal < env.MIN_ORDER_CENTS) {
      throw HttpError.badRequest(
        `Minimum de commande : ${(env.MIN_ORDER_CENTS / 100).toFixed(2)} €`);
    }
    const deliveryFee = computeDeliveryFee(subtotal, dto.deliveryMode);

    const { rows: [order] } = await db.query<{ id: string; number: string; totalCents: number }>(
      `INSERT INTO orders (user_id, delivery_mode, delivery_address, slot_start,
                           subtotal_cents, delivery_cents, note)
       VALUES ($1, $2, $3, $4, $5, $6, $7)
       RETURNING id, number, total_cents AS "totalCents"`,
      [userId, dto.deliveryMode, dto.address ?? null, slot, subtotal, deliveryFee, dto.note ?? null],
    );

    for (const item of dto.items) {
      const p = byId.get(item.productId)!;
      await db.query(
        `INSERT INTO order_items (order_id, product_id, product_name, unit_price_cents, quantity)
         VALUES ($1, $2, $3, $4, $5)`,
        [order.id, p.id, p.name, p.priceCents, item.quantity],
      );
      await db.query(`UPDATE products SET stock = stock - $2 WHERE id = $1`, [p.id, item.quantity]);
    }
    return { ...order, subtotalCents: subtotal, deliveryCents: deliveryFee };
  });
}

const ORDER_SELECT = `
  SELECT o.id, o.number, o.status, o.delivery_mode AS "deliveryMode",
         o.delivery_address AS "deliveryAddress", o.slot_start AS "slotStart",
         o.subtotal_cents AS "subtotalCents", o.delivery_cents AS "deliveryCents",
         o.total_cents AS "totalCents", o.created_at AS "createdAt",
         json_agg(json_build_object(
           'productId', oi.product_id, 'name', oi.product_name,
           'unitPriceCents', oi.unit_price_cents, 'quantity', oi.quantity)) AS items
  FROM orders o JOIN order_items oi ON oi.order_id = o.id`;

export function listOrdersOfUser(userId: string) {
  return query(`${ORDER_SELECT} WHERE o.user_id = $1
                GROUP BY o.id ORDER BY o.created_at DESC`, [userId]);
}

export async function getOrder(id: string, userId?: string) {
  const params: unknown[] = [id];
  let filter = 'o.id = $1';
  if (userId) { params.push(userId); filter += ' AND o.user_id = $2'; }
  const [order] = await query(`${ORDER_SELECT} WHERE ${filter} GROUP BY o.id`, params);
  if (!order) throw HttpError.notFound('Commande introuvable');
  return order;
}

export function listAllOrders(status?: string) {
  return status
    ? query(`${ORDER_SELECT} WHERE o.status = $1 GROUP BY o.id ORDER BY o.slot_start`, [status])
    : query(`${ORDER_SELECT} GROUP BY o.id ORDER BY o.created_at DESC LIMIT 200`);
}

export async function updateStatus(id: string, status: string, paymentRef?: string) {
  const [row] = await query(
    `UPDATE orders SET status = $2, payment_ref = coalesce($3, payment_ref)
     WHERE id = $1 RETURNING id, number, status`,
    [id, status, paymentRef ?? null],
  );
  if (!row) throw HttpError.notFound('Commande introuvable');
  return row;
}
