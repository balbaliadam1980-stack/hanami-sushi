/**
 * @file admin-orders.page.ts
 * @description Back-office : liste et suivi des commandes.
 * @author Adam Foued Balbali
 * @copyright 2026 Adam Foued Balbali — projet Hanami Sushi du livre « Angular 22 par la pratique »
 */

import { DatePipe } from '@angular/common';
import { Component, DestroyRef, inject, injectAsync, onIdle, signal } from '@angular/core';
import { type Order, type OrderStatus, STATUS_LABELS } from '../../core/models/order';
import { ToastService } from '../../core/services/toast.service';
import { EuroPipe } from '../../shared/pipes/euro.pipe';
import { AdminService } from './admin.service';

/** Transitions autorisées dans le cycle de vie d'une commande. */
const NEXT_STATUS: Partial<Record<OrderStatus, OrderStatus>> = {
  PAID: 'PREPARING',
  PREPARING: 'DELIVERING',
  DELIVERING: 'DELIVERED',
};

@Component({
  selector: 'hs-admin-orders-page',
  imports: [DatePipe, EuroPipe],
  template: `
    <header class="toolbar">
      <h1>Commandes</h1>
      <select class="input" [value]="status()" (change)="status.set($any($event.target).value)" aria-label="Filtrer par statut">
        <option value="">Tous les statuts</option>
        @for (s of statuses; track s) { <option [value]="s">{{ labels[s] }}</option> }
      </select>
      <button class="btn btn-ghost" type="button" (click)="exportCsv()">⬇ Export CSV</button>
    </header>

    <table class="table">
      <thead>
        <tr><th>N°</th><th>Créneau</th><th>Mode</th><th>Articles</th><th>Total</th><th>Statut</th><th></th></tr>
      </thead>
      <tbody>
        @for (o of orders.value(); track o.id) {
          <tr>
            <td><strong>{{ o.number }}</strong></td>
            <td>{{ o.slotStart | date: 'dd/MM HH:mm' }}</td>
            <td>{{ o.deliveryMode === 'DELIVERY' ? '🛵 ' + (o.deliveryAddress?.city ?? '') : '🏮 Retrait' }}</td>
            <td>{{ itemsSummary(o) }}</td>
            <td>{{ o.totalCents | euro }}</td>
            <td><span class="status" [attr.data-status]="o.status">{{ labels[o.status] }}</span></td>
            <td class="actions">
              @if (next[o.status]; as target) {
                <button class="btn btn-sm btn-primary" type="button" (click)="advance(o, target)">→ {{ labels[target] }}</button>
              }
              @if (o.status !== 'DELIVERED' && o.status !== 'CANCELLED') {
                <button class="btn btn-sm btn-ghost" type="button" (click)="advance(o, 'CANCELLED')">Annuler</button>
              }
            </td>
          </tr>
        } @empty {
          <tr><td colspan="7" class="muted">Aucune commande.</td></tr>
        }
      </tbody>
    </table>
  `,
  styles: `
    .toolbar { display: flex; gap: 1rem; align-items: center; h1 { margin-right: auto; } }
    .actions { display: flex; gap: .4rem; justify-content: flex-end; }
    .status { font-size: .8rem; padding: .15rem .5rem; border-radius: 999px; background: var(--hs-surface-2); }
  `,
})
export class AdminOrdersPage {
  private readonly admin = inject(AdminService);
  private readonly toast = inject(ToastService);

  /** Chargement paresseux du service d'export, préchargé quand le navigateur est inactif. */
  private readonly csvExport = injectAsync(
    () => import('./csv-export.service').then((m) => m.CsvExportService),
    { prefetch: onIdle },
  );

  protected readonly labels = STATUS_LABELS;
  protected readonly next = NEXT_STATUS;
  protected readonly statuses = Object.keys(STATUS_LABELS) as OrderStatus[];
  protected readonly status = signal<OrderStatus | ''>('');
  protected readonly orders = this.admin.orders(this.status);

  constructor() {
    // Rafraîchissement automatique toutes les 30 secondes (nouvelles commandes)
    const timer = setInterval(() => this.orders.reload(), 30_000);
    inject(DestroyRef).onDestroy(() => clearInterval(timer));
  }

  itemsSummary(o: Order): string {
    return o.items.map((i) => `${i.quantity}× ${i.name}`).join(', ');
  }

  async advance(order: Order, status: OrderStatus): Promise<void> {
    await this.admin.updateStatus(order.id, status);
    this.toast.success(`${order.number} : ${this.labels[status]}`);
    this.orders.reload();
  }

  async exportCsv(): Promise<void> {
    const service = await this.csvExport();
    service.download(this.orders.value());
  }
}
