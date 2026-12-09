# Extraits — Chapitre 18 — Déployer en production

## Extrait 1

```bash
docker run --rm \
  -v ./deploy/certbot/conf:/etc/letsencrypt \
  -v ./deploy/certbot/www:/var/www/certbot \
  certbot/certbot certonly --webroot -w /var/www/certbot \
  -d hanami-sushi.fr -d www.hanami-sushi.fr --email contact@hanami-sushi.fr --agree-tos
```

## Extrait 2

```bash
docker compose -f docker-compose.yml -f docker-compose.local.yml up -d --build
```

## Extrait 3

```bash
# Mises à jour et pare-feu
sudo apt update && sudo apt upgrade -y
sudo ufw allow OpenSSH && sudo ufw allow 80 && sudo ufw allow 443 && sudo ufw enable

# Docker et le plugin Compose
curl -fsSL https://get.docker.com | sh
sudo usermod -aG docker $USER

# Récupération du projet et configuration
sudo mkdir -p /srv/hanami-sushi && sudo chown $USER /srv/hanami-sushi
git clone https://github.com/<compte>/hanami-sushi.git /srv/hanami-sushi
cd /srv/hanami-sushi && cp .env.example .env && nano .env

# Premier démarrage
docker compose up -d --build
docker compose ps
docker compose logs -f api
```

## Extrait 4

```bash
gunzip -c hanami-2026-11-03.sql.gz | docker compose exec -T db psql -U hanami -d hanami
```

## Extrait 5

```bash
ng update                                   # liste les mises à jour disponibles
ng update @angular/core@23 @angular/cli@23  # migre vers la version suivante
```
