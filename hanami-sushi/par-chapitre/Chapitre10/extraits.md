# Extraits — Chapitre 10 — La navigation avec le routeur

## Extrait 1

```text
Initial chunk files   | Names                 |  Raw size | Estimated transfer size
main-XXXX.js          | main                  | 182.40 kB |                48.11 kB
styles-XXXX.css       | styles                |   6.85 kB |                 1.71 kB

Lazy chunk files      | Names                 |  Raw size | Estimated transfer size
chunk-XXXX.js         | checkout-page         |  41.20 kB |                10.02 kB
chunk-XXXX.js         | admin-routes          |  38.75 kB |                 9.40 kB
chunk-XXXX.js         | catalog-page          |   9.80 kB |                 3.12 kB
...
```

## Extrait 2

```typescript
provideRouter(
  routes,
  withComponentInputBinding(),
  withViewTransitions(),
  withInMemoryScrolling({ scrollPositionRestoration: 'top' }),
),
```

## Extrait 3

```html
<a routerLink="/carte">La carte</a>
<a [routerLink]="['/produit', p.slug]">{{ p.name }}</a>
<a routerLink="/carte" [queryParams]="{ categorie: 'makis' }">Makis</a>
```

## Extrait 4

```typescript
await this.router.navigate(['/commande/confirmation', order.id]);
await this.router.navigateByUrl(this.retour() ?? '/carte');
```

## Extrait 5

```typescript
{
  path: 'admin',
  canMatch: [adminGuard],
  loadChildren: () => import('./features/admin/admin.routes').then((m) => m.ADMIN_ROUTES),
},
```
