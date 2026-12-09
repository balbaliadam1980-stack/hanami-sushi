# Hanami Sushi — boutique en ligne de sushis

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

## Licence

Code fourni à des fins pédagogiques avec le livre. © 2026 Dr. Adam Foued BALBALI.
