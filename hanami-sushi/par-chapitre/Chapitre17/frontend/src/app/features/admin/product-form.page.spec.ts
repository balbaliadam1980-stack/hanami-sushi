/**
 * @file product-form.page.spec.ts
 * @description Tests du formulaire produit : la saisie survit aux relectures du catalogue.
 * @author Adam Foued Balbali
 * @copyright 2026 Adam Foued Balbali — projet Hanami Sushi du livre « Angular 22 par la pratique »
 */

import { signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { CatalogService } from '../../core/services/catalog.service';
import { ProductFormPage } from './product-form.page';

const product = { id: 'p1', slug: 'dragon-roll', name: 'Dragon roll', description: 'd', priceCents: 1190,
  pieces: 8, imageUrl: null, isVegetarian: false, isSpicy: false, isAvailable: true, stock: 100,
  tags: [], categorySlug: 'makis', categoryName: 'Makis', allergens: [] };

it('ne perd pas la saisie quand le produit est relu', async () => {
  const value = signal<any>(product);
  const res = { value, hasValue: () => value() !== undefined, reload: () => true };
  TestBed.configureTestingModule({
    providers: [provideRouter([]), { provide: CatalogService, useValue: {
      product: () => res,
      categories: { value: signal([{ id: 3, slug: 'makis', name: 'Makis' }]) },
      allergens: { value: signal([]) },
    } }],
  });
  const f = TestBed.createComponent(ProductFormPage);
  const form = (f.componentInstance as any).productForm;
  expect(form.categoryId().value()).toBe('3');
  form.name().value.set('Dragon roll XL');
  value.set({ ...product });                 // relecture du catalogue : nouvel objet, même id
  expect(form.name().value()).toBe('Dragon roll XL');
  value.set({ ...product, id: 'p2', name: 'Autre' });   // autre produit : réinitialisation
  expect(form.name().value()).toBe('Autre');
});
