/**
 * @file catalog.service.ts
 * @description Accès au catalogue via httpResource.
 * @author Adam Foued Balbali
 * @copyright 2026 Adam Foued Balbali — projet Hanami Sushi du livre « Angular 22 par la pratique »
 */

import { httpResource } from '@angular/common/http';
import { inject, Service, type Signal } from '@angular/core';
import type { Allergen, Category, Product, ProductFilters } from '../models/product';
import { CatalogEvents, reloadOn } from './catalog-events';

/**
 * Accès au catalogue via l'API « httpResource » (stable depuis Angular 22) :
 * chaque ressource se recharge automatiquement quand ses signaux changent,
 * et les ressources de produits suivent en plus les changements du catalogue
 * publiés en temps réel par l'API (voir CatalogEvents).
 */
@Service()
export class CatalogService {
  private readonly events = inject(CatalogEvents);

  readonly categories = httpResource<Category[]>(() => '/api/categories', { defaultValue: [] });

  readonly allergens = httpResource<Allergen[]>(() => '/api/allergens', { defaultValue: [] });

  products(filters: Signal<ProductFilters>) {
    const resource = httpResource<Product[]>(
      () => {
        const f = filters();
        return {
          url: '/api/products',
          params: {
            ...(f.category ? { category: f.category } : {}),
            ...(f.q ? { q: f.q } : {}),
            ...(f.vegetarian ? { vegetarian: 'true' } : {}),
            sort: f.sort,
          },
        };
      },
      { defaultValue: [] },
    );
    return reloadOn(this.events.version, resource);
  }

  product(slug: Signal<string | undefined>) {
    // Retourner undefined suspend la requête tant que le slug est inconnu
    const resource = httpResource<Product>(() => (slug() ? `/api/products/${slug()}` : undefined));
    return reloadOn(this.events.version, resource);
  }

  bestSellers() {
    const resource = httpResource<Product[]>(() => '/api/products?sort=name', {
      defaultValue: [],
      parse: (raw) => (raw as Product[]).filter((p) => p.tags.includes('best-seller')),
    });
    return reloadOn(this.events.version, resource);
  }
}
