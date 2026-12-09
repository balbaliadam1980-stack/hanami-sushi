# Chapitre 9 — Charger et garder les données à jour avec httpResource

## Objectifs

- `HttpClient`, les observables et les ressources : quel outil pour quel usage ;
- `httpResource` : requêtes réactives, états, valeur par défaut, transformation ;
- la temporisation de la saisie avec `debounced()` ;
- la page de la carte : filtres, recherche, tri et états de chargement ;
- la fiche produit et la mise à jour des métadonnées ;
- le chargement différé avec `@defer` ;
- la mise à jour automatique des données : temps réel, retour sur l'onglet, rafraîchissement périodique.

## Fichiers du projet présentés dans ce chapitre

Chemins relatifs à la racine du projet `hanami-sushi/` :

- `frontend/src/app/core/services/catalog.service.ts`
- `frontend/src/app/features/home/home.page.ts`
- `frontend/src/app/features/home/home.page.scss`
- `frontend/src/app/features/catalog/catalog.page.ts`
- `frontend/src/app/features/catalog/catalog.page.html`
- `frontend/src/app/features/catalog/catalog.page.scss`
- `frontend/src/app/features/product/product-detail.page.ts`
- `frontend/src/app/core/services/catalog-events.ts`

## Extraits et commandes

L’extrait de code et commandes cités dans le texte du chapitre figure dans `extraits.md`.

## Exécuter le code

Ce dossier contient les fichiers **étudiés** dans le chapitre, à leur place dans l'arborescence. Plusieurs fichiers dépendent de fichiers présentés dans d'autres chapitres : pour lancer l'application, utilisez le projet complet à la racine du dépôt (voir son `README.md`).
