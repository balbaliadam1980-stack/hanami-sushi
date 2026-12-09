/**
 * @file catalog.page.ts
 * @description Page de la carte : catégories, recherche, filtres et tri.
 * @author Adam Foued Balbali
 * @copyright 2026 Adam Foued Balbali — projet Hanami Sushi du livre « Angular 22 par la pratique »
 */

import { Component, computed, debounced, inject, input, signal } from '@angular/core';
import { Router } from '@angular/router';
import type { ProductFilters, ProductSort } from '../../core/models/product';
import { CatalogService } from '../../core/services/catalog.service';
import { ProductCard } from '../../shared/components/product-card';

@Component({
  selector: 'hs-catalog-page',
  imports: [ProductCard],
  templateUrl: './catalog.page.html',
  styleUrl: './catalog.page.scss',
})
export class CatalogPage {
  private readonly catalog = inject(CatalogService);
  private readonly router = inject(Router);

  /** Paramètre d'URL ?categorie=… injecté automatiquement (withComponentInputBinding). */
  readonly categorie = input<string>();

  protected readonly categories = this.catalog.categories;
  protected readonly search = signal('');
  protected readonly vegetarian = signal(false);
  protected readonly sort = signal<ProductSort>('name');

  /** La saisie n'est envoyée au serveur qu'après 300 ms d'inactivité. */
  private readonly debouncedSearch = debounced(this.search, 300);

  protected readonly filters = computed<ProductFilters>(() => ({
    category: this.categorie() ?? null,
    q: (this.debouncedSearch.value() ?? '').trim(),
    vegetarian: this.vegetarian(),
    sort: this.sort(),
  }));

  protected readonly products = this.catalog.products(this.filters);

  protected readonly title = computed(() => {
    const slug = this.categorie();
    return this.categories.value().find((c) => c.slug === slug)?.name ?? 'Toute la carte';
  });

  selectCategory(slug: string | null): void {
    void this.router.navigate([], {
      queryParams: { categorie: slug },
      queryParamsHandling: 'merge',
    });
  }

  resetFilters(): void {
    this.search.set('');
    this.vegetarian.set(false);
    this.sort.set('name');
    this.selectCategory(null);
  }
}
