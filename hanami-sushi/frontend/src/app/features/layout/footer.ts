/**
 * @file footer.ts
 * @description Pied de page du site.
 * @author Adam Foued Balbali
 * @copyright 2026 Adam Foued Balbali — projet Hanami Sushi du livre « Angular 22 par la pratique »
 */

import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'hs-footer',
  imports: [RouterLink],
  template: `
    <footer class="footer">
      <div class="container grid">
        <div>
          <strong class="brand">Hanami Sushi</strong>
          <p>Sushis préparés minute, livrés en 45 min ou à retirer en boutique.</p>
        </div>
        <div>
          <h4>Horaires</h4>
          <p>Mardi – Dimanche<br>11 h 30 – 14 h 30 · 18 h 30 – 22 h 30</p>
        </div>
        <div>
          <h4>Informations</h4>
          <a routerLink="/mentions-legales">Mentions légales &amp; RGPD</a>
        </div>
      </div>
      <p class="copy">© {{ year }} Hanami Sushi — Réalisé avec Angular</p>
    </footer>
  `,
  styles: `
    .footer { background: var(--hs-ink); color: #e9e4dc; padding: 2.5rem 0 1rem; margin-top: 4rem; }
    .grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 2rem; }
    .brand { font-family: var(--hs-font-display); font-size: 1.3rem; color: #fff; }
    h4 { color: #fff; margin: 0 0 .5rem; }
    a { color: #f3b6ab; }
    .copy { text-align: center; font-size: .8rem; opacity: .7; margin-top: 2rem; }
  `,
})
export class Footer {
  protected readonly year = new Date().getFullYear();
}
