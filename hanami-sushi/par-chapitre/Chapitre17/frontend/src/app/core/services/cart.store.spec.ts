/**
 * @file cart.store.spec.ts
 * @description Tests unitaires du magasin du panier.
 * @author Adam Foued Balbali
 * @copyright 2026 Adam Foued Balbali — projet Hanami Sushi du livre « Angular 22 par la pratique »
 */

import { TestBed } from '@angular/core/testing';
import type { Product } from '../models/product';
import { CartStore, DELIVERY_FEE_CENTS } from './cart.store';

const maki = { id: 'p1', slug: 'maki-saumon', name: 'Maki saumon', priceCents: 590,
  imageUrl: null } as Product;
const plateau = { id: 'p2', slug: 'plateau-hanami', name: 'Plateau Hanami', priceCents: 3290,
  imageUrl: null } as Product;

describe('CartStore', () => {
  let cart: CartStore;

  beforeEach(() => {
    localStorage.clear();
    TestBed.configureTestingModule({});
    cart = TestBed.inject(CartStore);
  });

  it('démarre vide', () => {
    expect(cart.isEmpty()).toBe(true);
    expect(cart.count()).toBe(0);
  });

  it('cumule les quantités d\'un même produit', () => {
    cart.add(maki);
    cart.add(maki, 2);
    expect(cart.lines()).toHaveLength(1);
    expect(cart.count()).toBe(3);
    expect(cart.subtotalCents()).toBe(1770);
  });

  it('applique les frais de livraison sous le seuil, puis les offre', () => {
    cart.add(maki);
    expect(cart.deliveryFeeCents()).toBe(DELIVERY_FEE_CENTS);
    cart.add(plateau);
    expect(cart.deliveryFeeCents()).toBe(0);
  });

  it('supprime une ligne quand la quantité tombe à 0', () => {
    cart.add(maki);
    cart.setQuantity('p1', 0);
    expect(cart.isEmpty()).toBe(true);
  });

  it('persiste le panier dans le localStorage', () => {
    cart.add(maki);
    TestBed.tick();                      // exécute les effets en attente
    expect(localStorage.getItem('hanami.cart.v1')).toContain('maki-saumon');
  });

  describe('applyCatalog (synchronisation avec le catalogue)', () => {
    it('met à jour un prix modifié et le signale', () => {
      cart.add(maki);
      const changes = cart.applyCatalog([{ ...maki, priceCents: 650, stock: 20, isAvailable: true }]);
      expect(changes.map((c) => c.kind)).toEqual(['price']);
      expect(cart.subtotalCents()).toBe(650);
    });

    it('retire un produit devenu indisponible ou absent', () => {
      cart.add(maki);
      cart.add(plateau);
      const changes = cart.applyCatalog([{ ...plateau, stock: 5, isAvailable: true }]);
      expect(changes[0].kind).toBe('removed');
      expect(cart.lines().map((l) => l.productId)).toEqual(['p2']);
    });

    it('plafonne la quantité au stock restant', () => {
      cart.add(maki, 8);
      const changes = cart.applyCatalog([{ ...maki, stock: 3, isAvailable: true }]);
      expect(changes[0].kind).toBe('quantity');
      expect(cart.count()).toBe(3);
    });

    it('ne modifie rien si le catalogue est inchangé', () => {
      cart.add(maki);
      const before = cart.lines();
      expect(cart.applyCatalog([{ ...maki, stock: 50, isAvailable: true }])).toEqual([]);
      expect(cart.lines()).toBe(before);           // même référence : aucun recalcul inutile
    });
  });
});
