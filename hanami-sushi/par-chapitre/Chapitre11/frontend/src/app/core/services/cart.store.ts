/**
 * @file cart.store.ts
 * @description Magasin du panier fondé sur les signaux, avec persistance locale.
 * @author Adam Foued Balbali
 * @copyright 2026 Adam Foued Balbali — projet Hanami Sushi du livre « Angular 22 par la pratique »
 */

import { computed, effect, inject, Service, signal } from '@angular/core';
import { type CartLine, toCartLine } from '../models/cart';
import type { Product } from '../models/product';
import { BrowserStorage } from './browser-storage';

export const DELIVERY_FEE_CENTS = 390;
export const FREE_DELIVERY_FROM_CENTS = 3500;
export const MIN_ORDER_CENTS = 1500;
const STORAGE_KEY = 'hanami.cart.v1';

/** Correction apportée au panier après comparaison avec le catalogue à jour. */
export interface CartAdjustment {
  productId: string;
  name: string;
  kind: 'removed' | 'price' | 'quantity';
  message: string;
}

/**
 * Magasin (store) du panier fondé exclusivement sur les signaux.
 * État privé en écriture, exposé en lecture seule + signaux dérivés.
 */
@Service()
export class CartStore {
  private readonly storage = inject(BrowserStorage);
  private readonly _lines = signal<CartLine[]>(this.storage.read(STORAGE_KEY, []));

  // ----- Lecture -----
  readonly lines = this._lines.asReadonly();
  readonly isEmpty = computed(() => this._lines().length === 0);
  readonly count = computed(() => this._lines().reduce((n, l) => n + l.quantity, 0));
  readonly subtotalCents = computed(() =>
    this._lines().reduce((sum, l) => sum + l.unitPriceCents * l.quantity, 0),
  );
  readonly deliveryFeeCents = computed(() =>
    this.subtotalCents() >= FREE_DELIVERY_FROM_CENTS ? 0 : DELIVERY_FEE_CENTS,
  );
  readonly missingForFreeDeliveryCents = computed(() =>
    Math.max(0, FREE_DELIVERY_FROM_CENTS - this.subtotalCents()),
  );
  readonly reachesMinimum = computed(() => this.subtotalCents() >= MIN_ORDER_CENTS);

  constructor() {
    // Persistance automatique à chaque modification du panier
    effect(() => this.storage.write(STORAGE_KEY, this._lines()));
  }

  // ----- Écriture -----
  add(product: Product, quantity = 1): void {
    this._lines.update((lines) => {
      const existing = lines.find((l) => l.productId === product.id);
      return existing
        ? lines.map((l) =>
            l.productId === product.id
              ? { ...l, quantity: Math.min(50, l.quantity + quantity) }
              : l,
          )
        : [...lines, toCartLine(product, quantity)];
    });
  }

  setQuantity(productId: string, quantity: number): void {
    if (quantity <= 0) return this.remove(productId);
    this._lines.update((lines) =>
      lines.map((l) => (l.productId === productId ? { ...l, quantity: Math.min(50, quantity) } : l)),
    );
  }

  remove(productId: string): void {
    this._lines.update((lines) => lines.filter((l) => l.productId !== productId));
  }

  clear(): void {
    this._lines.set([]);
  }

  /**
   * Aligne le panier sur le catalogue à jour : prix modifiés, produits retirés
   * ou épuisés, quantités supérieures au stock. Renvoie la liste des corrections
   * pour pouvoir en informer le client. Fonction sans effet si rien n'a changé.
   */
  applyCatalog(products: Product[]): CartAdjustment[] {
    const byId = new Map(products.map((p) => [p.id, p]));
    const adjustments: CartAdjustment[] = [];
    const euros = (c: number) => (c / 100).toFixed(2).replace('.', ',') + ' €';

    const next = this._lines().flatMap((line): CartLine[] => {
      const p = byId.get(line.productId);
      if (!p || !p.isAvailable || p.stock === 0) {
        adjustments.push({ productId: line.productId, name: line.name, kind: 'removed',
          message: `« ${line.name} » n'est plus disponible et a été retiré du panier.` });
        return [];
      }
      let updated = line;
      if (p.priceCents !== line.unitPriceCents) {
        adjustments.push({ productId: p.id, name: p.name, kind: 'price',
          message: `Le prix de « ${p.name} » est passé de ${euros(line.unitPriceCents)} à ${euros(p.priceCents)}.` });
        updated = { ...updated, unitPriceCents: p.priceCents, name: p.name, imageUrl: p.imageUrl };
      }
      if (line.quantity > p.stock) {
        adjustments.push({ productId: p.id, name: p.name, kind: 'quantity',
          message: `Il ne reste que ${p.stock} « ${p.name} » : quantité ajustée.` });
        updated = { ...updated, quantity: p.stock };
      }
      return [updated];
    });

    if (adjustments.length) this._lines.set(next);
    return adjustments;
  }

  quantityOf(productId: string) {
    return computed(() => this._lines().find((l) => l.productId === productId)?.quantity ?? 0);
  }
}
