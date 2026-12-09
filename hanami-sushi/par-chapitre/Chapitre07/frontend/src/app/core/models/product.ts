/**
 * @file product.ts
 * @description Modèles du catalogue : produits, catégories, allergènes, filtres.
 * @author Adam Foued Balbali
 * @copyright 2026 Adam Foued Balbali — projet Hanami Sushi du livre « Angular 22 par la pratique »
 */

/** Produit tel que renvoyé par GET /api/products */
export interface Product {
  id: string;
  slug: string;
  name: string;
  description: string;
  priceCents: number;
  pieces: number;
  imageUrl: string | null;
  isVegetarian: boolean;
  isSpicy: boolean;
  isAvailable: boolean;
  stock: number;
  tags: string[];
  categorySlug: string;
  categoryName: string;
  allergens: string[];
}

export interface Category {
  id: number;
  slug: string;
  name: string;
}

export interface Allergen {
  code: string;
  label: string;
}

export type ProductSort = 'name' | 'price_asc' | 'price_desc';

export interface ProductFilters {
  category: string | null;
  q: string;
  vegetarian: boolean;
  sort: ProductSort;
}
