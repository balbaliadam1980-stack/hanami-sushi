/**
 * @file auth.schema.ts
 * @description Schémas Zod de l'authentification.
 * @author Adam Foued Balbali
 * @copyright 2026 Adam Foued Balbali — projet Hanami Sushi du livre « Angular 22 par la pratique »
 */

import { z } from 'zod';

export const RegisterSchema = z.object({
  email: z.email('Adresse e-mail invalide').toLowerCase(),
  password: z
    .string()
    .min(10, 'Au moins 10 caractères')
    .regex(/[A-Z]/, 'Au moins une majuscule')
    .regex(/[0-9]/, 'Au moins un chiffre'),
  firstName: z.string().trim().min(2).max(80),
  lastName: z.string().trim().min(2).max(80),
  phone: z.string().regex(/^0[1-9][0-9]{8}$/, 'Numéro français à 10 chiffres').optional(),
});
export type RegisterDto = z.infer<typeof RegisterSchema>;

export const LoginSchema = z.object({
  email: z.email().toLowerCase(),
  password: z.string().min(1),
});
export type LoginDto = z.infer<typeof LoginSchema>;
