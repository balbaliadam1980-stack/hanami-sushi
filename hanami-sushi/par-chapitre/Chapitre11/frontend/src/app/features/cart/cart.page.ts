/**
 * @file cart.page.ts
 * @description Page du panier : quantités, frais de livraison, minimum de commande.
 * @author Adam Foued Balbali
 * @copyright 2026 Adam Foued Balbali — projet Hanami Sushi du livre « Angular 22 par la pratique »
 */

import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CartStore, MIN_ORDER_CENTS } from '../../core/services/cart.store';
import { QuantityStepper } from '../../shared/components/quantity-stepper';
import { EuroPipe } from '../../shared/pipes/euro.pipe';

@Component({
  selector: 'hs-cart-page',
  imports: [RouterLink, EuroPipe, QuantityStepper],
  template: `
    <section class="container">
      <h1 class="page-title">Mon panier</h1>

      @if (cart.isEmpty()) {
        <div class="empty-state">
          <p class="big">🥢</p>
          <p>Votre panier est vide.</p>
          <a routerLink="/carte" class="btn btn-primary">Découvrir la carte</a>
        </div>
      } @else {
        <div class="layout">
          <ul class="lines">
            @for (line of cart.lines(); track line.productId) {
              <li class="line">
                <img [src]="line.imageUrl ?? '/images/placeholder.webp'" alt="" width="80" height="60" />
                <a [routerLink]="['/produit', line.slug]" class="name">{{ line.name }}</a>
                <hs-quantity-stepper [value]="line.quantity" [min]="0"
                                     (valueChange)="cart.setQuantity(line.productId, $event)"
                                     [label]="'Quantité de ' + line.name" />
                <strong>{{ line.unitPriceCents * line.quantity | euro }}</strong>
                <button type="button" class="remove" (click)="cart.remove(line.productId)"
                        [attr.aria-label]="'Retirer ' + line.name">✕</button>
              </li>
            }
          </ul>

          <aside class="summary card-panel">
            <h2>Récapitulatif</h2>
            <dl>
              <dt>Sous-total</dt><dd>{{ cart.subtotalCents() | euro }}</dd>
              <dt>Livraison</dt>
              <dd>{{ cart.deliveryFeeCents() === 0 ? 'Offerte' : (cart.deliveryFeeCents() | euro) }}</dd>
              <dt class="total">Total</dt>
              <dd class="total">{{ cart.subtotalCents() + cart.deliveryFeeCents() | euro }}</dd>
            </dl>
            @if (cart.missingForFreeDeliveryCents() > 0) {
              <p class="hint">Plus que {{ cart.missingForFreeDeliveryCents() | euro }} pour la livraison offerte !</p>
            }
            @if (!cart.reachesMinimum()) {
              <p class="alert alert-error">Minimum de commande : {{ minOrder | euro }}</p>
            }
            <a routerLink="/commande" class="btn btn-primary btn-block"
               [class.disabled]="!cart.reachesMinimum()"
               [attr.aria-disabled]="!cart.reachesMinimum()">Passer la commande</a>
            <button type="button" class="btn btn-ghost btn-block" (click)="cart.clear()">Vider le panier</button>
          </aside>
        </div>
      }
    </section>
  `,
  styleUrl: './cart.page.scss',
})
export class CartPage {
  protected readonly cart = inject(CartStore);
  protected readonly minOrder = MIN_ORDER_CENTS;
}
