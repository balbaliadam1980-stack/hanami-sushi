/**
 * @file checkout.page.ts
 * @description Page de finalisation de la commande et lancement du paiement.
 * @author Adam Foued Balbali
 * @copyright 2026 Adam Foued Balbali — projet Hanami Sushi du livre « Angular 22 par la pratique »
 */

import { Component, computed, inject, signal } from '@angular/core';
import { FormField, FormRoot, form } from '@angular/forms/signals';
import { Router, RouterLink } from '@angular/router';
import type { CreateOrderRequest } from '../../core/models/order';
import { AuthStore } from '../../core/services/auth.store';
import { CartStore } from '../../core/services/cart.store';
import { CartSync } from '../../core/services/cart-sync';
import { OrderService } from '../../core/services/order.service';
import { ToastService } from '../../core/services/toast.service';
import { FieldErrors } from '../../shared/components/field-errors';
import { EuroPipe } from '../../shared/pipes/euro.pipe';
import { buildSlots, checkoutSchema, type CheckoutModel, emptyCheckout, slotToIso } from './checkout.model';

@Component({
  selector: 'hs-checkout-page',
  imports: [FormField, FormRoot, FieldErrors, EuroPipe, RouterLink],
  templateUrl: './checkout.page.html',
  styleUrl: './checkout.page.scss',
})
export class CheckoutPage {
  protected readonly cart = inject(CartStore);
  private readonly orders = inject(OrderService);
  private readonly router = inject(Router);
  private readonly toast = inject(ToastService);

  protected readonly slots = buildSlots();

  constructor() {
    // Dernière vérification du panier avant le paiement
    void inject(CartSync).revalidate();
  }
  private readonly model = signal<CheckoutModel>({
    ...emptyCheckout(),
    phone: inject(AuthStore).user()?.phone ?? '',
  });

  /** Formulaire Signal Forms (stable depuis Angular 22) avec soumission intégrée. */
  protected readonly checkoutForm = form(this.model, checkoutSchema, {
    submission: {
      action: async () => this.placeOrder(),
      onInvalid: (f) => f().errorSummary()[0]?.fieldTree().focusBoundControl(),
    },
  });

  protected readonly isDelivery = computed(() => this.checkoutForm.deliveryMode().value() === 'DELIVERY');
  protected readonly deliveryFee = computed(() => (this.isDelivery() ? this.cart.deliveryFeeCents() : 0));
  protected readonly total = computed(() => this.cart.subtotalCents() + this.deliveryFee());

  private async placeOrder(): Promise<void> {
    const v = this.model();
    const request: CreateOrderRequest = {
      items: this.cart.lines().map((l) => ({ productId: l.productId, quantity: l.quantity })),
      deliveryMode: v.deliveryMode,
      address: v.deliveryMode === 'DELIVERY'
        ? { street: v.street, postalCode: v.postalCode, city: v.city, instructions: v.instructions || undefined }
        : undefined,
      slotStart: slotToIso(v.slot),
      note: [v.note, `Tél. : ${v.phone}`].filter(Boolean).join(' — '),
    };
    try {
      const order = await this.orders.create(request);
      const { url } = await this.orders.checkout(order.id);
      this.cart.clear();
      // Stripe Checkout est un site externe : redirection complète
      if (url.startsWith('http') && !url.startsWith(location.origin)) {
        location.assign(url);
      } else {
        await this.router.navigate(['/commande/confirmation', order.id]);
      }
    } catch (e: unknown) {
      const title = (e as { error?: { title?: string } }).error?.title;
      this.toast.error(title ?? 'La commande n\'a pas pu être enregistrée.');
    }
  }
}
