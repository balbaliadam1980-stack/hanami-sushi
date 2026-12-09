# Chapitre 15 — Le back-office et le temps réel

## Objectifs

- les routes d'administration côté API ;
- les routes enfants et la mise en page du back-office ;
- le tableau de bord et son histogramme SVG ;
- le suivi des commandes en quasi temps réel ;
- le chargement d'un service à la demande avec `injectAsync()` ;
- la gestion de la carte et le formulaire d'édition avec `linkedSignal` ;
- la diffusion en temps réel des changements de la carte avec `LISTEN/NOTIFY` et les Server-Sent Events.

## Fichiers du projet présentés dans ce chapitre

Chemins relatifs à la racine du projet `hanami-sushi/` :

- `backend/src/routes/admin.routes.ts`
- `frontend/src/app/features/admin/admin.routes.ts`
- `frontend/src/app/features/admin/admin-layout.ts`
- `frontend/src/app/features/admin/admin.service.ts`
- `frontend/src/app/features/admin/dashboard.page.ts`
- `frontend/src/app/features/admin/admin-orders.page.ts`
- `frontend/src/app/features/admin/csv-export.service.ts`
- `frontend/src/app/features/admin/admin-products.page.ts`
- `frontend/src/app/features/admin/product-form.page.ts`
- `frontend/src/app/features/admin/product-form.page.html`
- `database/03_catalog_events.sql`
- `backend/src/services/catalog-events.service.ts`

## Extraits et commandes

Les 3 extraits de code et commandes cités dans le texte du chapitre sont regroupés dans `extraits.md`.

## Exécuter le code

Ce dossier contient les fichiers **étudiés** dans le chapitre, à leur place dans l'arborescence. Plusieurs fichiers dépendent de fichiers présentés dans d'autres chapitres : pour lancer l'application, utilisez le projet complet à la racine du dépôt (voir son `README.md`).
