/**
 * @file app.ts
 * @description Création de l'application Express : middlewares et routes.
 * @author Adam Foued Balbali
 * @copyright 2026 Adam Foued Balbali — projet Hanami Sushi du livre « Angular 22 par la pratique »
 */

import cors from 'cors';
import express from 'express';
import helmet from 'helmet';
import { pinoHttp } from 'pino-http';
import { env } from './config/env.ts';
import { pool } from './db/pool.ts';
import { errorHandler, notFound } from './middlewares/error.ts';
import { adminRouter } from './routes/admin.routes.ts';
import { authRouter } from './routes/auth.routes.ts';
import { catalogRouter } from './routes/catalog.routes.ts';
import { ordersRouter } from './routes/orders.routes.ts';
import { paymentsRouter } from './routes/payments.routes.ts';

export function createApp() {
  const app = express();
  app.disable('x-powered-by');
  app.set('trust proxy', 1);            // derrière Nginx

  app.use(helmet());
  app.use(cors({ origin: env.CORS_ORIGIN.split(','), credentials: false }));
  if (env.NODE_ENV !== 'test') app.use(pinoHttp());

  // Le webhook doit être déclaré AVANT express.json()
  app.use('/api/payments', paymentsRouter);
  app.use(express.json({ limit: '100kb' }));

  app.get('/api/health', async (_req, res) => {
    await pool.query('SELECT 1');
    res.json({ status: 'ok', time: new Date().toISOString() });
  });

  app.use('/api', catalogRouter);
  app.use('/api/auth', authRouter);
  app.use('/api/orders', ordersRouter);
  app.use('/api/admin', adminRouter);

  app.use(notFound);
  app.use(errorHandler);
  return app;
}
