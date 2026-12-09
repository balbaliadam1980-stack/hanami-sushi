/**
 * @file catalog-events.ts
 * @description Fraîcheur du catalogue : flux temps réel SSE, retour sur l'onglet, rafraîchissement périodique.
 * @author Adam Foued Balbali
 * @copyright 2026 Adam Foued Balbali — projet Hanami Sushi du livre « Angular 22 par la pratique »
 */

import { isPlatformBrowser } from '@angular/common';
import {
  DestroyRef, effect, inject, PLATFORM_ID, Service, signal, untracked,
  type Signal,
} from '@angular/core';

/** Changement publié par l'API (déclencheur PostgreSQL products_notify). */
export interface CatalogChange {
  op: 'INSERT' | 'UPDATE' | 'DELETE';
  id: string;
  slug: string;
  priceCents: number;
  stock: number;
  isAvailable: boolean;
}

const REFRESH_EVERY_MS = 2 * 60_000;   // rafraîchissement de secours : 2 minutes
const COALESCE_MS = 800;               // regroupe les rafales d'événements

/**
 * Source unique de « fraîcheur » du catalogue.
 * Le signal `version` s'incrémente lorsque les données doivent être relues :
 *  1. un produit a changé (flux temps réel Server-Sent Events) ;
 *  2. l'utilisateur revient sur l'onglet ;
 *  3. toutes les 2 minutes tant que la page est visible (filet de sécurité).
 * Côté serveur (SSR), le service reste inerte.
 */
@Service()
export class CatalogEvents {
  private readonly _version = signal(0);
  private readonly _lastChange = signal<CatalogChange | null>(null);
  private readonly _connected = signal(false);

  readonly version = this._version.asReadonly();
  readonly lastChange = this._lastChange.asReadonly();
  readonly connected = this._connected.asReadonly();

  private pending: ReturnType<typeof setTimeout> | null = null;

  constructor() {
    if (!isPlatformBrowser(inject(PLATFORM_ID))) return;

    // 1. Flux temps réel : EventSource se reconnecte tout seul en cas de coupure
    const source = new EventSource('/api/catalog/events');
    source.addEventListener('ready', () => this._connected.set(true));
    source.addEventListener('catalog', (e) => {
      this._lastChange.set(JSON.parse((e as MessageEvent<string>).data) as CatalogChange);
      this.bump();
    });
    source.onerror = () => this._connected.set(false);

    // 2. Retour sur l'onglet
    const onVisible = () => {
      if (document.visibilityState === 'visible') this.bump();
    };
    document.addEventListener('visibilitychange', onVisible);

    // 3. Filet de sécurité périodique (seulement si l'onglet est visible)
    const timer = setInterval(() => {
      if (document.visibilityState === 'visible') this.bump();
    }, REFRESH_EVERY_MS);

    inject(DestroyRef).onDestroy(() => {
      source.close();
      document.removeEventListener('visibilitychange', onVisible);
      clearInterval(timer);
    });
  }

  /** Demande un rafraîchissement ; les demandes rapprochées sont regroupées. */
  bump(): void {
    if (this.pending) return;
    this.pending = setTimeout(() => {
      this.pending = null;
      this._version.update((v) => v + 1);
    }, COALESCE_MS);
  }
}

/** Ressource rechargeable : toute ressource Angular possède reload(). */
interface Reloadable {
  reload(): boolean;
}

/**
 * Recharge une ressource chaque fois que `trigger` change (hors première lecture).
 * À appeler dans un contexte d'injection (initialisation d'un composant ou d'un service).
 */
export function reloadOn<T extends Reloadable>(trigger: Signal<number>, resource: T): T {
  let first = true;
  effect(() => {
    trigger();
    if (first) {
      first = false;
      return;
    }
    untracked(() => resource.reload());
  });
  return resource;
}
