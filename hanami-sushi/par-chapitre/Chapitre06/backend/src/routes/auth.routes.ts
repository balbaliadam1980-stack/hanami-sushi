/**
 * @file auth.routes.ts
 * @description Routes d'inscription, de connexion et de profil.
 * @author Adam Foued Balbali
 * @copyright 2026 Adam Foued Balbali — projet Hanami Sushi du livre « Angular 22 par la pratique »
 */

import { Router } from 'express';
import rateLimit from 'express-rate-limit';
import { requireAuth } from '../middlewares/auth.ts';
import { validateBody } from '../middlewares/validate.ts';
import { LoginSchema, RegisterSchema } from '../schemas/auth.schema.ts';
import * as auth from '../services/auth.service.ts';

export const authRouter = Router();

// Limite les tentatives : 10 requêtes / 15 min / IP (anti force brute)
const authLimiter = rateLimit({ windowMs: 15 * 60_000, limit: 10, standardHeaders: 'draft-8' });

authRouter.post('/register', authLimiter, validateBody(RegisterSchema), async (req, res) => {
  res.status(201).json(await auth.register(req.body));
});

authRouter.post('/login', authLimiter, validateBody(LoginSchema), async (req, res) => {
  res.json(await auth.login(req.body));
});

authRouter.get('/me', requireAuth, async (req, res) => {
  res.json(await auth.me(req.user!.sub));
});
