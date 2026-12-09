/**
 * @file server.ts
 * @description Serveur Express du rendu côté serveur : fichiers statiques et pages Angular.
 * @author Adam Foued Balbali
 * @copyright 2026 Adam Foued Balbali — projet Hanami Sushi du livre « Angular 22 par la pratique »
 */

import {
  AngularNodeAppEngine,
  createNodeRequestHandler,
  isMainModule,
  writeResponseToNodeResponse,
} from '@angular/ssr/node';
import express from 'express';
import { join } from 'node:path';

const browserDistFolder = join(import.meta.dirname, '../browser');
const app = express();
const angularApp = new AngularNodeAppEngine();

// Fichiers statiques (JS, CSS, images) avec cache long
app.use(express.static(browserDistFolder, { maxAge: '1y', index: false, redirect: false }));

// Toutes les autres requêtes sont rendues par Angular (SSR)
app.use((req, res, next) => {
  angularApp
    .handle(req)
    .then((response) => (response ? writeResponseToNodeResponse(response, res) : next()))
    .catch(next);
});

if (isMainModule(import.meta.url)) {
  const port = process.env['PORT'] || 4000;
  app.listen(port, () => console.log(`Serveur SSR à l'écoute sur http://localhost:${port}`));
}

export const reqHandler = createNodeRequestHandler(app);
