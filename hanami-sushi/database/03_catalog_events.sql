-- @file 03_catalog_events.sql
-- @description Notifications temps réel des changements du catalogue.
-- @author Adam Foued Balbali
-- @copyright 2026 Adam Foued Balbali — projet Hanami Sushi du livre « Angular 22 par la pratique »

-- =====================================================================
--  Hanami Sushi — Migration 003 : notifications de changement du catalogue
--  Chaque modification d'un produit (prix, stock, disponibilité…) publie
--  un message sur le canal « catalog_changed », relayé par l'API aux
--  navigateurs connectés (Server-Sent Events).
-- =====================================================================
BEGIN;
SET search_path = shop, public;

CREATE OR REPLACE FUNCTION notify_catalog_changed() RETURNS trigger
LANGUAGE plpgsql AS $$
DECLARE
  p shop.products;
BEGIN
  p := CASE WHEN TG_OP = 'DELETE' THEN OLD ELSE NEW END;
  PERFORM pg_notify('catalog_changed', json_build_object(
    'op',          TG_OP,
    'id',          p.id,
    'slug',        p.slug,
    'priceCents',  p.price_cents,
    'stock',       p.stock,
    'isAvailable', p.is_available
  )::text);
  RETURN NULL;   -- déclencheur AFTER : la valeur de retour est ignorée
END;
$$;

CREATE TRIGGER products_notify
  AFTER INSERT OR UPDATE OR DELETE ON products
  FOR EACH ROW EXECUTE FUNCTION notify_catalog_changed();

COMMIT;
