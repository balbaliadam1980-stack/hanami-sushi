/**
 * @file error.ts
 * @description Gestion centralisée des erreurs et des routes inconnues.
 * @author Adam Foued Balbali
 * @copyright 2026 Adam Foued Balbali — projet Hanami Sushi du livre « Angular 22 par la pratique »
 */

import type { ErrorRequestHandler, RequestHandler } from 'express';
import { ZodError } from 'zod';
import { HttpError } from '../utils/http-error.ts';

export const notFound: RequestHandler = (_req, _res, next) =>
  next(HttpError.notFound('Route inconnue'));

/** Gestionnaire d'erreurs centralisé : format JSON homogène (RFC 9457 simplifié). */
export const errorHandler: ErrorRequestHandler = (err, req, res, _next) => {
  if (err instanceof ZodError) {
    res.status(400).json({ status: 400, title: 'Données invalides', errors: err.issues });
    return;
  }
  if (err instanceof HttpError) {
    res.status(err.status).json({ status: err.status, title: err.message, details: err.details });
    return;
  }
  // Violation de contrainte d'unicité PostgreSQL
  if (err?.code === '23505') {
    res.status(409).json({ status: 409, title: 'Cette ressource existe déjà' });
    return;
  }
  req.log?.error(err);
  res.status(500).json({ status: 500, title: 'Erreur interne du serveur' });
};
