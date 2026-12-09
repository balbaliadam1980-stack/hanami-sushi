# Extraits — Chapitre 14 — Commande et paiement en ligne avec Stripe

## Extrait 1

```bash
stripe login
stripe listen --forward-to localhost:3000/api/payments/webhook
# > Ready! Your webhook signing secret is whsec_xxx...
```

## Extrait 2

```sql
WITH expired AS (
  UPDATE shop.orders SET status = 'CANCELLED'
  WHERE status = 'PENDING' AND created_at < now() - interval '30 minutes'
  RETURNING id
)
UPDATE shop.products p SET stock = p.stock + oi.quantity
FROM shop.order_items oi JOIN expired e ON e.id = oi.order_id
WHERE p.id = oi.product_id;
```
