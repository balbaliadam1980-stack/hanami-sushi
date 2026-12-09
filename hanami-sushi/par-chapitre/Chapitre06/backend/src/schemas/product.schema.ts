/**
 * @file product.schema.ts
 * @description Schémas Zod des produits.
 * @author Adam Foued Balbali
 * @copyright 2026 Adam Foued Balbali — projet Hanami Sushi du livre « Angular 22 par la pratique »
 */

import { z } from 'zod';

export const ProductInputSchema = z.object({
  categoryId: z.int().positive(),
  slug: z.string().regex(/^[a-z0-9-]+$/, 'Minuscules, chiffres et tirets uniquement'),
  name: z.string().trim().min(2).max(120),
  description: z.string().max(2000).default(''),
  priceCents: z.int().positive(),
  pieces: z.int().positive().default(1),
  imageUrl: z.string().max(255).optional(),
  isVegetarian: z.boolean().default(false),
  isSpicy: z.boolean().default(false),
  isAvailable: z.boolean().default(true),
  stock: z.int().min(0).default(100),
  allergens: z.array(z.string()).default([]),
  tags: z.array(z.string()).default([]),
});
export type ProductInput = z.infer<typeof ProductInputSchema>;
