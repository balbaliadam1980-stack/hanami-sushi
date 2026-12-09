# Extraits — Chapitre 6 — L'API REST avec Node.js et Express

## Extrait 1

```bash
cd backend
cp .env.example .env
npm install
npm run dev
```

## Extrait 2

```bash
curl http://localhost:3000/api/health
curl "http://localhost:3000/api/products?category=makis&sort=price_asc"
curl "http://localhost:3000/api/products?q=saumon"

# Connexion puis création d'une commande
TOKEN=$(curl -s -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"client@exemple.fr","password":"Client#2026"}' | jq -r .token)

curl -X POST http://localhost:3000/api/orders \
  -H "Authorization: Bearer $TOKEN" -H "Content-Type: application/json" \
  -d '{"items":[{"productId":"<uuid du plateau>","quantity":1}],
       "deliveryMode":"PICKUP","slotStart":"2026-11-03T19:30:00+01:00"}'
```
