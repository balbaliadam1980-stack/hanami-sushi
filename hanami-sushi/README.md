# Hanami Sushi — code source du livre « Angular 22 par la pratique »

Code source officiel du livre **« Angular 22 par la pratique — Concevoir, développer et déployer une boutique en ligne »** du **Dr. Adam Foued BALBALI** (première édition, décembre 2026).

## Le livre

Disponible sur Amazon en version brochée et Kindle : [Angular 22 par la pratique](https://www.amazon.fr/dp/ASIN_A_REMPLACER) <!-- remplacer ASIN_A_REMPLACER par l'ASIN attribué par KDP -->

## Télécharger le code

- **Sans Git :** bouton vert **Code › Download ZIP** en haut de cette page, puis décompressez l'archive dans un dossier court, sans espace ni accent (`C:\dev` sous Windows, `~/dev` sous Linux).
- **Avec Git :** `git clone https://github.com/balbaliadam1980-stack/hanami-sushi.git`

| Dossier | Contenu |
|---|---|
| racine | Le projet complet, prêt à lancer : ouvrez `hanami-sushi.code-workspace` dans Visual Studio Code. |
| [`par-chapitre/`](par-chapitre/) | Les fichiers étudiés dans chaque chapitre, pour suivre la lecture ou reconstruire le projet pas à pas. |
| [`docs/`](docs/) | Le tutoriel pas à pas sous Visual Studio Code, pour Windows et Linux (PDF). |
| [`ERRATA.md`](ERRATA.md) | Les éventuelles corrections du livre, page par page. |

Le code de ce dépôt intègre les corrections nécessaires pour Angular 22.3 (le livre a été rédigé avec Angular 22.1), le script `scripts/verifier-poste.mjs`, les fichiers `.gitattributes` et `.node-version`, des tâches VS Code compatibles avec PowerShell et, dans `.github/workflows/ci-cd.yml`, un déploiement qui ne s'exécute que si la variable `DEPLOY` vaut `true` (chapitre 18).

---

## Le projet Hanami Sushi

Projet fil rouge du livre **« Angular 22 par la pratique — Concevoir, développer et déployer une boutique en ligne »** du **Dr. Adam Foued BALBALI**.

| Couche        | Technologie                                                        |
|---------------|--------------------------------------------------------------------|
| Maquettage    | Figma (variables, composants, prototype, Dev Mode)                 |
| Front-end     | Angular 22 (standalone, signaux, Signal Forms, httpResource, SSR)  |
| API           | Node.js 24, Express 5, TypeScript, Zod, JWT, Stripe                |
| Base de données | PostgreSQL 17 (recherche plein texte, JSONB, triggers, vues)     |
| Temps réel    | PostgreSQL LISTEN/NOTIFY + Server-Sent Events : carte et panier à jour sans rechargement |
| Tests         | Vitest (unitaires), Supertest (API), Playwright (bout en bout)     |
| Déploiement   | Docker, Docker Compose, Nginx, Let's Encrypt, GitHub Actions       |

## Arborescence

```
hanami-sushi/
├── database/          schéma SQL et données initiales
├── backend/           API REST Node.js/Express
├── frontend/          application Angular 22 (SSR)
├── design/            jetons de design exportés de Figma
├── deploy/            configuration Nginx, script de sauvegarde
├── scripts/           vérification du poste (Windows, Linux, macOS)
├── par-chapitre/      fichiers étudiés, chapitre par chapitre
├── docs/              tutoriel PDF sous VS Code (Windows et Linux)
├── .github/workflows/ intégration et déploiement continus
└── docker-compose.yml
```

## Démarrage rapide (développement)

Prérequis : **Node.js 24**, Docker (ou PostgreSQL 17), Angular CLI 22.

Commencez par vérifier votre poste : le script contrôle les outils, les fichiers `.env`,
les ports et signale un PostgreSQL local qui occuperait le port 5432.

```bash
node scripts/verifier-poste.mjs          # poste et projet
node scripts/verifier-poste.mjs --api    # une fois l'API et le site démarrés
```

```bash
# 1. Base de données (avec Docker : les 3 scripts SQL sont exécutés automatiquement)
cp .env.example .env
docker compose -f docker-compose.yml -f docker-compose.dev.yml up -d db
#    … ou avec un PostgreSQL installé localement :
#    createdb hanami && psql -d hanami -f database/01_schema.sql -f database/02_seed.sql -f database/03_catalog_events.sql

# 2. API
cd backend
cp .env.example .env          # puis ajustez DATABASE_URL et JWT_SECRET
npm install
npm run dev                   # http://localhost:3000/api/health

# 3. Front-end (dans un autre terminal)
cd frontend
npm install
npm start                     # http://localhost:4200 (proxy /api -> :3000)
```

Comptes de démonstration :

* administrateur : `admin@hanami-sushi.fr` / `Admin#2026`
* client : `client@exemple.fr` / `Client#2026`

Sans clé Stripe, le paiement est **simulé** : la commande passe directement au statut « Payée ».

## Sous Visual Studio Code

1. Ouvrez `hanami-sushi.code-workspace` (*Fichier › Ouvrir l'espace de travail à partir d'un fichier*).
2. Acceptez l'installation des extensions recommandées (`.vscode/extensions.json`).
3. **Ctrl+Maj+B** : démarre PostgreSQL (Docker), l'API puis Angular.
4. **F5** › « Hanami Sushi : pile complète » : débogue l'API et Angular simultanément.
5. `backend/api.http` : testez l'API avec l'extension REST Client.

## Tout lancer avec Docker

```bash
cp .env.example .env          # renseignez DOMAIN, DB_PASSWORD, JWT_SECRET
docker compose up -d --build
```

## Tests

```bash
cd backend  && npm test       # API (base hanami_test sur le port 5433)
cd frontend && ng test        # Vitest
cd frontend && npm run e2e    # Playwright
```

## Errata

Les éventuelles corrections du livre, avec leur numéro de page, sont listées dans [`ERRATA.md`](ERRATA.md).
Une erreur, une question ? Voir [`CONTRIBUTING.md`](CONTRIBUTING.md) ou [ouvrir un ticket](https://github.com/balbaliadam1980-stack/hanami-sushi/issues/new/choose).

## Licence

Code fourni à des fins pédagogiques avec le livre (voir [`LICENSE.md`](LICENSE.md)). © 2026 Dr. Adam Foued BALBALI.
Angular est une marque de Google LLC. Hanami Sushi est une enseigne fictive créée pour les besoins de l'ouvrage.
