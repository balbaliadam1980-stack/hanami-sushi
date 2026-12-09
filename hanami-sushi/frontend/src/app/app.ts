/**
 * @file app.ts
 * @description Composant racine : en-tête, zone de contenu, pied de page et notifications.
 * @author Adam Foued Balbali
 * @copyright 2026 Adam Foued Balbali — projet Hanami Sushi du livre « Angular 22 par la pratique »
 */

import { Component, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { CartSync } from './core/services/cart-sync';
import { ToastContainer } from './shared/components/toast-container';
import { Footer } from './features/layout/footer';
import { Header } from './features/layout/header';

@Component({
  selector: 'hs-root',
  imports: [RouterOutlet, Header, Footer, ToastContainer],
  template: `
    <a class="skip-link" href="#contenu">Aller au contenu</a>
    <hs-header />
    <main id="contenu" tabindex="-1">
      <router-outlet />
    </main>
    <hs-footer />
    <hs-toast-container />
  `,
  styles: `
    :host { display: flex; flex-direction: column; min-height: 100dvh; }
    main { flex: 1; outline: none; }
  `,
})
export class App {
  constructor() {
    // Le panier suit les changements du catalogue (prix, stock, disponibilité)
    inject(CartSync).start();
  }
}
