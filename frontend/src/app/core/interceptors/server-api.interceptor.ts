/**
 * @file server-api.interceptor.ts
 * @description Intercepteur HTTP du SSR : envoie les appels /api à l'adresse interne de l'API.
 * @author Adam Foued Balbali
 * @copyright 2026 Adam Foued Balbali — projet Hanami Sushi du livre « Angular 22 par la pratique »
 */

import type { HttpInterceptorFn } from '@angular/common/http';
import { inject, InjectionToken } from '@angular/core';

/**
 * Adresse interne de l'API, connue uniquement du serveur SSR
 * (ex. http://api:3000 dans Docker Compose). Fournie par app.config.server.ts.
 */
export const SERVER_API_URL = new InjectionToken<string | null>('SERVER_API_URL');

/**
 * Pendant le rendu côté serveur, une URL relative comme /api/products n'a pas
 * de sens : on l'envoie directement à l'API par le réseau interne, sans
 * repasser par Nginx ni par Internet. Sans effet dans le navigateur.
 */
export const serverApiInterceptor: HttpInterceptorFn = (req, next) => {
  const base = inject(SERVER_API_URL, { optional: true });
  if (!base || !req.url.startsWith('/api/')) return next(req);
  return next(req.clone({ url: base.replace(/\/$/, '') + req.url }));
};
