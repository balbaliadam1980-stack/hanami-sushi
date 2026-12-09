/**
 * @file catalog.service.ts
 * @description Requêtes du catalogue et recherche plein texte.
 * @author Adam Foued Balbali
 * @copyright 2026 Adam Foued Balbali — projet Hanami Sushi du livre « Angular 22 par la pratique »
 */

import { query } from '../db/pool.ts';

export interface ProductFilters {
  category?: string;
  q?: string;
  vegetarian?: boolean;
  sort?: 'price_asc' | 'price_desc' | 'name';
}

/** Projection SQL commune : noms de colonnes en camelCase pour le JSON. */
const PRODUCT_SELECT = `
  SELECT p.id, p.slug, p.name, p.description,
         p.price_cents   AS "priceCents",
         p.pieces,
         p.image_url     AS "imageUrl",
         p.is_vegetarian AS "isVegetarian",
         p.is_spicy      AS "isSpicy",
         p.is_available  AS "isAvailable",
         p.stock, p.tags,
         c.slug          AS "categorySlug",
         c.name          AS "categoryName",
         coalesce(array_agg(pa.allergen_code ORDER BY pa.allergen_code)
                  FILTER (WHERE pa.allergen_code IS NOT NULL), '{}') AS allergens
  FROM products p
  JOIN categories c ON c.id = p.category_id
  LEFT JOIN product_allergens pa ON pa.product_id = p.id`;

const SORTS = {
  price_asc: 'p.price_cents ASC',
  price_desc: 'p.price_cents DESC',
  name: 'p.name ASC',
} as const;

export async function listCategories() {
  return query(`SELECT id, slug, name FROM categories ORDER BY position`);
}

export async function listProducts(f: ProductFilters) {
  const where: string[] = ['p.is_available'];
  const params: unknown[] = [];

  if (f.category) {
    params.push(f.category);
    where.push(`c.slug = $${params.length}`);
  }
  if (f.vegetarian) where.push('p.is_vegetarian');
  if (f.q) {
    // Recherche plein texte en français + repli « ILIKE » pour les préfixes
    params.push(f.q);
    where.push(`(p.search_vector @@ websearch_to_tsquery('french', $${params.length})
                 OR unaccent(p.name) ILIKE unaccent('%' || $${params.length} || '%'))`);
  }
  const order = SORTS[f.sort ?? 'name'] ?? SORTS.name;

  return query(
    `${PRODUCT_SELECT}
     WHERE ${where.join(' AND ')}
     GROUP BY p.id, c.slug, c.name, c.position
     ORDER BY ${f.sort ? order : 'c.position, ' + order}`,
    params,
  );
}

export async function getProductBySlug(slug: string) {
  const [product] = await query(
    `${PRODUCT_SELECT} WHERE p.slug = $1 GROUP BY p.id, c.slug, c.name`, [slug]);
  return product ?? null;
}

export async function listAllergens() {
  return query(`SELECT code, label FROM allergens ORDER BY label`);
}
