# Extraits — Chapitre 16 — Rendu serveur, référencement, performance et accessibilité

## Extrait 1

```typescript
{
  path: '',
  renderMode: RenderMode.Server,
  headers: { 'Cache-Control': 'public, max-age=60, stale-while-revalidate=300' },
},
```

## Extrait 2

```html
@defer (on viewport; hydrate on viewport) { ... }
@defer (hydrate on interaction) { ... }
@defer (hydrate never) { ... }   <!-- contenu purement informatif -->
```

## Extrait 3

```bash
ng build
npm run serve:ssr
```
