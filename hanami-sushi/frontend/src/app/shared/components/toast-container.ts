/**
 * @file toast-container.ts
 * @description Conteneur d'affichage des notifications.
 * @author Adam Foued Balbali
 * @copyright 2026 Adam Foued Balbali — projet Hanami Sushi du livre « Angular 22 par la pratique »
 */

import { Component, inject } from '@angular/core';
import { ToastService } from '../../core/services/toast.service';

@Component({
  selector: 'hs-toast-container',
  template: `
    <div class="toasts" role="status" aria-live="polite">
      @for (t of toast.toasts(); track t.id) {
        <div class="toast" [class]="t.kind" (click)="toast.dismiss(t.id)">{{ t.text }}</div>
      }
    </div>
  `,
  styles: `
    .toasts { position: fixed; bottom: 1.2rem; left: 50%; translate: -50% 0; z-index: 1000;
              display: grid; gap: .5rem; width: min(92vw, 420px); }
    .toast { padding: .8rem 1rem; border-radius: var(--hs-radius); color: #fff; cursor: pointer;
             background: var(--hs-ink); box-shadow: var(--hs-shadow-md);
             animation: slide-in .25s ease-out; }
    .success { background: var(--hs-matcha); }
    .error { background: var(--hs-primary); }
    @keyframes slide-in { from { opacity: 0; translate: 0 1rem; } }
  `,
})
export class ToastContainer {
  protected readonly toast = inject(ToastService);
}
