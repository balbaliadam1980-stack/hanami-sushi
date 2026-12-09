/**
 * @file payments.routes.ts
 * @description Webhook de paiement Stripe.
 * @author Adam Foued Balbali
 * @copyright 2026 Adam Foued Balbali — projet Hanami Sushi du livre « Angular 22 par la pratique »
 */

import express, { Router } from 'express';
import { handleWebhook } from '../services/payment.service.ts';

export const paymentsRouter = Router();

// Stripe exige le corps BRUT pour vérifier la signature du webhook
paymentsRouter.post('/webhook', express.raw({ type: 'application/json' }), async (req, res) => {
  await handleWebhook(req.body as Buffer, req.headers['stripe-signature'] as string);
  res.json({ received: true });
});
