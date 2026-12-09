/**
 * @file header.ts
 * @description En-tête du site : navigation, compte et compteur du panier.
 * @author Adam Foued Balbali
 * @copyright 2026 Adam Foued Balbali — projet Hanami Sushi du livre « Angular 22 par la pratique »
 */

import { Component, inject, signal } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { AuthStore } from '../../core/services/auth.store';
import { CartStore } from '../../core/services/cart.store';

@Component({
  selector: 'hs-header',
  imports: [RouterLink, RouterLinkActive],
  template: `
    <header class="header">
      <div class="container bar">
        <a routerLink="/" class="logo" aria-label="Hanami Sushi, accueil">
          <span class="mark">花</span> Hanami <em>Sushi</em>
        </a>

        <button class="burger" type="button" (click)="menuOpen.update(v => !v)"
                [attr.aria-expanded]="menuOpen()" aria-controls="menu">☰</button>

        <nav id="menu" [class.open]="menuOpen()" (click)="menuOpen.set(false)">
          <a routerLink="/carte" routerLinkActive="active">La carte</a>
          @if (auth.isLoggedIn()) {
            <a routerLink="/compte/commandes" routerLinkActive="active">Mes commandes</a>
            @if (auth.isAdmin()) {
              <a routerLink="/admin" routerLinkActive="active">Back-office</a>
            }
            <button type="button" class="link" (click)="auth.logout()">
              Déconnexion ({{ auth.user()?.firstName }})
            </button>
          } @else {
            <a routerLink="/connexion" routerLinkActive="active">Connexion</a>
          }
        </nav>

        <a routerLink="/panier" class="cart-btn" aria-label="Voir le panier">
          🛒
          @if (cart.count() > 0) {
            <span class="count" aria-live="polite">{{ cart.count() }}</span>
          }
        </a>
      </div>
    </header>
  `,
  styleUrl: './header.scss',
})
export class Header {
  protected readonly auth = inject(AuthStore);
  protected readonly cart = inject(CartStore);
  protected readonly menuOpen = signal(false);
}
