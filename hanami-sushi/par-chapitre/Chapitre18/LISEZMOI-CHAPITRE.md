# Chapitre 18 — Déployer en production

## Objectifs

- la conteneurisation de l'API et de l'application Angular avec des images multi-étapes ;
- l'orchestration des quatre services avec Docker Compose ;
- la configuration de Nginx et du certificat Let's Encrypt ;
- la préparation du serveur ;
- le pipeline CI/CD avec GitHub Actions ;
- les sauvegardes, la supervision et la mise à jour d'Angular.

## Fichiers du projet présentés dans ce chapitre

Chemins relatifs à la racine du projet `hanami-sushi/` :

- `backend/Dockerfile`
- `backend/.dockerignore`
- `frontend/Dockerfile`
- `docker-compose.yml`
- `.env.example`
- `deploy/nginx/default.conf`
- `docker-compose.local.yml`
- `deploy/nginx/local.conf`
- `.github/workflows/ci-cd.yml`
- `deploy/backup.sh`
- `frontend/.dockerignore`

## Extraits et commandes

Les 5 extraits de code et commandes cités dans le texte du chapitre sont regroupés dans `extraits.md`.

## Exécuter le code

Ce dossier contient les fichiers **étudiés** dans le chapitre, à leur place dans l'arborescence. Plusieurs fichiers dépendent de fichiers présentés dans d'autres chapitres : pour lancer l'application, utilisez le projet complet à la racine du dépôt (voir son `README.md`).
