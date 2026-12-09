# Extraits — Chapitre 4 — Architecture et modélisation

## Extrait 1

```json
{ "status": 409, "title": "Stock insuffisant pour « Plateau Sakura »" }
```

## Extrait 2

```text
src/app/
├── core/              services et éléments transverses, instanciés une fois
│   ├── models/        interfaces TypeScript (Product, Order, User…)
│   ├── services/      CartStore, AuthStore, CatalogService, OrderService…
│   ├── interceptors/  intercepteurs HTTP (jeton, erreurs)
│   └── guards/        gardes de route (authentification, administration)
├── shared/            composants, pipes réutilisables et sans état métier
│   ├── components/    ProductCard, QuantityStepper, FieldErrors…
│   └── pipes/         EuroPipe
└── features/          une page = un composant, chargé à la demande
    ├── home/  catalog/  product/  cart/  checkout/
    ├── auth/  account/  layout/
    └── admin/         back-office complet, avec ses propres routes
```
