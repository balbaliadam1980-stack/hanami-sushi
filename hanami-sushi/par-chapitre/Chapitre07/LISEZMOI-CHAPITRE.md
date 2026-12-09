# Chapitre 7 — Créer le projet Angular sous Visual Studio Code

## Objectifs

- la création du projet avec `ng new` et ses options ;
- la structure et les fichiers de configuration d'un projet Angular 22 ;
- le démarrage de l'application et la configuration globale ;
- les styles globaux fondés sur les jetons de design ;
- les modèles de données TypeScript ;
- la configuration complète de Visual Studio Code pour le projet ;
- les conventions de nommage et les commandes de génération.

## Fichiers du projet présentés dans ce chapitre

Chemins relatifs à la racine du projet `hanami-sushi/` :

- `frontend/package.json`
- `frontend/angular.json`
- `frontend/tsconfig.json`
- `frontend/tsconfig.app.json`
- `frontend/tsconfig.spec.json`
- `frontend/proxy.conf.json`
- `frontend/src/index.html`
- `frontend/src/main.ts`
- `frontend/src/app/app.config.ts`
- `frontend/src/app/app.ts`
- `frontend/src/styles/_tokens.scss`
- `frontend/src/styles.scss`
- `frontend/public/favicon.svg`
- `frontend/src/app/core/models/product.ts`
- `frontend/src/app/core/models/cart.ts`
- `frontend/src/app/core/models/order.ts`
- `frontend/src/app/core/models/user.ts`
- `.vscode/extensions.json`
- `.vscode/settings.json`
- `.editorconfig`
- `.prettierrc.json`
- `hanami-sushi.code-workspace`
- `.vscode/tasks.json`
- `docker-compose.dev.yml`
- `.vscode/launch.json`
- `.vscode/angular.code-snippets`
- `.vscode/mcp.json`
- `.gitignore`

## Extraits et commandes

Les 3 extraits de code et commandes cités dans le texte du chapitre sont regroupés dans `extraits.md`.

## Exécuter le code

Ce dossier contient les fichiers **étudiés** dans le chapitre, à leur place dans l'arborescence. Plusieurs fichiers dépendent de fichiers présentés dans d'autres chapitres : pour lancer l'application, utilisez le projet complet à la racine du dépôt (voir son `README.md`).
