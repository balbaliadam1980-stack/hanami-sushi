# Chapitre 8 — Composants, templates et signaux

## Objectifs

- l'anatomie d'un composant Angular 22 ;
- les entrées, sorties et modèles fondés sur les signaux ;
- la syntaxe de template : liaisons, contrôle de flux, `@let` ;
- les signaux en profondeur : `signal`, `computed`, `effect`, `linkedSignal`, `untracked` ;
- la détection de changements `OnPush` et le mode *zoneless* ;
- les pipes.

## Fichiers du projet présentés dans ce chapitre

Chemins relatifs à la racine du projet `hanami-sushi/` :

- `frontend/src/app/shared/pipes/euro.pipe.ts`
- `frontend/src/app/shared/components/quantity-stepper.ts`
- `frontend/src/app/shared/components/product-card.ts`
- `frontend/src/app/shared/components/product-card.scss`
- `frontend/src/app/shared/components/allergen-list.ts`
- `frontend/src/app/core/services/toast.service.ts`
- `frontend/src/app/shared/components/toast-container.ts`
- `frontend/src/app/features/layout/header.ts`
- `frontend/src/app/features/layout/header.scss`
- `frontend/src/app/features/layout/footer.ts`

## Extraits et commandes

Les 4 extraits de code et commandes cités dans le texte du chapitre sont regroupés dans `extraits.md`.

## Exécuter le code

Ce dossier contient les fichiers **étudiés** dans le chapitre, à leur place dans l'arborescence. Plusieurs fichiers dépendent de fichiers présentés dans d'autres chapitres : pour lancer l'application, utilisez le projet complet à la racine du dépôt (voir son `README.md`).
