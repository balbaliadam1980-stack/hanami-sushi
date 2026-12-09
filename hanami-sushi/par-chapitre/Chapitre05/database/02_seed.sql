-- @file 02_seed.sql
-- @description Données de démonstration.
-- @author Adam Foued Balbali
-- @copyright 2026 Adam Foued Balbali — projet Hanami Sushi du livre « Angular 22 par la pratique »

-- =====================================================================
--  Hanami Sushi — Données initiales
-- =====================================================================
BEGIN;
SET search_path = shop, public;

INSERT INTO categories (slug, name, position) VALUES
  ('plateaux',   'Plateaux',         1),
  ('makis',      'Makis',            2),
  ('california', 'California rolls', 3),
  ('nigiris',    'Nigiris',          4),
  ('sashimis',   'Sashimis',         5),
  ('poke',       'Poke bowls',       6),
  ('extras',     'Accompagnements',  7),
  ('desserts',   'Desserts',         8),
  ('boissons',   'Boissons',         9);

-- Allergènes réglementaires (règlement UE n° 1169/2011)
INSERT INTO allergens (code, label) VALUES
  ('POISSON',   'Poisson'),
  ('CRUSTACES', 'Crustacés'),
  ('SOJA',      'Soja'),
  ('SESAME',    'Sésame'),
  ('GLUTEN',    'Gluten'),
  ('OEUF',      'Œuf'),
  ('LAIT',      'Lait'),
  ('MOLLUSQUES','Mollusques'),
  ('ARACHIDE',  'Arachide');

-- Fonction d'aide pour insérer un produit à partir du slug de catégorie
CREATE OR REPLACE FUNCTION pg_temp.add_product(
  p_cat text, p_slug text, p_name text, p_desc text, p_price int,
  p_pieces int, p_veg boolean, p_spicy boolean, p_allergens text[], p_tags jsonb)
RETURNS void LANGUAGE plpgsql AS $$
DECLARE v_id uuid;
BEGIN
  INSERT INTO products (category_id, slug, name, description, price_cents,
                        pieces, image_url, is_vegetarian, is_spicy, tags)
  SELECT c.id, p_slug, p_name, p_desc, p_price, p_pieces,
         '/images/products/' || p_slug || '.webp', p_veg, p_spicy, p_tags
  FROM categories c WHERE c.slug = p_cat
  RETURNING id INTO v_id;

  INSERT INTO product_allergens (product_id, allergen_code)
  SELECT v_id, unnest(p_allergens);
END $$;

SELECT pg_temp.add_product('plateaux','plateau-hanami','Plateau Hanami',
  'Assortiment de 24 pièces : makis saumon, california avocat, nigiris thon et saumon, sashimis.',
  3290, 24, false, false, ARRAY['POISSON','SOJA','SESAME'], '["best-seller","partage"]');
SELECT pg_temp.add_product('plateaux','plateau-veggie','Plateau Végétarien',
  '18 pièces végétariennes : concombre, avocat, cheese, inari et futomaki légumes.',
  2190, 18, true, false, ARRAY['SOJA','SESAME','LAIT'], '["vegetarien"]');
SELECT pg_temp.add_product('plateaux','plateau-sakura','Plateau Sakura',
  '36 pièces pour 3 personnes, avec dragon rolls et nigiris flambés.',
  4890, 36, false, true, ARRAY['POISSON','CRUSTACES','SOJA','SESAME','OEUF'], '["partage","nouveau"]');

SELECT pg_temp.add_product('makis','maki-saumon','Maki saumon',
  'Riz vinaigré, saumon frais de Norvège, feuille de nori.', 590, 6, false, false,
  ARRAY['POISSON'], '[]');
SELECT pg_temp.add_product('makis','maki-thon','Maki thon',
  'Thon albacore, riz vinaigré, nori.', 650, 6, false, false, ARRAY['POISSON'], '[]');
SELECT pg_temp.add_product('makis','maki-concombre','Maki concombre',
  'Concombre croquant et sésame.', 450, 6, true, false, ARRAY['SESAME'], '["vegetarien"]');
SELECT pg_temp.add_product('makis','maki-avocat-cheese','Maki avocat cheese',
  'Avocat et fromage frais.', 520, 6, true, false, ARRAY['LAIT'], '["vegetarien"]');

SELECT pg_temp.add_product('california','california-saumon-avocat','California saumon avocat',
  'Rouleau inversé saumon, avocat, sésame grillé.', 690, 6, false, false,
  ARRAY['POISSON','SESAME'], '["best-seller"]');
SELECT pg_temp.add_product('california','california-crevette-tempura','California crevette tempura',
  'Crevette tempura croustillante, mayonnaise épicée.', 790, 6, false, true,
  ARRAY['CRUSTACES','GLUTEN','OEUF'], '[]');
SELECT pg_temp.add_product('california','dragon-roll','Dragon roll',
  'Anguille grillée, avocat en écailles, sauce teriyaki.', 1190, 8, false, false,
  ARRAY['POISSON','SOJA','GLUTEN','SESAME'], '["nouveau"]');
SELECT pg_temp.add_product('california','spicy-tuna','Spicy tuna roll',
  'Tartare de thon relevé au piment, ciboulette.', 820, 6, false, true,
  ARRAY['POISSON','OEUF'], '[]');

SELECT pg_temp.add_product('nigiris','nigiri-saumon','Nigiri saumon',
  'Tranche de saumon sur riz vinaigré.', 480, 2, false, false, ARRAY['POISSON'], '[]');
SELECT pg_temp.add_product('nigiris','nigiri-thon','Nigiri thon',
  'Thon rouge sur riz vinaigré.', 560, 2, false, false, ARRAY['POISSON'], '[]');
SELECT pg_temp.add_product('nigiris','nigiri-saumon-flambe','Nigiri saumon flambé',
  'Saumon mi-cuit au chalumeau, sauce teriyaki.', 590, 2, false, false,
  ARRAY['POISSON','SOJA','GLUTEN'], '["best-seller"]');

SELECT pg_temp.add_product('sashimis','sashimi-saumon','Sashimi saumon',
  'Neuf tranches de saumon cru.', 990, 9, false, false, ARRAY['POISSON'], '[]');
SELECT pg_temp.add_product('sashimis','sashimi-mix','Sashimi mix',
  'Saumon, thon et daurade, douze tranches.', 1390, 12, false, false, ARRAY['POISSON'], '[]');

SELECT pg_temp.add_product('poke','poke-saumon','Poke bowl saumon',
  'Riz, saumon mariné, edamame, mangue, avocat, chou rouge.', 1290, 1, false, false,
  ARRAY['POISSON','SOJA','SESAME'], '["best-seller"]');
SELECT pg_temp.add_product('poke','poke-tofu','Poke bowl tofu',
  'Riz, tofu grillé, edamame, wakamé, carottes, sauce sésame.', 1150, 1, true, false,
  ARRAY['SOJA','SESAME'], '["vegetarien"]');

SELECT pg_temp.add_product('extras','soupe-miso','Soupe miso',
  'Bouillon dashi, tofu, wakamé, ciboule.', 350, 1, false, false,
  ARRAY['SOJA','POISSON'], '[]');
SELECT pg_temp.add_product('extras','edamame','Edamame',
  'Fèves de soja au sel de Guérande.', 400, 1, true, false, ARRAY['SOJA'], '["vegetarien"]');
SELECT pg_temp.add_product('extras','salade-chou','Salade de chou',
  'Chou blanc, sauce sésame maison.', 300, 1, true, false, ARRAY['SESAME'], '["vegetarien"]');

SELECT pg_temp.add_product('desserts','mochi-mangue','Mochi mangue',
  'Deux mochis glacés à la mangue.', 450, 2, true, false, ARRAY['LAIT'], '[]');
SELECT pg_temp.add_product('desserts','mochi-the-vert','Mochi thé vert',
  'Deux mochis glacés au thé matcha.', 450, 2, true, false, ARRAY['LAIT'], '["nouveau"]');

SELECT pg_temp.add_product('boissons','the-glace-yuzu','Thé glacé yuzu',
  'Thé vert infusé à froid et yuzu, 33 cl.', 350, 1, true, false, ARRAY[]::text[], '[]');
SELECT pg_temp.add_product('boissons','eau-minerale','Eau minérale',
  'Bouteille 50 cl.', 200, 1, true, false, ARRAY[]::text[], '[]');

-- Compte administrateur (mot de passe : Admin#2026 — à changer en production !)
INSERT INTO users (email, password_hash, first_name, last_name, role)
VALUES ('admin@hanami-sushi.fr', crypt('Admin#2026', gen_salt('bf', 10)),
        'Adam', 'Admin', 'ADMIN');

-- Client de démonstration (mot de passe : Client#2026)
INSERT INTO users (email, password_hash, first_name, last_name, phone)
VALUES ('client@exemple.fr', crypt('Client#2026', gen_salt('bf', 10)),
        'Inès', 'Martin', '0612345678');

INSERT INTO addresses (user_id, street, postal_code, city, is_default)
SELECT id, '12 rue des Cerisiers', '91000', 'Évry-Courcouronnes', true
FROM users WHERE email = 'client@exemple.fr';

COMMIT;
