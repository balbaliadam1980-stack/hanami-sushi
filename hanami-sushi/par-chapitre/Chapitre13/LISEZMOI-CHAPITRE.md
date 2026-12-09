# Chapitre 13 — Authentification et sécurité

## Objectifs

- le store d'authentification et la gestion de la session ;
- les intercepteurs HTTP fonctionnels ;
- le stockage du jeton : `localStorage` ou cookie `HttpOnly` ;
- les protections intégrées d'Angular contre le XSS ;
- la politique de sécurité du contenu (CSP) ;
- une revue des risques de l'OWASP Top 10 appliquée à Hanami Sushi.

## Fichiers du projet présentés dans ce chapitre

Chemins relatifs à la racine du projet `hanami-sushi/` :

- `frontend/src/app/core/services/auth.store.ts`
- `frontend/src/app/core/interceptors/auth.interceptor.ts`
- `frontend/src/app/core/interceptors/error.interceptor.ts`

## Extraits et commandes

L’extrait de code et commandes cités dans le texte du chapitre figure dans `extraits.md`.

## Exécuter le code

Ce dossier contient les fichiers **étudiés** dans le chapitre, à leur place dans l'arborescence. Plusieurs fichiers dépendent de fichiers présentés dans d'autres chapitres : pour lancer l'application, utilisez le projet complet à la racine du dépôt (voir son `README.md`).
