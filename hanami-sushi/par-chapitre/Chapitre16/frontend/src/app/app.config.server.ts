/**
 * @file app.config.server.ts
 * @description Configuration propre au rendu serveur (routes SSR, adresse interne de l'API).
 * @author Adam Foued Balbali
 * @copyright 2026 Adam Foued Balbali — projet Hanami Sushi du livre « Angular 22 par la pratique »
 */

import { mergeApplicationConfig, type ApplicationConfig } from '@angular/core';
import { provideServerRendering, withRoutes } from '@angular/ssr';
import { appConfig } from './app.config';
import { serverRoutes } from './app.routes.server';
import { SERVER_API_URL } from './core/interceptors/server-api.interceptor';

const serverConfig: ApplicationConfig = {
  providers: [
    provideServerRendering(withRoutes(serverRoutes)),
    // Adresse interne de l'API pour le rendu serveur (variable d'environnement)
    { provide: SERVER_API_URL, useValue: process.env['API_INTERNAL_URL'] ?? null },
  ],
};

export const config = mergeApplicationConfig(appConfig, serverConfig);
