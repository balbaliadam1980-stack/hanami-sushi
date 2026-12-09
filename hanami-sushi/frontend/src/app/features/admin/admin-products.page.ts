/**
 * @file admin-products.page.ts
 * @description Back-office : liste des produits.
 * @author Adam Foued Balbali
 * @copyright 2026 Adam Foued Balbali — projet Hanami Sushi du livre « Angular 22 par la pratique »
 */

import { Component, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import type { ProductFilters } from '../../core/models/product';
import { CatalogService } from '../../core/services/catalog.service';
import { ToastService } from '../../core/services/toast.service';
import { EuroPipe } from '../../shared/pipes/euro.pipe';
import { AdminService } from './admin.service';

@Component({
  selector: 'hs-admin-products-page',
  imports: [RouterLink, EuroPipe],
  template: `
    <header class="toolbar">
      <h1>Produits</h1>
      <a routerLink="nouveau" class="btn btn-primary">+ Nouveau produit</a>
    </header>
    <table class="table">
      <thead><tr><th>Nom</th><th>Catégorie</th><th>Prix</th><th>Stock</th><th></th></tr></thead>
      <tbody>
        @for (p of products.value(); track p.id) {
          <tr>
            <td>{{ p.name }}</td>
            <td>{{ p.categoryName }}</td>
            <td>{{ p.priceCents | euro }}</td>
            <td [class.low]="p.stock < 10">{{ p.stock }}</td>
            <td class="actions">
              <a [routerLink]="[p.slug]" class="btn btn-sm btn-ghost">Modifier</a>
              <button type="button" class="btn btn-sm btn-ghost" (click)="archive(p.id, p.name)">Retirer</button>
            </td>
          </tr>
        }
      </tbody>
    </table>
  `,
  styles: `
    .toolbar { display: flex; justify-content: space-between; align-items: center; }
    .low { color: var(--hs-primary); font-weight: 700; }
    .actions { display: flex; gap: .4rem; justify-content: flex-end; }
  `,
})
export class AdminProductsPage {
  private readonly admin = inject(AdminService);
  private readonly toast = inject(ToastService);
  private readonly filters = signal<ProductFilters>({ category: null, q: '', vegetarian: false, sort: 'name' });
  protected readonly products = inject(CatalogService).products(this.filters);

  async archive(id: string, name: string): Promise<void> {
    if (!confirm(`Retirer « ${name} » de la carte ?`)) return;
    await this.admin.archiveProduct(id);
    this.toast.success(`« ${name} » retiré de la carte`);
    this.products.reload();
  }
}
