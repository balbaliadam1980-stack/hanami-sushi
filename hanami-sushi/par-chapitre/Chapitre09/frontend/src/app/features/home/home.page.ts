/**
 * @file home.page.ts
 * @description Page d'accueil : catégories et meilleures ventes.
 * @author Adam Foued Balbali
 * @copyright 2026 Adam Foued Balbali — projet Hanami Sushi du livre « Angular 22 par la pratique »
 */

import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CatalogService } from '../../core/services/catalog.service';
import { ProductCard } from '../../shared/components/product-card';

@Component({
  selector: 'hs-home-page',
  imports: [RouterLink, ProductCard],
  template: `
    <section class="hero">
      <div class="container hero-grid">
        <div>
          <p class="eyebrow">Fait main · Livré en 45 min</p>
          <h1>L'art du sushi,<br><span>livré chez vous.</span></h1>
          <p class="lead">Poissons frais sélectionnés chaque matin, riz préparé selon la tradition
            et une carte pensée pour tous, végétariens compris.</p>
          <div class="actions">
            <a routerLink="/carte" class="btn btn-primary btn-lg">Commander maintenant</a>
            <a routerLink="/carte" [queryParams]="{ categorie: 'plateaux' }" class="btn btn-ghost btn-lg">
              Voir les plateaux</a>
          </div>
        </div>
        <img src="/images/hero-plateau.webp" alt="Plateau de sushis Hanami" width="560" height="480" />
      </div>
    </section>

    <section class="container">
      <h2 class="section-title">Nos catégories</h2>
      <div class="chips">
        @for (c of catalog.categories.value(); track c.id) {
          <a class="chip" routerLink="/carte" [queryParams]="{ categorie: c.slug }">{{ c.name }}</a>
        }
      </div>
    </section>

    <section class="container">
      <h2 class="section-title">Les préférés de nos clients</h2>
      <!-- Chargement différé : les meilleures ventes ne bloquent pas le premier affichage -->
      @defer (on viewport; hydrate on viewport) {
        <div class="grid">
          @for (p of bestSellers.value(); track p.id; let first = $first) {
            <hs-product-card [product]="p" [priority]="first" />
          }
        </div>
      } @placeholder (minimum 300ms) {
        <div class="grid">
          @for (i of [1, 2, 3, 4]; track i) { <div class="skeleton card-skeleton"></div> }
        </div>
      }
    </section>

    <section class="container promises">
      <div><span>🐟</span><h3>Fraîcheur garantie</h3><p>Arrivage quotidien, aucune préparation de la veille.</p></div>
      <div><span>🛵</span><h3>Livraison offerte</h3><p>Dès 35 € d'achat dans un rayon de 5 km.</p></div>
      <div><span>🌱</span><h3>Options végétales</h3><p>Une gamme complète sans poisson ni viande.</p></div>
    </section>
  `,
  styleUrl: './home.page.scss',
})
export class HomePage {
  protected readonly catalog = inject(CatalogService);
  protected readonly bestSellers = this.catalog.bestSellers();
}
