# Extraits — Chapitre 17 — Tester l'application

## Extrait 1

```bash
ng test                  # mode watch
ng test --watch=false    # exécution unique (intégration continue)
ng test --coverage       # rapport de couverture de code
```

## Extrait 2

```typescript
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { ProductCard } from './product-card';
import { CartStore } from '../../core/services/cart.store';

describe('ProductCard', () => {
  it('affiche le produit et l\'ajoute au panier', async () => {
    TestBed.configureTestingModule({ providers: [provideRouter([])] });
    const fixture = TestBed.createComponent(ProductCard);
    fixture.componentRef.setInput('product', {
      id: 'p1', slug: 'maki-saumon', name: 'Maki saumon', priceCents: 590,
      pieces: 6, imageUrl: null, isVegetarian: false, isSpicy: false, tags: [],
    });
    await fixture.whenStable();

    const el: HTMLElement = fixture.nativeElement;
    expect(el.querySelector('h3')?.textContent).toContain('Maki saumon');
    expect(el.textContent).toContain('5,90');

    el.querySelector<HTMLButtonElement>('button')!.click();
    expect(TestBed.inject(CartStore).count()).toBe(1);
  });
});
```

## Extrait 3

```bash
docker run -d --name hanami-test -p 5433:5432 \
  -e POSTGRES_USER=hanami -e POSTGRES_PASSWORD=hanami -e POSTGRES_DB=hanami_test postgres:17-alpine
for f in database/*.sql; do psql -h localhost -p 5433 -U hanami -d hanami_test -f "$f"; done
cd backend && npm test
```

## Extrait 4

```bash
npx playwright install    # une seule fois : télécharge les navigateurs
npm run e2e
npx playwright show-report
npx playwright codegen http://localhost:4200   # enregistre un test en naviguant
```
