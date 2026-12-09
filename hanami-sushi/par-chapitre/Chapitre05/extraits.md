# Extraits — Chapitre 5 — La base de données PostgreSQL

## Extrait 1

```sql
CREATE ROLE hanami WITH LOGIN PASSWORD 'hanami';
CREATE DATABASE hanami OWNER hanami ENCODING 'UTF8';
```

## Extrait 2

```sql
SET search_path = shop, public;
SELECT name
FROM products
WHERE search_vector @@ websearch_to_tsquery('french', 'saumons avocat');
```

## Extrait 3

```text
           name
--------------------------
 Plateau Hanami
 California saumon avocat
 Poke bowl saumon
```

## Extrait 4

```sql
-- Produits étiquetés « nouveau »
SELECT name FROM products WHERE tags ? 'nouveau';
```

## Extrait 5

```bash
psql -h localhost -U hanami -d hanami -v ON_ERROR_STOP=1 \
     -f database/01_schema.sql -f database/02_seed.sql
```

## Extrait 6

```sql
SELECT c.name, count(*) AS produits
FROM shop.products p JOIN shop.categories c ON c.id = p.category_id
GROUP BY c.name, c.position ORDER BY c.position;
```

## Extrait 7

```sql
SET search_path = shop, public;
BEGIN;
INSERT INTO orders (user_id, delivery_mode, delivery_address,
                    slot_start, subtotal_cents, delivery_cents)
SELECT id, 'DELIVERY', '{"street": "12 rue des Cerisiers"}',
       now() + interval '1 hour', 2000, 390
FROM users WHERE email = 'client@exemple.fr'
RETURNING number, total_cents;          -- HS-1000 | 2390

UPDATE orders SET status = 'PAID';
SELECT old_status, new_status FROM order_status_history;
--  old_status | new_status
-- ------------+------------
--             | PENDING
--  PENDING    | PAID
ROLLBACK;
```

## Extrait 8

```sql
EXPLAIN ANALYZE
SELECT name FROM shop.products
WHERE search_vector @@ websearch_to_tsquery('french', 'saumon');
```
