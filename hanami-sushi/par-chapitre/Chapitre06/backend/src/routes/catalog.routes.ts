/**
 * @file catalog.routes.ts
 * @description Routes du catalogue et du flux temps réel.
 * @author Adam Foued Balbali
 * @copyright 2026 Adam Foued Balbali — projet Hanami Sushi du livre « Angular 22 par la pratique »
 */

import { Router } from 'express';
import * as catalog from '../services/catalog.service.ts';
import { subscribe } from '../services/catalog-events.service.ts';
import { HttpError } from '../utils/http-error.ts';

export const catalogRouter = Router();

// GET /api/categories
catalogRouter.get('/categories', async (_req, res) => {
  res.json(await catalog.listCategories());
});

// GET /api/allergens
catalogRouter.get('/allergens', async (_req, res) => {
  res.set('Cache-Control', 'public, max-age=3600');
  res.json(await catalog.listAllergens());
});

// GET /api/products?category=makis&q=saumon&vegetarian=true&sort=price_asc
catalogRouter.get('/products', async (req, res) => {
  // Les données évoluent (stock, prix) : pas de cache navigateur
  res.set('Cache-Control', 'no-cache');
  const { category, q, vegetarian, sort } = req.query as Record<string, string | undefined>;
  res.json(await catalog.listProducts({
    category,
    q: q?.trim() || undefined,
    vegetarian: vegetarian === 'true',
    sort: sort as catalog.ProductFilters['sort'],
  }));
});

// GET /api/products/:slug
catalogRouter.get('/products/:slug', async (req, res) => {
  const product = await catalog.getProductBySlug(req.params.slug);
  if (!product) throw HttpError.notFound('Produit introuvable');
  res.json(product);
});

// GET /api/catalog/events — flux temps réel des changements (Server-Sent Events)
catalogRouter.get('/catalog/events', (_req, res) => {
  subscribe(res);
});
