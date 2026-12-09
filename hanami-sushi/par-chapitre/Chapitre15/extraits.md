# Extraits — Chapitre 15 — Le back-office et le temps réel

## Extrait 1

```typescript
private readonly csvExport = injectAsync(
  () => import('./csv-export.service').then((m) => m.CsvExportService),
  { prefetch: onIdle },
);
```

## Extrait 2

```sql
LISTEN catalog_changed;
UPDATE shop.products SET stock = stock - 1 WHERE slug = 'dragon-roll';
-- Asynchronous notification "catalog_changed" with payload
-- {"op" : "UPDATE", "slug" : "dragon-roll", "priceCents" : 1190, "stock" : 98, …}
```

## Extrait 3

```nginx
location = /api/catalog/events {
  proxy_pass http://api:3000;
  proxy_http_version 1.1;
  proxy_set_header Connection '';
  proxy_buffering off;
  proxy_read_timeout 1h;
}
```
