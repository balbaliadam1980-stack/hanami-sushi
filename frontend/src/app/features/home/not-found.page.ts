/**
 * @file not-found.page.ts
 * @description Page « introuvable » (erreur 404).
 * @author Adam Foued Balbali
 * @copyright 2026 Adam Foued Balbali — projet Hanami Sushi du livre « Angular 22 par la pratique »
 */

import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'hs-not-found-page',
  imports: [RouterLink],
  template: `
    <section class="container empty-state">
      <p class="big">🍣❓</p>
      <h1>Cette page s'est roulée en maki…</h1>
      <p>La page demandée n'existe pas ou plus.</p>
      <a routerLink="/carte" class="btn btn-primary">Retour à la carte</a>
    </section>
  `,
})
export class NotFoundPage {}
