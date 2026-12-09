/**
 * @file confirmation.page.ts
 * @description Page de confirmation de commande.
 * @author Adam Foued Balbali
 * @copyright 2026 Adam Foued Balbali — projet Hanami Sushi du livre « Angular 22 par la pratique »
 */

import { DatePipe } from '@angular/common';
import { Component, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { STATUS_LABELS } from '../../core/models/order';
import { OrderService } from '../../core/services/order.service';
import { EuroPipe } from '../../shared/pipes/euro.pipe';

@Component({
  selector: 'hs-confirmation-page',
  imports: [RouterLink, EuroPipe, DatePipe],
  template: `
    <section class="container narrow">
      @if (order.hasValue()) {
        @let o = order.value();
        <div class="card-panel center">
          <p class="big">🎉</p>
          <h1>Merci, votre commande {{ o.number }} est enregistrée !</h1>
          <p>Statut : <strong>{{ labels[o.status] }}</strong></p>
          <p>
            {{ o.deliveryMode === 'DELIVERY' ? 'Livraison prévue vers' : 'À retirer à partir de' }}
            <strong>{{ o.slotStart | date: 'HH:mm' }}</strong>.
          </p>
          <p class="total">Total payé : {{ o.totalCents | euro }}</p>
          <a routerLink="/compte/commandes" class="btn btn-primary">Suivre mes commandes</a>
        </div>
      } @else if (order.isLoading()) {
        <div class="skeleton" style="height: 260px"></div>
      } @else {
        <p class="alert alert-error">Commande introuvable.</p>
      }
    </section>
  `,
  styles: `.center { text-align: center; } .total { font-size: 1.3rem; font-weight: 700; }`,
})
export class ConfirmationPage {
  readonly id = input<string>();
  protected readonly order = inject(OrderService).order(this.id);
  protected readonly labels = STATUS_LABELS;
}
