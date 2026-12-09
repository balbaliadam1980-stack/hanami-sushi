/**
 * @file auth.ts
 * @description Middlewares d'authentification JWT et de contrôle du rôle.
 * @author Adam Foued Balbali
 * @copyright 2026 Adam Foued Balbali — projet Hanami Sushi du livre « Angular 22 par la pratique »
 */

import type { RequestHandler } from 'express';
import jwt from 'jsonwebtoken';
import { env } from '../config/env.ts';
import { HttpError } from '../utils/http-error.ts';

export interface AuthUser {
  sub: string;              // identifiant utilisateur (uuid)
  email: string;
  role: 'CUSTOMER' | 'ADMIN';
}

declare global {
  namespace Express {
    interface Request { user?: AuthUser }
  }
}

/** Vérifie l'en-tête « Authorization: Bearer <jeton> ». */
export const requireAuth: RequestHandler = (req, _res, next) => {
  const header = req.headers.authorization ?? '';
  const [scheme, token] = header.split(' ');
  if (scheme !== 'Bearer' || !token) return next(HttpError.unauthorized());
  try {
    req.user = jwt.verify(token, env.JWT_SECRET) as AuthUser;
    next();
  } catch {
    next(HttpError.unauthorized('Jeton invalide ou expiré'));
  }
};

/** Doit être placé après requireAuth. */
export const requireAdmin: RequestHandler = (req, _res, next) =>
  req.user?.role === 'ADMIN' ? next() : next(HttpError.forbidden());
