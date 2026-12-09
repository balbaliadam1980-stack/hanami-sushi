/**
 * @file product-form.page.ts
 * @description Back-office : formulaire de création et de modification d'un produit (Signal Forms).
 * @author Adam Foued Balbali
 * @copyright 2026 Adam Foued Balbali — projet Hanami Sushi du livre « Angular 22 par la pratique »
 */

import { Component, inject, input, linkedSignal, untracked } from '@angular/core';
import {
  FormField, FormRoot, form, max, min, pattern, required,
} from '@angular/forms/signals';
import { Router, RouterLink } from '@angular/router';
import { CatalogService } from '../../core/services/catalog.service';
import { ToastService } from '../../core/services/toast.service';
import { FieldErrors } from '../../shared/components/field-errors';
import { AdminService, type ProductPayload } from './admin.service';

/**
 * Modèle du formulaire : un <select> et un champ texte manipulent des chaînes.
 * categoryId est donc une chaîne et imageUrl est toujours présent ; la
 * conversion vers ProductPayload se fait à l'enregistrement.
 */
type ProductFormModel = Omit<ProductPayload, 'categoryId' | 'imageUrl'> & {
  categoryId: string;
  imageUrl: string;
};

const EMPTY: ProductFormModel = {
  categoryId: '1', slug: '', name: '', description: '', priceCents: 0, pieces: 1, imageUrl: '',
  isVegetarian: false, isSpicy: false, isAvailable: true, stock: 100, allergens: [], tags: [],
};

@Component({
  selector: 'hs-product-form-page',
  imports: [FormField, FormRoot, FieldErrors, RouterLink],
  templateUrl: './product-form.page.html',
  styles: `
    .grid2 { display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; }
    .field { margin-bottom: 1rem; label { display: block; font-weight: 500; margin-bottom: .3rem; } }
    .allergens { display: flex; flex-wrap: wrap; gap: .8rem; }
    .bar { display: flex; gap: 1rem; justify-content: flex-end; }
  `,
})
export class ProductFormPage {
  private readonly catalog = inject(CatalogService);
  private readonly admin = inject(AdminService);
  private readonly router = inject(Router);
  private readonly toast = inject(ToastService);

  /** :slug présent = modification ; absent = création */
  readonly slug = input<string>();
  protected readonly categories = this.catalog.categories;
  protected readonly allergens = this.catalog.allergens;
  private readonly existing = this.catalog.product(this.slug);

  /**
   * linkedSignal : le modèle est réinitialisé dès que le produit existant
   * est chargé, tout en restant modifiable localement par le formulaire.
   * La source ne dépend que de l'identifiant du produit et du chargement des
   * catégories : les rechargements du catalogue (temps réel, retour sur
   * l'onglet, minuterie de 2 min) n'effacent donc pas la saisie en cours.
   */
  private readonly model = linkedSignal<string, ProductFormModel>({
    source: () => `${this.existing.hasValue() ? this.existing.value().id : ''}|${this.categories.value().length}`,
    // Même produit (simple relecture) : on garde la saisie en cours
    computation: (key, previous) =>
      previous && previous.source === key ? previous.value : untracked(() => this.initialModel()),
  });

  private initialModel(): ProductFormModel {
    if (!this.existing.hasValue()) return { ...EMPTY };
    const p = this.existing.value();
    const categoryId = this.categories.value().find((c) => c.slug === p.categorySlug)?.id ?? 1;
    return {
      categoryId: String(categoryId), slug: p.slug, name: p.name, description: p.description,
      priceCents: p.priceCents, pieces: p.pieces, imageUrl: p.imageUrl ?? '',
      isVegetarian: p.isVegetarian, isSpicy: p.isSpicy, isAvailable: p.isAvailable,
      stock: p.stock, allergens: [...p.allergens], tags: [...p.tags],
    };
  }

  protected readonly productForm = form(
    this.model,
    (path) => {
      required(path.name, { message: 'Nom obligatoire.' });
      required(path.slug, { message: 'Identifiant d\'URL obligatoire.' });
      pattern(path.slug, /^[a-z0-9-]+$/, { message: 'Minuscules, chiffres et tirets.' });
      min(path.priceCents, 1, { message: 'Le prix doit être positif.' });
      max(path.priceCents, 20000, { message: 'Prix anormalement élevé (> 200 €).' });
      min(path.pieces, 1);
      min(path.stock, 0);
    },
    {
      submission: {
        action: async () => {
          const m = this.model();
          const payload: ProductPayload = {
            ...m,
            categoryId: Number(m.categoryId),
            imageUrl: m.imageUrl || undefined,
          };
          await this.admin.saveProduct(payload, this.existing.value()?.id);
          this.toast.success('Produit enregistré');
          await this.router.navigate(['/admin/produits']);
        },
      },
    },
  );

  /** Génère automatiquement le slug à partir du nom saisi. */
  suggestSlug(): void {
    if (this.model().slug) return;
    const slug = this.model().name.toLowerCase().normalize('NFD')
      .replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
    this.model.update((m) => ({ ...m, slug }));
  }

  toggleAllergen(code: string, checked: boolean): void {
    this.model.update((m) => ({
      ...m,
      allergens: checked ? [...m.allergens, code] : m.allergens.filter((a) => a !== code),
    }));
  }
}
