-- =====================================================================
--  Hanami Sushi — Schéma PostgreSQL (version 17+)
--  Auteur : Adam Foued Balbali
-- =====================================================================
BEGIN;

CREATE EXTENSION IF NOT EXISTS pgcrypto;   -- gen_random_uuid()
CREATE EXTENSION IF NOT EXISTS unaccent;   -- recherche sans accents
CREATE EXTENSION IF NOT EXISTS citext;     -- e-mails insensibles à la casse

CREATE SCHEMA IF NOT EXISTS shop;
SET search_path = shop, public;

-- ---------------------------------------------------------------------
--  Types énumérés
-- ---------------------------------------------------------------------
CREATE TYPE user_role    AS ENUM ('CUSTOMER', 'ADMIN');
CREATE TYPE order_status AS ENUM ('PENDING', 'PAID', 'PREPARING',
                                  'DELIVERING', 'DELIVERED', 'CANCELLED');
CREATE TYPE delivery_mode AS ENUM ('DELIVERY', 'PICKUP');

-- ---------------------------------------------------------------------
--  Fonction utilitaire : mise à jour automatique de updated_at
-- ---------------------------------------------------------------------
CREATE OR REPLACE FUNCTION touch_updated_at() RETURNS trigger
LANGUAGE plpgsql AS $$
BEGIN
  NEW.updated_at := now();
  RETURN NEW;
END;
$$;

-- ---------------------------------------------------------------------
--  Utilisateurs
-- ---------------------------------------------------------------------
CREATE TABLE users (
  id            uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  email         citext      NOT NULL UNIQUE,
  password_hash text        NOT NULL,
  first_name    varchar(80) NOT NULL,
  last_name     varchar(80) NOT NULL,
  phone         varchar(20),
  role          user_role   NOT NULL DEFAULT 'CUSTOMER',
  created_at    timestamptz NOT NULL DEFAULT now(),
  updated_at    timestamptz NOT NULL DEFAULT now(),
  CONSTRAINT users_email_format CHECK (email ~* '^[^@\s]+@[^@\s]+\.[^@\s]+$')
);
CREATE TRIGGER users_touch BEFORE UPDATE ON users
  FOR EACH ROW EXECUTE FUNCTION touch_updated_at();

CREATE TABLE addresses (
  id          uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id     uuid NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  label       varchar(40)  NOT NULL DEFAULT 'Domicile',
  street      varchar(160) NOT NULL,
  postal_code char(5)      NOT NULL CHECK (postal_code ~ '^[0-9]{5}$'),
  city        varchar(80)  NOT NULL,
  instructions varchar(255),
  is_default  boolean NOT NULL DEFAULT false
);
-- une seule adresse par défaut par utilisateur
CREATE UNIQUE INDEX addresses_one_default
  ON addresses(user_id) WHERE is_default;

-- ---------------------------------------------------------------------
--  Catalogue
-- ---------------------------------------------------------------------
CREATE TABLE categories (
  id         serial PRIMARY KEY,
  slug       varchar(60)  NOT NULL UNIQUE,
  name       varchar(80)  NOT NULL,
  position   smallint     NOT NULL DEFAULT 0
);

CREATE TABLE allergens (
  code  varchar(20) PRIMARY KEY,         -- ex : 'POISSON', 'SESAME'
  label varchar(60) NOT NULL
);

CREATE TABLE products (
  id           uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  category_id  integer NOT NULL REFERENCES categories(id),
  slug         varchar(80)  NOT NULL UNIQUE,
  name         varchar(120) NOT NULL,
  description  text         NOT NULL DEFAULT '',
  price_cents  integer      NOT NULL CHECK (price_cents > 0),
  pieces       smallint     NOT NULL DEFAULT 1 CHECK (pieces > 0),
  image_url    varchar(255),
  is_vegetarian boolean     NOT NULL DEFAULT false,
  is_spicy      boolean     NOT NULL DEFAULT false,
  is_available  boolean     NOT NULL DEFAULT true,
  stock        integer      NOT NULL DEFAULT 100 CHECK (stock >= 0),
  tags         jsonb        NOT NULL DEFAULT '[]'::jsonb,
  search_vector tsvector GENERATED ALWAYS AS (
      setweight(to_tsvector('french', coalesce(name, '')), 'A') ||
      setweight(to_tsvector('french', coalesce(description, '')), 'B')
  ) STORED,
  created_at   timestamptz NOT NULL DEFAULT now(),
  updated_at   timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX products_category_idx ON products(category_id);
CREATE INDEX products_search_idx   ON products USING gin(search_vector);
CREATE INDEX products_tags_idx     ON products USING gin(tags);
CREATE TRIGGER products_touch BEFORE UPDATE ON products
  FOR EACH ROW EXECUTE FUNCTION touch_updated_at();

CREATE TABLE product_allergens (
  product_id    uuid        NOT NULL REFERENCES products(id) ON DELETE CASCADE,
  allergen_code varchar(20) NOT NULL REFERENCES allergens(code),
  PRIMARY KEY (product_id, allergen_code)
);

-- ---------------------------------------------------------------------
--  Commandes
-- ---------------------------------------------------------------------
CREATE SEQUENCE order_number_seq START 1000;

CREATE TABLE orders (
  id              uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  number          varchar(20) NOT NULL UNIQUE
                  DEFAULT 'HS-' || nextval('order_number_seq'),
  user_id         uuid NOT NULL REFERENCES users(id),
  status          order_status  NOT NULL DEFAULT 'PENDING',
  delivery_mode   delivery_mode NOT NULL DEFAULT 'DELIVERY',
  delivery_address jsonb,                  -- copie figée de l'adresse
  slot_start      timestamptz NOT NULL,     -- créneau souhaité
  subtotal_cents  integer NOT NULL CHECK (subtotal_cents >= 0),
  delivery_cents  integer NOT NULL DEFAULT 0 CHECK (delivery_cents >= 0),
  total_cents     integer GENERATED ALWAYS AS (subtotal_cents + delivery_cents) STORED,
  payment_ref     varchar(120),
  note            varchar(500),
  created_at      timestamptz NOT NULL DEFAULT now(),
  updated_at      timestamptz NOT NULL DEFAULT now(),
  CONSTRAINT orders_address_required CHECK (
    delivery_mode = 'PICKUP' OR delivery_address IS NOT NULL)
);
CREATE INDEX orders_user_idx   ON orders(user_id, created_at DESC);
CREATE INDEX orders_status_idx ON orders(status);
CREATE TRIGGER orders_touch BEFORE UPDATE ON orders
  FOR EACH ROW EXECUTE FUNCTION touch_updated_at();

CREATE TABLE order_items (
  order_id         uuid NOT NULL REFERENCES orders(id) ON DELETE CASCADE,
  product_id       uuid NOT NULL REFERENCES products(id),
  product_name     varchar(120) NOT NULL,    -- copie figée
  unit_price_cents integer  NOT NULL CHECK (unit_price_cents > 0),
  quantity         smallint NOT NULL CHECK (quantity BETWEEN 1 AND 50),
  PRIMARY KEY (order_id, product_id)
);

-- Historique des changements de statut (traçabilité)
CREATE TABLE order_status_history (
  id         bigserial PRIMARY KEY,
  order_id   uuid NOT NULL REFERENCES orders(id) ON DELETE CASCADE,
  old_status order_status,
  new_status order_status NOT NULL,
  changed_at timestamptz NOT NULL DEFAULT now()
);

CREATE OR REPLACE FUNCTION log_order_status() RETURNS trigger
LANGUAGE plpgsql AS $$
BEGIN
  IF TG_OP = 'INSERT' OR NEW.status IS DISTINCT FROM OLD.status THEN
    INSERT INTO order_status_history(order_id, old_status, new_status)
    VALUES (NEW.id, CASE WHEN TG_OP = 'UPDATE' THEN OLD.status END, NEW.status);
  END IF;
  RETURN NEW;
END;
$$;
CREATE TRIGGER orders_status_log AFTER INSERT OR UPDATE OF status ON orders
  FOR EACH ROW EXECUTE FUNCTION log_order_status();

-- ---------------------------------------------------------------------
--  Vues pour le back-office
-- ---------------------------------------------------------------------
CREATE VIEW v_daily_sales AS
SELECT date_trunc('day', created_at)::date AS day,
       count(*)                            AS orders,
       sum(total_cents)                    AS revenue_cents
FROM orders
WHERE status NOT IN ('PENDING', 'CANCELLED')
GROUP BY 1
ORDER BY 1 DESC;

CREATE VIEW v_top_products AS
SELECT p.id, p.name, sum(oi.quantity) AS sold
FROM order_items oi
JOIN orders   o ON o.id = oi.order_id AND o.status NOT IN ('PENDING','CANCELLED')
JOIN products p ON p.id = oi.product_id
GROUP BY p.id, p.name
ORDER BY sold DESC;

COMMIT;
