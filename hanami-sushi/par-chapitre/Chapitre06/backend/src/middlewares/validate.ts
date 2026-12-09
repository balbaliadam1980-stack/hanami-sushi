/**
 * @file validate.ts
 * @description Middleware de validation des requêtes avec Zod.
 * @author Adam Foued Balbali
 * @copyright 2026 Adam Foued Balbali — projet Hanami Sushi du livre « Angular 22 par la pratique »
 */

import type { RequestHandler } from 'express';
import type { ZodType } from 'zod';

/** Valide req.body avec un schéma Zod et remplace le corps par la version typée. */
export const validateBody =
  (schema: ZodType): RequestHandler =>
  (req, _res, next) => {
    req.body = schema.parse(req.body);
    next();
  };
