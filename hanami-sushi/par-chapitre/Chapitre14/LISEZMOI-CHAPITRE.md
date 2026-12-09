# Chapitre 14 — Commande et paiement en ligne avec Stripe

## Objectifs

- le service de commandes côté Angular ;
- le fonctionnement de Stripe Checkout et les raisons de ce choix ;
- la création de la session de paiement côté API ;
- la réception et la vérification du webhook ;
- les tests en mode développement avec la CLI Stripe ;
- les pages de confirmation et d'historique.

## Fichiers du projet présentés dans ce chapitre

Chemins relatifs à la racine du projet `hanami-sushi/` :

- `frontend/src/app/core/services/order.service.ts`
- `backend/src/services/payment.service.ts`
- `backend/src/routes/payments.routes.ts`
- `frontend/src/app/features/checkout/confirmation.page.ts`
- `frontend/src/app/features/account/orders.page.ts`

## Extraits et commandes

Les 2 extraits de code et commandes cités dans le texte du chapitre sont regroupés dans `extraits.md`.

## Exécuter le code

Ce dossier contient les fichiers **étudiés** dans le chapitre, à leur place dans l'arborescence. Plusieurs fichiers dépendent de fichiers présentés dans d'autres chapitres : pour lancer l'application, utilisez le projet complet à la racine du dépôt (voir son `README.md`).
