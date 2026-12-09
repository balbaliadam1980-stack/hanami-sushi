/**
 * @file cart-sync.ts
 * @description Synchronisation du panier avec le catalogue (prix, stock, disponibilité).
 * @author Adam Foued Balbali
 * @copyright 2026 Adam Foued Balbali — projet Hanami Sushi du livre « Angular 22 par la pratique »
 */

import { HttpClient } from '@angular/common/http';
import { effect, inject, Service, untracked } from '@angular/core';
import { firstValueFrom } from 'rxjs';
import type { Product } from '../models/product';
import { type CartAdjustment, CartStore } from './cart.store';
import { CatalogEvents } from './catalog-events';
import { ToastService } from './toast.service';

/**
 * Maintient le panier cohérent avec le catalogue :
 * revalidation au démarrage, à chaque changement du catalogue
 * et à l'ouverture de la page de commande.
 */
@Service()
export class CartSync {
  private readonly http = inject(HttpClient);
  private readonly cart = inject(CartStore);
  private readonly events = inject(CatalogEvents);
  private readonly toast = inject(ToastService);
  private started = false;

  /** À appeler une fois, depuis le composant racine. */
  start(): void {
    if (this.started) return;
    this.started = true;
    effect(() => {
      this.events.version();                       // dépendance : chaque changement du catalogue
      untracked(() => void this.revalidate());
    });
  }

  /** Compare le panier au catalogue actuel et signale les corrections. */
  async revalidate(): Promise<CartAdjustment[]> {
    if (this.cart.isEmpty()) return [];
    try {
      const products = await firstValueFrom(this.http.get<Product[]>('/api/products'));
      const adjustments = this.cart.applyCatalog(products);
      for (const a of adjustments) {
        a.kind === 'removed' ? this.toast.error(a.message) : this.toast.show(a.message, 'info', 6000);
      }
      return adjustments;
    } catch {
      return [];                                     // hors ligne : on réessaiera au prochain signal
    }
  }
}
