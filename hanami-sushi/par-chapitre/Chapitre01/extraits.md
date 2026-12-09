# Extraits — Chapitre 1 — Angular en 2026 : panorama et installation

## Extrait 1

```typescript
import { Component, signal } from '@angular/core';

@Component({
  selector: 'hs-hello',
  template: `
    <h1>Bonjour {{ name() }} !</h1>
    <button (click)="name.set('Inès')">Changer</button>
  `,
})
export class Hello {
  protected readonly name = signal('visiteur');
}
```

## Extrait 2

```typescript
const quantity = signal(2);
const unitPrice = signal(690);                       // en centimes
const total = computed(() => quantity() * unitPrice());

quantity.set(3);
console.log(total());                               // 2070
```

## Extrait 3

```typescript
readonly category = signal('makis');
readonly products = httpResource<Product[]>(
  () => `/api/products?category=${this.category()}`,
  { defaultValue: [] },
);
```

## Extrait 4

```html
@if (products.isLoading()) {
  <p>Chargement…</p>
} @else {
  @for (p of products.value(); track p.id) {
    <hs-product-card [product]="p" />
  } @empty {
    <p>Aucun produit.</p>
  }
}
```

## Extrait 5

```typescript
readonly credentials = signal({ email: '', password: '' });
readonly loginForm = form(this.credentials, (path) => {
  required(path.email);
  email(path.email);
  required(path.password);
});
```

## Extrait 6

```bash
# Installation de fnm puis de Node.js 24
curl -fsSL https://fnm.vercel.app/install | bash
fnm install 24
fnm use 24
node --version     # v24.x
npm --version
```

## Extrait 7

```bash
npm install -g @angular/cli@22
ng version
```

## Extrait 8

```bash
docker run -d --name hanami-db -p 5432:5432 \
  -e POSTGRES_USER=hanami -e POSTGRES_PASSWORD=hanami -e POSTGRES_DB=hanami \
  postgres:17-alpine
```

## Extrait 9

```bash
ng new essai-angular --style=scss --ssr=false
cd essai-angular
ng serve -o
```

## Extrait 10

```json
{
  "servers": {
    "angular-cli": { "command": "npx", "args": ["-y", "@angular/cli", "mcp"] }
  }
}
```
