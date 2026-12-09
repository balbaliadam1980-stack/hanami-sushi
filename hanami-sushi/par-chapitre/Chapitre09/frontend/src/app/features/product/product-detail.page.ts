/**
 * @file product-detail.page.ts
 * @description Fiche produit : allergènes, quantité, ajout au panier, SEO.
 * @author Adam Foued Balbali
 * @copyright 2026 Adam Foued Balbali — projet Hanami Sushi du livre « Angular 22 par la pratique »
 */

import { NgOptimizedImage } from '@angular/common';
import { Component, effect, inject, input, signal } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { RouterLink } from '@angular/router';
import { CartStore } from '../../core/services/cart.store';
import { CatalogService } from '../../core/services/catalog.service';
import { ToastService } from '../../core/services/toast.service';
import { AllergenList } from '../../shared/components/allergen-list';
import { QuantityStepper } from '../../shared/components/quantity-stepper';
import { EuroPipe } from '../../shared/pipes/euro.pipe';

@Component({
  selector: 'hs-product-detail-page',
  imports: [RouterLink, NgOptimizedImage, EuroPipe, QuantityStepper, AllergenList],
  template: `
    <div class="container">
      <nav class="breadcrumb" aria-label="Fil d'Ariane">
        <a routerLink="/carte">La carte</a> ›
        @if (product.hasValue()) {
          <a routerLink="/carte" [queryParams]="{ categorie: product.value().categorySlug }">
            {{ product.value().categoryName }}</a> › <span>{{ product.value().name }}</span>
        }
      </nav>

      @if (product.isLoading()) {
        <div class="skeleton detail-skeleton"></div>
      } @else if (product.error()) {
        <div class="empty-state">
          <h1>Produit introuvable</h1>
          <a routerLink="/carte" class="btn btn-primary">Retour à la carte</a>
        </div>
      } @else if (product.hasValue()) {
        @let p = product.value();
        <article class="detail">
          <img [ngSrc]="p.imageUrl ?? '/images/placeholder.webp'" [alt]="p.name"
               width="640" height="480" priority />
          <div class="info">
            <h1>{{ p.name }}</h1>
            <p class="meta">{{ p.pieces }} pièce(s)
              @if (p.isVegetarian) { · 🌱 Végétarien }
              @if (p.isSpicy) { · 🌶️ Épicé }
            </p>
            <p class="price">{{ p.priceCents | euro }}</p>
            <p>{{ p.description }}</p>

            <h2>Allergènes</h2>
            <hs-allergen-list [codes]="p.allergens" />

            <div class="buy">
              <hs-quantity-stepper [(value)]="quantity" [max]="p.stock" />
              <button class="btn btn-primary btn-lg" type="button" (click)="addToCart()"
                      [disabled]="!p.isAvailable || p.stock === 0">
                Ajouter · {{ p.priceCents * quantity() | euro }}
              </button>
            </div>
            @if (p.stock < 10 && p.stock > 0) {
              <p class="warning">Plus que {{ p.stock }} en stock aujourd'hui !</p>
            }
          </div>
        </article>
      }
    </div>
  `,
  styles: `
    .breadcrumb { margin: 1.5rem 0; font-size: .9rem; color: var(--hs-muted);
                  a { color: inherit; } }
    .detail { display: grid; grid-template-columns: 1fr 1fr; gap: 3rem; align-items: start;
              img { width: 100%; height: auto; border-radius: var(--hs-radius-xl); } }
    h1 { font-family: var(--hs-font-display); font-size: 2.4rem; margin: 0; }
    h2 { font-size: 1rem; margin-top: 1.5rem; }
    .meta { color: var(--hs-muted); }
    .price { font-size: 1.8rem; font-weight: 700; color: var(--hs-primary); margin: .5rem 0; }
    .buy { display: flex; gap: 1rem; align-items: center; margin-top: 2rem; }
    .warning { color: var(--hs-warning); font-weight: 600; }
    .detail-skeleton { height: 480px; }
    @media (max-width: 860px) { .detail { grid-template-columns: 1fr; } }
  `,
})
export class ProductDetailPage {
  private readonly catalog = inject(CatalogService);
  private readonly cart = inject(CartStore);
  private readonly toast = inject(ToastService);

  /** Paramètre de route :slug lié automatiquement à cet input. */
  readonly slug = input<string>();

  protected readonly product = this.catalog.product(this.slug);
  protected readonly quantity = signal(1);

  constructor() {
    const title = inject(Title);
    const meta = inject(Meta);
    // Titre et description dynamiques : essentiels pour le SEO en rendu serveur
    effect(() => {
      if (!this.product.hasValue()) return;
      const p = this.product.value();
      title.setTitle(`${p.name} — Hanami Sushi`);
      meta.updateTag({ name: 'description', content: p.description });
      meta.updateTag({ property: 'og:title', content: p.name });
    });
  }

  addToCart(): void {
    const p = this.product.value();
    if (!p) return;
    this.cart.add(p, this.quantity());
    this.toast.success(`${this.quantity()} × ${p.name} ajouté(s) au panier`);
    this.quantity.set(1);
  }
}
