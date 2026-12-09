# Chapitre 11 — Le panier : gérer l'état avec les signaux

## Objectifs

- le patron *store* : état privé, lecture publique, modifications contrôlées ;
- les règles d'immutabilité ;
- la persistance dans le `localStorage` avec un effet ;
- l'accès sûr aux API du navigateur en rendu serveur ;
- la page panier et ses incitations commerciales ;
- la synchronisation du panier avec le catalogue : prix, stock et disponibilité.

## Fichiers du projet présentés dans ce chapitre

Chemins relatifs à la racine du projet `hanami-sushi/` :

- `frontend/src/app/core/services/browser-storage.ts`
- `frontend/src/app/core/services/cart.store.ts`
- `frontend/src/app/features/cart/cart.page.ts`
- `frontend/src/app/features/cart/cart.page.scss`
- `frontend/src/app/core/services/cart-sync.ts`

## Exécuter le code

Ce dossier contient les fichiers **étudiés** dans le chapitre, à leur place dans l'arborescence. Plusieurs fichiers dépendent de fichiers présentés dans d'autres chapitres : pour lancer l'application, utilisez le projet complet à la racine du dépôt (voir son `README.md`).
