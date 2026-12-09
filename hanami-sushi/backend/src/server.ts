/**
 * @file server.ts
 * @description Démarrage de l'API et arrêt propre.
 * @author Adam Foued Balbali
 * @copyright 2026 Adam Foued Balbali — projet Hanami Sushi du livre « Angular 22 par la pratique »
 */

import { createApp } from './app.ts';
import { env } from './config/env.ts';
import { pool } from './db/pool.ts';
import {
  closeAllStreams,
  startCatalogListener,
  stopCatalogListener,
} from './services/catalog-events.service.ts';

const app = createApp();
const server = app.listen(env.PORT, () => {
  console.log(`🍣 API Hanami Sushi démarrée sur http://localhost:${env.PORT}`);
});

// Relais temps réel des changements du catalogue (LISTEN/NOTIFY -> SSE)
await startCatalogListener();

// Arrêt propre (Docker envoie SIGTERM)
for (const signal of ['SIGTERM', 'SIGINT'] as const) {
  process.on(signal, () => {
    console.log(`Signal ${signal} reçu, arrêt en cours…`);
    closeAllStreams();                   // sinon server.close() attendrait les flux SSE
    server.close(async () => {
      await stopCatalogListener();
      await pool.end();
      process.exit(0);
    });
  });
}
