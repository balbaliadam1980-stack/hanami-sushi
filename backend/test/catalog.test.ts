/**
 * @file catalog.test.ts
 * @description Tests de l'API avec Vitest et Supertest.
 * @author Adam Foued Balbali
 * @copyright 2026 Adam Foued Balbali — projet Hanami Sushi du livre « Angular 22 par la pratique »
 */

import request from 'supertest';
import { afterAll, describe, expect, it } from 'vitest';
import { createApp } from '../src/app.ts';
import { pool } from '../src/db/pool.ts';
import { computeDeliveryFee } from '../src/services/order.service.ts';

// Ces tests utilisent une base PostgreSQL de test (voir docker-compose.test.yml)
const app = createApp();
afterAll(() => pool.end());

describe('API catalogue', () => {
  it('GET /api/categories renvoie les catégories triées', async () => {
    const res = await request(app).get('/api/categories').expect(200);
    expect(res.body[0].slug).toBe('plateaux');
  });

  it('GET /api/products filtre les produits végétariens', async () => {
    const res = await request(app).get('/api/products?vegetarian=true').expect(200);
    expect(res.body.length).toBeGreaterThan(0);
    expect(res.body.every((p: { isVegetarian: boolean }) => p.isVegetarian)).toBe(true);
  });

  it('GET /api/products?q=saumon effectue une recherche plein texte', async () => {
    const res = await request(app).get('/api/products?q=saumon').expect(200);
    expect(res.body.map((p: { slug: string }) => p.slug)).toContain('maki-saumon');
  });

  it('GET /api/products/inconnu renvoie 404', async () => {
    await request(app).get('/api/products/inconnu').expect(404);
  });
});

describe('Sécurité', () => {
  it('refuse la création de commande sans jeton', async () => {
    await request(app).post('/api/orders').send({}).expect(401);
  });
  it('refuse l\'accès admin à un client', async () => {
    const login = await request(app).post('/api/auth/login')
      .send({ email: 'client@exemple.fr', password: 'Client#2026' }).expect(200);
    await request(app).get('/api/admin/stats')
      .set('Authorization', `Bearer ${login.body.token}`).expect(403);
  });
});

describe('Règles métier', () => {
  it('offre la livraison au-delà de 35 €', () => {
    expect(computeDeliveryFee(4000, 'DELIVERY')).toBe(0);
    expect(computeDeliveryFee(2000, 'DELIVERY')).toBe(390);
    expect(computeDeliveryFee(2000, 'PICKUP')).toBe(0);
  });
});
