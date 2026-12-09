/**
 * @file product-card.ts
 * @description Carte produit de la grille du catalogue.
 * @author Adam Foued Balbali
 * @copyright 2026 Adam Foued Balbali — projet Hanami Sushi du livre « Angular 22 par la pratique »
 */

import { NgOptimizedImage } from '@angular/common';
import { Component, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import type { Product } from '../../core/models/product';
import { CartStore } from '../../core/services/cart.store';
import { ToastService } from '../../core/services/toast.service';
import { EuroPipe } from '../pipes/euro.pipe';

@Component({
  selector: 'hs-product-card',
  imports: [RouterLink, NgOptimizedImage, EuroPipe],
  template: `
    @let p = product();
    <article class="card">
      <a [routerLink]="['/produit', p.slug]" class="media">
        <img [ngSrc]="p.imageUrl ?? '/images/placeholder.webp'" [alt]="p.name"
             width="400" height="300" [priority]="priority()" />
        <div class="badges">
          @if (p.isVegetarian) { <span class="badge veg">Végétarien</span> }
          @if (p.isSpicy) { <span class="badge spicy">Épicé</span> }
          @if (p.tags.includes('nouveau')) { <span class="badge new">Nouveau</span> }
        </div>
      </a>
      <div class="body">
        <h3><a [routerLink]="['/produit', p.slug]">{{ p.name }}</a></h3>
        <p class="pieces">{{ p.pieces }} {{ p.pieces > 1 ? 'pièces' : 'pièce' }}</p>
        <div class="footer">
          <strong class="price">{{ p.priceCents | euro }}</strong>
          <button class="btn btn-primary btn-sm" type="button" (click)="add()"
                  [attr.aria-label]="'Ajouter ' + p.name + ' au panier'">
            Ajouter
          </button>
        </div>
      </div>
    </article>
  `,
  styleUrl: './product-card.scss',
})
export class ProductCard {
  private readonly cart = inject(CartStore);
  private readonly toast = inject(ToastService);

  readonly product = input.required<Product>();
  readonly priority = input(false);

  add(): void {
    this.cart.add(this.product());
    this.toast.success(`« ${this.product().name} » ajouté au panier`);
  }
}
