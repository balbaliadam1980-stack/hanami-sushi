# Chapitre 16 — Rendu serveur, référencement, performance et accessibilité

## Objectifs

- rendu client, rendu serveur et pré-génération : principes et compromis ;
- la configuration du serveur SSR d'Angular ;
- le mode de rendu par route ;
- l'hydratation, le rejeu d'événements et l'hydratation incrémentale ;
- le référencement : titres, métadonnées, données structurées ;
- la mesure et l'optimisation des performances ;
- la vérification de l'accessibilité.

## Fichiers du projet présentés dans ce chapitre

Chemins relatifs à la racine du projet `hanami-sushi/` :

- `frontend/src/main.server.ts`
- `frontend/src/server.ts`
- `frontend/src/app/app.config.server.ts`
- `frontend/src/app/core/interceptors/server-api.interceptor.ts`
- `frontend/src/app/app.routes.server.ts`

## Extraits et commandes

Les 3 extraits de code et commandes cités dans le texte du chapitre sont regroupés dans `extraits.md`.

## Exécuter le code

Ce dossier contient les fichiers **étudiés** dans le chapitre, à leur place dans l'arborescence. Plusieurs fichiers dépendent de fichiers présentés dans d'autres chapitres : pour lancer l'application, utilisez le projet complet à la racine du dépôt (voir son `README.md`).
