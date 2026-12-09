/**
 * @file admin-layout.ts
 * @description Gabarit du back-office (navigation latérale).
 * @author Adam Foued Balbali
 * @copyright 2026 Adam Foued Balbali — projet Hanami Sushi du livre « Angular 22 par la pratique »
 */

import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';

@Component({
  selector: 'hs-admin-layout',
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  template: `
    <div class="admin">
      <nav class="side" aria-label="Back-office">
        <p class="title">Back-office</p>
        <a routerLink="/admin" routerLinkActive="active" [routerLinkActiveOptions]="{ exact: true }">📊 Tableau de bord</a>
        <a routerLink="/admin/commandes" routerLinkActive="active">🧾 Commandes</a>
        <a routerLink="/admin/produits" routerLinkActive="active">🍣 Produits</a>
      </nav>
      <section class="content"><router-outlet /></section>
    </div>
  `,
  styles: `
    .admin { display: grid; grid-template-columns: 220px 1fr; min-height: calc(100dvh - 68px); }
    .side { background: var(--hs-ink); padding: 1.5rem 1rem; display: flex; flex-direction: column; gap: .3rem;
            a { color: #ddd; text-decoration: none; padding: .6rem .8rem; border-radius: var(--hs-radius); }
            a.active, a:hover { background: rgb(255 255 255 / .1); color: #fff; } }
    .title { color: #f3b6ab; text-transform: uppercase; font-size: .75rem; letter-spacing: .1em; }
    .content { padding: 2rem; background: var(--hs-rice); }
  `,
})
export class AdminLayout {}
