# Extraits — Chapitre 9 — Charger et garder les données à jour avec httpResource

## Extrait 1

```typescript
const resource = httpResource<Product[]>(/* … */);
return reloadOn(this.events.version, resource);
```
