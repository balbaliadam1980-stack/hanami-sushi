# Extraits — Annexe A — Arborescence et code source du projet

## Extrait 1

```text
hanami-sushi/
├── .github/
│   └── workflows/
│       └── ci-cd.yml
├── .vscode/
│   ├── angular.code-snippets
│   ├── extensions.json
│   ├── launch.json
│   ├── mcp.json
│   ├── settings.json
│   └── tasks.json
├── backend/
│   ├── src/
│   │   ├── config/
│   │   │   └── env.ts
│   │   ├── db/
│   │   │   └── pool.ts
│   │   ├── middlewares/
│   │   │   ├── auth.ts
│   │   │   ├── error.ts
│   │   │   └── validate.ts
│   │   ├── routes/
│   │   │   ├── admin.routes.ts
│   │   │   ├── auth.routes.ts
│   │   │   ├── catalog.routes.ts
│   │   │   ├── orders.routes.ts
│   │   │   └── payments.routes.ts
│   │   ├── schemas/
│   │   │   ├── auth.schema.ts
│   │   │   ├── order.schema.ts
│   │   │   └── product.schema.ts
│   │   ├── services/
│   │   │   ├── auth.service.ts
│   │   │   ├── catalog-events.service.ts
│   │   │   ├── catalog.service.ts
│   │   │   ├── order.service.ts
│   │   │   └── payment.service.ts
│   │   ├── utils/
│   │   │   └── http-error.ts
│   │   ├── app.ts
│   │   └── server.ts
│   ├── test/
│   │   └── catalog.test.ts
│   ├── .dockerignore
│   ├── .env.example
│   ├── Dockerfile
│   ├── api.http
│   ├── package.json
│   ├── tsconfig.json
│   └── vitest.config.ts
├── database/
│   ├── 01_schema.sql
│   ├── 02_seed.sql
│   └── 03_catalog_events.sql
├── deploy/
│   ├── nginx/
│   │   ├── default.conf
│   │   └── local.conf
│   └── backup.sh
├── design/
│   ├── tokens-to-css.mjs
│   └── tokens.json
├── frontend/
│   ├── e2e/
│   │   └── parcours-achat.spec.ts
│   ├── public/
│   │   ├── images/
│   │   │   ├── products/   (25 images WebP des produits)
│   │   │   ├── hero-plateau.webp
│   │   │   └── placeholder.webp
│   │   └── favicon.svg
│   ├── src/
│   │   ├── app/
│   │   │   ├── core/
│   │   │   │   ├── guards/
│   │   │   │   │   ├── admin.guard.ts
│   │   │   │   │   └── auth.guard.ts
│   │   │   │   ├── interceptors/
│   │   │   │   │   ├── auth.interceptor.ts
│   │   │   │   │   ├── error.interceptor.ts
│   │   │   │   │   └── server-api.interceptor.ts
│   │   │   │   ├── models/
│   │   │   │   │   ├── cart.ts
│   │   │   │   │   ├── order.ts
│   │   │   │   │   ├── product.ts
│   │   │   │   │   └── user.ts
│   │   │   │   └── services/
│   │   │   │       ├── auth.store.ts
│   │   │   │       ├── browser-storage.ts
│   │   │   │       ├── cart-sync.ts
│   │   │   │       ├── cart.store.spec.ts
│   │   │   │       ├── cart.store.ts
│   │   │   │       ├── catalog-events.ts
│   │   │   │       ├── catalog.service.ts
│   │   │   │       ├── order.service.ts
│   │   │   │       └── toast.service.ts
│   │   │   ├── features/
│   │   │   │   ├── account/
│   │   │   │   │   └── orders.page.ts
│   │   │   │   ├── admin/
│   │   │   │   │   ├── admin-layout.ts
│   │   │   │   │   ├── admin-orders.page.ts
│   │   │   │   │   ├── admin-products.page.ts
│   │   │   │   │   ├── admin.routes.ts
│   │   │   │   │   ├── admin.service.ts
│   │   │   │   │   ├── csv-export.service.ts
│   │   │   │   │   ├── dashboard.page.ts
│   │   │   │   │   ├── product-form.page.html
│   │   │   │   │   └── product-form.page.ts
│   │   │   │   ├── auth/
│   │   │   │   │   ├── login.page.ts
│   │   │   │   │   └── register.page.ts
│   │   │   │   ├── cart/
│   │   │   │   │   ├── cart.page.scss
│   │   │   │   │   └── cart.page.ts
│   │   │   │   ├── catalog/
│   │   │   │   │   ├── catalog.page.html
│   │   │   │   │   ├── catalog.page.scss
│   │   │   │   │   └── catalog.page.ts
│   │   │   │   ├── checkout/
│   │   │   │   │   ├── checkout.model.spec.ts
│   │   │   │   │   ├── checkout.model.ts
│   │   │   │   │   ├── checkout.page.html
│   │   │   │   │   ├── checkout.page.scss
│   │   │   │   │   ├── checkout.page.ts
│   │   │   │   │   └── confirmation.page.ts
│   │   │   │   ├── home/
│   │   │   │   │   ├── home.page.scss
│   │   │   │   │   ├── home.page.ts
│   │   │   │   │   ├── legal.page.ts
│   │   │   │   │   └── not-found.page.ts
│   │   │   │   ├── layout/
│   │   │   │   │   ├── footer.ts
│   │   │   │   │   ├── header.scss
│   │   │   │   │   └── header.ts
│   │   │   │   └── product/
│   │   │   │       └── product-detail.page.ts
│   │   │   ├── shared/
│   │   │   │   ├── components/
│   │   │   │   │   ├── allergen-list.ts
│   │   │   │   │   ├── field-errors.ts
│   │   │   │   │   ├── product-card.scss
│   │   │   │   │   ├── product-card.ts
│   │   │   │   │   ├── quantity-stepper.ts
│   │   │   │   │   └── toast-container.ts
│   │   │   │   └── pipes/
│   │   │   │       ├── euro.pipe.spec.ts
│   │   │   │       └── euro.pipe.ts
│   │   │   ├── app.config.server.ts
│   │   │   ├── app.config.ts
│   │   │   ├── app.routes.server.ts
│   │   │   ├── app.routes.ts
│   │   │   └── app.ts
│   │   ├── styles/
│   │   │   └── _tokens.scss
│   │   ├── index.html
│   │   ├── main.server.ts
│   │   ├── main.ts
│   │   ├── server.ts
│   │   └── styles.scss
│   ├── .dockerignore
│   ├── Dockerfile
│   ├── angular.json
│   ├── package.json
│   ├── playwright.config.ts
│   ├── proxy.conf.json
│   ├── tsconfig.app.json
│   ├── tsconfig.json
│   └── tsconfig.spec.json
├── .editorconfig
├── .env.example
├── .gitignore
├── .prettierrc.json
├── README.md
├── docker-compose.dev.yml
├── docker-compose.local.yml
├── docker-compose.yml
└── hanami-sushi.code-workspace
```
