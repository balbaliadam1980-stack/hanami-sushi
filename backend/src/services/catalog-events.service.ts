/**
 * @file catalog-events.service.ts
 * @description Diffusion des changements du catalogue (LISTEN/NOTIFY vers SSE).
 * @author Adam Foued Balbali
 * @copyright 2026 Adam Foued Balbali — projet Hanami Sushi du livre « Angular 22 par la pratique »
 */

import type { Response } from 'express';
import pg from 'pg';
import { env } from '../config/env.ts';

/**
 * Relais temps réel des changements du catalogue.
 * Une connexion PostgreSQL dédiée écoute le canal « catalog_changed »
 * (alimenté par le déclencheur products_notify) et diffuse chaque
 * notification aux navigateurs abonnés en Server-Sent Events (SSE).
 */
const clients = new Set<Response>();
let listener: pg.Client | null = null;
let heartbeat: NodeJS.Timeout | null = null;

/** Écrit un événement SSE : « event: <nom> » puis « data: <json> ». */
function send(res: Response, event: string, data: unknown): void {
  res.write(`event: ${event}\ndata: ${JSON.stringify(data)}\n\n`);
}

export function broadcast(event: string, data: unknown): void {
  for (const res of clients) send(res, event, data);
}

/** Inscrit une réponse HTTP comme abonnée au flux. */
export function subscribe(res: Response): void {
  res.writeHead(200, {
    'Content-Type': 'text/event-stream',
    'Cache-Control': 'no-cache, no-transform',
    Connection: 'keep-alive',
    'X-Accel-Buffering': 'no',          // désactive la mise en tampon de Nginx
  });
  res.write('retry: 5000\n\n');          // délai de reconnexion conseillé au navigateur
  send(res, 'ready', { clients: clients.size + 1 });
  clients.add(res);
  res.on('close', () => clients.delete(res));
}

export function subscriberCount(): number {
  return clients.size;
}

/** Démarre l'écoute PostgreSQL (appelé au démarrage du serveur). */
export async function startCatalogListener(): Promise<void> {
  listener = new pg.Client({ connectionString: env.DATABASE_URL });
  listener.on('notification', (msg) => {
    if (msg.channel !== 'catalog_changed' || !msg.payload) return;
    broadcast('catalog', JSON.parse(msg.payload));
  });
  // En cas de coupure, on se reconnecte après 5 secondes
  listener.on('error', (err) => {
    console.error('Écoute du catalogue interrompue :', err.message);
    void stopCatalogListener().then(() => setTimeout(() => void startCatalogListener(), 5000));
  });
  await listener.connect();
  await listener.query('LISTEN catalog_changed');

  // Commentaire SSE toutes les 25 s : maintient les connexions ouvertes
  // à travers les proxys qui coupent les connexions inactives.
  heartbeat ??= setInterval(() => {
    for (const res of clients) res.write(': ping\n\n');
  }, 25_000);
}

export async function stopCatalogListener(): Promise<void> {
  const client = listener;
  listener = null;
  await client?.end().catch(() => undefined);
}

/** Ferme proprement les flux lors de l'arrêt du serveur. */
export function closeAllStreams(): void {
  if (heartbeat) clearInterval(heartbeat);
  for (const res of clients) res.end();
  clients.clear();
}
