# Chapitre 10 — La navigation avec le routeur

## Objectifs

- la configuration des routes et le chargement paresseux ;
- les paramètres de route et de requête liés aux entrées des composants ;
- les titres de page ;
- les routes imbriquées et les routes enfants chargées à la demande ;
- les gardes fonctionnelles `canActivate` et `canMatch` ;
- les transitions de vues, la restauration du défilement et la page 404.

## Fichiers du projet présentés dans ce chapitre

Chemins relatifs à la racine du projet `hanami-sushi/` :

- `frontend/src/app/app.routes.ts`
- `frontend/src/app/features/home/not-found.page.ts`
- `frontend/src/app/features/home/legal.page.ts`
- `frontend/src/app/core/guards/auth.guard.ts`
- `frontend/src/app/core/guards/admin.guard.ts`

## Extraits et commandes

Les 5 extraits de code et commandes cités dans le texte du chapitre sont regroupés dans `extraits.md`.

## Exécuter le code

Ce dossier contient les fichiers **étudiés** dans le chapitre, à leur place dans l'arborescence. Plusieurs fichiers dépendent de fichiers présentés dans d'autres chapitres : pour lancer l'application, utilisez le projet complet à la racine du dépôt (voir son `README.md`).
