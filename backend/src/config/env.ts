/**
 * @file env.ts
 * @description Lecture et validation des variables d'environnement (Zod).
 * @author Adam Foued Balbali
 * @copyright 2026 Adam Foued Balbali — projet Hanami Sushi du livre « Angular 22 par la pratique »
 */

import { z } from 'zod';

/** Validation stricte des variables d'environnement au démarrage. */
const EnvSchema = z.object({
  NODE_ENV: z.enum(['development', 'test', 'production']).default('development'),
  PORT: z.coerce.number().int().default(3000),
  CORS_ORIGIN: z.string().default('http://localhost:4200'),
  DATABASE_URL: z.string().url(),
  JWT_SECRET: z.string().min(32, 'JWT_SECRET doit contenir au moins 32 caractères'),
  JWT_EXPIRES_IN: z.string().default('2h'),
  STRIPE_SECRET_KEY: z.string().optional().default(''),
  STRIPE_WEBHOOK_SECRET: z.string().optional().default(''),
  FRONTEND_URL: z.string().url().default('http://localhost:4200'),
  DELIVERY_FEE_CENTS: z.coerce.number().int().default(390),
  FREE_DELIVERY_FROM_CENTS: z.coerce.number().int().default(3500),
  MIN_ORDER_CENTS: z.coerce.number().int().default(1500),
});

export type Env = z.infer<typeof EnvSchema>;

const parsed = EnvSchema.safeParse(process.env);
if (!parsed.success) {
  console.error('❌ Configuration invalide :', z.prettifyError(parsed.error));
  process.exit(1);
}

export const env: Env = parsed.data;
