# Chapitre 12 — Les formulaires avec Signal Forms

## Objectifs

- les principes des Signal Forms et leur comparaison avec les formulaires réactifs ;
- le modèle, le schéma et l'arbre de champs ;
- les validateurs intégrés, la validation personnalisée et la validation croisée ;
- la validation conditionnelle avec `applyWhen` ;
- la soumission avec l'API `submission` et la directive `FormRoot` ;
- l'affichage accessible des erreurs ;
- les composants de saisie personnalisés.

## Fichiers du projet présentés dans ce chapitre

Chemins relatifs à la racine du projet `hanami-sushi/` :

- `frontend/src/app/features/auth/login.page.ts`
- `frontend/src/app/shared/components/field-errors.ts`
- `frontend/src/app/features/auth/register.page.ts`
- `frontend/src/app/features/checkout/checkout.model.ts`
- `frontend/src/app/features/checkout/checkout.page.ts`
- `frontend/src/app/features/checkout/checkout.page.html`
- `frontend/src/app/features/checkout/checkout.page.scss`

## Extraits et commandes

Les 7 extraits de code et commandes cités dans le texte du chapitre sont regroupés dans `extraits.md`.

## Exécuter le code

Ce dossier contient les fichiers **étudiés** dans le chapitre, à leur place dans l'arborescence. Plusieurs fichiers dépendent de fichiers présentés dans d'autres chapitres : pour lancer l'application, utilisez le projet complet à la racine du dépôt (voir son `README.md`).
