/**
 * @file dashboard.page.ts
 * @description Back-office : tableau de bord des ventes.
 * @author Adam Foued Balbali
 * @copyright 2026 Adam Foued Balbali — projet Hanami Sushi du livre « Angular 22 par la pratique »
 */

import { DatePipe } from '@angular/common';
import { Component, computed, inject } from '@angular/core';
import { EuroPipe } from '../../shared/pipes/euro.pipe';
import { AdminService } from './admin.service';

@Component({
  selector: 'hs-dashboard-page',
  imports: [EuroPipe, DatePipe],
  template: `
    <h1>Tableau de bord</h1>
    @if (stats.hasValue()) {
      @let s = stats.value();
      <div class="kpis">
        <div class="kpi"><span>Commandes du jour</span><strong>{{ s.today.orders }}</strong></div>
        <div class="kpi"><span>Chiffre d'affaires du jour</span><strong>{{ s.today.revenueCents | euro }}</strong></div>
        <div class="kpi"><span>Panier moyen</span>
          <strong>{{ s.today.orders ? (s.today.revenueCents / s.today.orders | euro) : '—' }}</strong></div>
      </div>

      <div class="panels">
        <figure class="card-panel">
          <figcaption>Chiffre d'affaires (14 derniers jours)</figcaption>
          <svg [attr.viewBox]="'0 0 ' + chart().width + ' 160'" role="img" aria-label="Histogramme du chiffre d'affaires">
            @for (bar of chart().bars; track bar.day) {
              <g>
                <rect [attr.x]="bar.x" [attr.y]="140 - bar.h" [attr.width]="bar.w" [attr.height]="bar.h" rx="3" />
                <text [attr.x]="bar.x + bar.w / 2" y="155" text-anchor="middle">{{ bar.day | date: 'dd/MM' }}</text>
              </g>
            }
          </svg>
        </figure>
        <div class="card-panel">
          <h2>Top 5 des produits</h2>
          <ol>
            @for (p of s.top; track p.id) { <li>{{ p.name }} <span class="muted">({{ p.sold }} vendus)</span></li> }
          </ol>
        </div>
      </div>
    } @else if (stats.isLoading()) {
      <div class="skeleton" style="height: 300px"></div>
    }
  `,
  styles: `
    .kpis { display: grid; grid-template-columns: repeat(3, 1fr); gap: 1rem; margin-bottom: 1.5rem; }
    .kpi { background: #fff; border-radius: var(--hs-radius-lg); padding: 1.2rem; box-shadow: var(--hs-shadow-sm);
           span { color: var(--hs-muted); font-size: .85rem; } strong { display: block; font-size: 1.8rem; } }
    .panels { display: grid; grid-template-columns: 2fr 1fr; gap: 1rem; }
    figure { margin: 0; } figcaption { font-weight: 600; margin-bottom: .5rem; }
    rect { fill: var(--hs-primary); } text { font-size: 9px; fill: var(--hs-muted); }
  `,
})
export class DashboardPage {
  protected readonly stats = inject(AdminService).stats();

  /** Calcul de l'histogramme SVG à partir des ventes quotidiennes. */
  protected readonly chart = computed(() => {
    const daily = [...(this.stats.value()?.daily ?? [])].reverse();
    const max = Math.max(1, ...daily.map((d) => d.revenue_cents));
    const w = 28, gap = 10;
    return {
      width: Math.max(300, daily.length * (w + gap)),
      bars: daily.map((d, i) => ({ day: d.day, x: i * (w + gap), w, h: (d.revenue_cents / max) * 130 })),
    };
  });
}
