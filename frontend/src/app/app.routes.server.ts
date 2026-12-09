/**
 * @file app.routes.server.ts
 * @description Mode de rendu de chaque route : SSR, prérendu ou rendu client.
 * @author Adam Foued Balbali
 * @copyright 2026 Adam Foued Balbali — projet Hanami Sushi du livre « Angular 22 par la pratique »
 */

import { RenderMode, type ServerRoute } from '@angular/ssr';

/** Stratégie de rendu par route : SSG, SSR ou rendu client. */
export const serverRoutes: ServerRoute[] = [
  // Accueil rendu à la demande : les meilleures ventes reflètent la carte du moment.
  // Le cache partagé d'une minute (Nginx/CDN) absorbe les pics de fréquentation.
  {
    path: '',
    renderMode: RenderMode.Server,
    headers: { 'Cache-Control': 'public, max-age=60, stale-while-revalidate=300' },
  },
  { path: 'mentions-legales', renderMode: RenderMode.Prerender },
  { path: 'carte', renderMode: RenderMode.Server, headers: { 'Cache-Control': 'public, max-age=60' } },
  { path: 'produit/:slug', renderMode: RenderMode.Server, headers: { 'Cache-Control': 'public, max-age=60' } },
  { path: 'panier', renderMode: RenderMode.Client },            // données navigateur
  { path: 'commande/**', renderMode: RenderMode.Client },
  { path: 'compte/**', renderMode: RenderMode.Client },
  { path: 'admin/**', renderMode: RenderMode.Client },
  { path: '**', renderMode: RenderMode.Server, status: 404 },   // page introuvable : vrai 404 pour les moteurs
];
