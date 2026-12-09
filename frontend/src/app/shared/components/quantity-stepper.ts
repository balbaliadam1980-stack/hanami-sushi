/**
 * @file quantity-stepper.ts
 * @description Sélecteur de quantité compatible Signal Forms (FormValueControl).
 * @author Adam Foued Balbali
 * @copyright 2026 Adam Foued Balbali — projet Hanami Sushi du livre « Angular 22 par la pratique »
 */

import { Component, computed, input, model } from '@angular/core';
import type { FormValueControl } from '@angular/forms/signals';

/**
 * Sélecteur de quantité réutilisable.
 * En implémentant FormValueControl, il se lie directement à un champ
 * Signal Forms via [formField], ou à un signal via [(value)].
 */
@Component({
  selector: 'hs-quantity-stepper',
  template: `
    <div class="stepper" role="group" [attr.aria-label]="label()">
      <button type="button" (click)="change(-1)" [disabled]="disabled() || value() <= lower()"
              aria-label="Diminuer la quantité">−</button>
      <output aria-live="polite">{{ value() }}</output>
      <button type="button" (click)="change(1)" [disabled]="disabled() || value() >= upper()"
              aria-label="Augmenter la quantité">+</button>
    </div>
  `,
  styles: `
    .stepper { display: inline-flex; align-items: center; gap: .25rem;
               border: 1px solid var(--hs-border); border-radius: 999px; padding: .15rem; }
    button { width: 2rem; height: 2rem; border-radius: 50%; border: 0; cursor: pointer;
             background: var(--hs-surface-2); font-size: 1.1rem; }
    button:disabled { opacity: .4; cursor: not-allowed; }
    output { min-width: 1.8rem; text-align: center; font-weight: 600; }
  `,
})
export class QuantityStepper implements FormValueControl<number> {
  readonly value = model(1);
  readonly disabled = input(false);
  // FormValueControl impose number | undefined : un [formField] peut transmettre
  // les règles min()/max() du schéma, ou rien du tout.
  readonly min = input<number | undefined>(1);
  readonly max = input<number | undefined>(50);
  readonly label = input('Quantité');

  protected readonly lower = computed(() => this.min() ?? 1);
  protected readonly upper = computed(() => this.max() ?? 50);

  change(delta: number): void {
    this.value.update((v) => Math.min(this.upper(), Math.max(this.lower(), v + delta)));
  }
}
