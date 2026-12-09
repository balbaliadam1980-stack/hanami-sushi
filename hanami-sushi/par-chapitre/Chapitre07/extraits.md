# Extraits — Chapitre 7 — Créer le projet Angular sous Visual Studio Code

## Extrait 1

```bash
ng new frontend --prefix=hs --style=scss --ssr --routing \
       --skip-git --ai-config=none
```

## Extrait 2

```bash
ng g component shared/components/product-card --inline-template
ng g component features/catalog/catalog --type=page
ng g service core/services/catalog          # génère une classe @Service()
ng g guard core/guards/auth --functional
ng g interceptor core/interceptors/auth
ng g pipe shared/pipes/euro
```

## Extrait 3

```bash
cd frontend
npm install
npm start
```
