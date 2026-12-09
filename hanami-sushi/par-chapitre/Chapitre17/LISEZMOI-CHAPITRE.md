# Chapitre 17 — Tester l'application

## Objectifs

- la pyramide des tests et la stratégie retenue ;
- Vitest, le nouvel exécuteur de tests d'Angular ;
- les tests d'un store, d'un pipe et d'un schéma Signal Forms ;
- les tests de composants ;
- les tests d'intégration de l'API ;
- les tests de bout en bout du parcours d'achat avec Playwright.

## Fichiers du projet présentés dans ce chapitre

Chemins relatifs à la racine du projet `hanami-sushi/` :

- `frontend/src/app/core/services/cart.store.spec.ts`
- `frontend/src/app/shared/pipes/euro.pipe.spec.ts`
- `frontend/src/app/features/checkout/checkout.model.spec.ts`
- `backend/vitest.config.ts`
- `backend/test/catalog.test.ts`
- `frontend/playwright.config.ts`
- `frontend/e2e/parcours-achat.spec.ts`

## Extraits et commandes

Les 4 extraits de code et commandes cités dans le texte du chapitre sont regroupés dans `extraits.md`.

## Exécuter le code

Ce dossier contient les fichiers **étudiés** dans le chapitre, à leur place dans l'arborescence. Plusieurs fichiers dépendent de fichiers présentés dans d'autres chapitres : pour lancer l'application, utilisez le projet complet à la racine du dépôt (voir son `README.md`).
