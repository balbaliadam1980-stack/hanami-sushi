# Chapitre 6 — L'API REST avec Node.js et Express

## Objectifs

- l'initialisation d'un projet Node.js en TypeScript sans étape de compilation en développement ;
- la configuration et la connexion à PostgreSQL ;
- la validation des données avec Zod 4 ;
- les services métier : catalogue, authentification, commandes ;
- les routes et l'assemblage de l'application Express ;
- les tests manuels de l'API.

## Fichiers du projet présentés dans ce chapitre

Chemins relatifs à la racine du projet `hanami-sushi/` :

- `backend/package.json`
- `backend/tsconfig.json`
- `backend/.env.example`
- `backend/src/config/env.ts`
- `backend/src/db/pool.ts`
- `backend/src/utils/http-error.ts`
- `backend/src/middlewares/error.ts`
- `backend/src/middlewares/validate.ts`
- `backend/src/schemas/auth.schema.ts`
- `backend/src/schemas/order.schema.ts`
- `backend/src/schemas/product.schema.ts`
- `backend/src/middlewares/auth.ts`
- `backend/src/services/auth.service.ts`
- `backend/src/services/catalog.service.ts`
- `backend/src/services/order.service.ts`
- `backend/src/routes/catalog.routes.ts`
- `backend/src/routes/auth.routes.ts`
- `backend/src/routes/orders.routes.ts`
- `backend/src/app.ts`
- `backend/src/server.ts`
- `backend/api.http`

## Extraits et commandes

Les 2 extraits de code et commandes cités dans le texte du chapitre sont regroupés dans `extraits.md`.

## Exécuter le code

Ce dossier contient les fichiers **étudiés** dans le chapitre, à leur place dans l'arborescence. Plusieurs fichiers dépendent de fichiers présentés dans d'autres chapitres : pour lancer l'application, utilisez le projet complet à la racine du dépôt (voir son `README.md`).
