/**
 * @file orders.page.ts
 * @description Page « Mes commandes » du client.
 * @author Adam Foued Balbali
 * @copyright 2026 Adam Foued Balbali — projet Hanami Sushi du livre « Angular 22 par la pratique »
 */

import { DatePipe } from '@angular/common';
import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { STATUS_LABELS } from '../../core/models/order';
import { OrderService } from '../../core/services/order.service';
import { EuroPipe } from '../../shared/pipes/euro.pipe';

@Component({
  selector: 'hs-orders-page',
  imports: [DatePipe, EuroPipe, RouterLink],
  template: `
    <section class="container">
      <h1 class="page-title">Mes commandes</h1>
      @for (o of orders.value(); track o.id) {
        <details class="card-panel order">
          <summary>
            <strong>{{ o.number }}</strong>
            <span>{{ o.createdAt | date: 'd MMMM y, HH:mm' }}</span>
            <span class="status" [attr.data-status]="o.status">{{ labels[o.status] }}</span>
            <strong>{{ o.totalCents | euro }}</strong>
          </summary>
          <ul>
            @for (i of o.items; track i.productId) {
              <li>{{ i.quantity }} × {{ i.name }} — {{ i.unitPriceCents * i.quantity | euro }}</li>
            }
          </ul>
        </details>
      } @empty {
        @if (!orders.isLoading()) {
          <div class="empty-state">
            <p>Vous n'avez pas encore commandé.</p>
            <a routerLink="/carte" class="btn btn-primary">Je découvre la carte</a>
          </div>
        }
      }
    </section>
  `,
  styles: `
    .order { margin-bottom: .8rem; }
    summary { display: grid; grid-template-columns: 110px 1fr auto 90px; gap: 1rem; cursor: pointer; align-items: center; }
    .status { font-size: .8rem; padding: .2rem .6rem; border-radius: 999px; background: var(--hs-surface-2); }
    .status[data-status='DELIVERED'] { background: #e3f1e2; color: var(--hs-matcha); }
    .status[data-status='CANCELLED'] { background: var(--hs-primary-50); color: var(--hs-primary); }
  `,
})
export class OrdersPage {
  protected readonly orders = inject(OrderService).myOrders();
  protected readonly labels = STATUS_LABELS;
}
