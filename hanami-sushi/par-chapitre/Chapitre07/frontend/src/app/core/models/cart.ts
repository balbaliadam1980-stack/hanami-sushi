/**
 * @file cart.ts
 * @description Modèle d'une ligne de panier.
 * @author Adam Foued Balbali
 * @copyright 2026 Adam Foued Balbali — projet Hanami Sushi du livre « Angular 22 par la pratique »
 */

import type { Product } from './product';

/** Ligne de panier : on ne conserve que le strict nécessaire. */
export interface CartLine {
  productId: string;
  slug: string;
  name: string;
  imageUrl: string | null;
  unitPriceCents: number;
  quantity: number;
}

export const toCartLine = (p: Product, quantity = 1): CartLine => ({
  productId: p.id,
  slug: p.slug,
  name: p.name,
  imageUrl: p.imageUrl,
  unitPriceCents: p.priceCents,
  quantity,
});
