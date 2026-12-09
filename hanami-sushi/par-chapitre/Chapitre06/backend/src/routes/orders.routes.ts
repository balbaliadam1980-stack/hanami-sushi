/**
 * @file orders.routes.ts
 * @description Routes des commandes du client.
 * @author Adam Foued Balbali
 * @copyright 2026 Adam Foued Balbali — projet Hanami Sushi du livre « Angular 22 par la pratique »
 */

import { Router } from 'express';
import { requireAuth } from '../middlewares/auth.ts';
import { validateBody } from '../middlewares/validate.ts';
import { CreateOrderSchema } from '../schemas/order.schema.ts';
import * as orders from '../services/order.service.ts';
import { createCheckoutSession } from '../services/payment.service.ts';

export const ordersRouter = Router();
ordersRouter.use(requireAuth);

// POST /api/orders — création d'une commande (statut PENDING)
ordersRouter.post('/', validateBody(CreateOrderSchema), async (req, res) => {
  const order = await orders.createOrder(req.user!.sub, req.body);
  res.status(201).location(`/api/orders/${order.id}`).json(order);
});

// GET /api/orders — historique du client connecté
ordersRouter.get('/', async (req, res) => {
  res.json(await orders.listOrdersOfUser(req.user!.sub));
});

// GET /api/orders/:id
ordersRouter.get('/:id', async (req, res) => {
  res.json(await orders.getOrder(req.params.id, req.user!.sub));
});

// POST /api/orders/:id/checkout — démarre le paiement
ordersRouter.post('/:id/checkout', async (req, res) => {
  res.json(await createCheckoutSession(req.params.id, req.user!.sub));
});
