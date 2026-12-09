/**
 * @file allergen-list.ts
 * @description Composant d'affichage des allergènes d'un produit.
 * @author Adam Foued Balbali
 * @copyright 2026 Adam Foued Balbali — projet Hanami Sushi du livre « Angular 22 par la pratique »
 */

import { Component, computed, inject, input } from '@angular/core';
import { CatalogService } from '../../core/services/catalog.service';

@Component({
  selector: 'hs-allergen-list',
  template: `
    @if (labels().length) {
      <ul class="allergens" aria-label="Allergènes">
        @for (label of labels(); track label) {
          <li>{{ label }}</li>
        }
      </ul>
    } @else {
      <p class="muted">Aucun allergène majeur déclaré.</p>
    }
  `,
  styles: `
    .allergens { display: flex; flex-wrap: wrap; gap: .4rem; list-style: none; padding: 0; }
    li { background: var(--hs-warning-bg); color: var(--hs-warning); font-size: .8rem;
         padding: .2rem .6rem; border-radius: 999px; }
  `,
})
export class AllergenList {
  private readonly catalog = inject(CatalogService);
  readonly codes = input.required<string[]>();

  /** Traduit les codes (« SESAME ») en libellés (« Sésame »). */
  readonly labels = computed(() => {
    const dictionary = new Map(this.catalog.allergens.value().map((a) => [a.code, a.label]));
    return this.codes().map((code) => dictionary.get(code) ?? code);
  });
}
