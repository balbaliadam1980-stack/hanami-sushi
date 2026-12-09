/**
 * @file order.schema.ts
 * @description Schémas Zod des commandes.
 * @author Adam Foued Balbali
 * @copyright 2026 Adam Foued Balbali — projet Hanami Sushi du livre « Angular 22 par la pratique »
 */

import { z } from 'zod';

export const AddressSchema = z.object({
  street: z.string().trim().min(5).max(160),
  postalCode: z.string().regex(/^[0-9]{5}$/, 'Code postal à 5 chiffres'),
  city: z.string().trim().min(2).max(80),
  instructions: z.string().max(255).optional(),
});

export const CreateOrderSchema = z
  .object({
    items: z
      .array(z.object({
        productId: z.uuid(),
        quantity: z.int().min(1).max(50),
      }))
      .min(1, 'Le panier est vide'),
    deliveryMode: z.enum(['DELIVERY', 'PICKUP']),
    address: AddressSchema.optional(),
    slotStart: z.iso.datetime({ offset: true }),
    note: z.string().max(500).optional(),
  })
  .refine((o) => o.deliveryMode === 'PICKUP' || o.address, {
    message: 'Adresse obligatoire pour une livraison',
    path: ['address'],
  });
export type CreateOrderDto = z.infer<typeof CreateOrderSchema>;

export const UpdateStatusSchema = z.object({
  status: z.enum(['PAID', 'PREPARING', 'DELIVERING', 'DELIVERED', 'CANCELLED']),
});
