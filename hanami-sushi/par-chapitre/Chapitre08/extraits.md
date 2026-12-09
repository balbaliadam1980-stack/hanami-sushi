# Extraits — Chapitre 8 — Composants, templates et signaux

## Extrait 1

```html
<hs-quantity-stepper [(value)]="quantity" />
```

## Extrait 2

```html
<hs-quantity-stepper [value]="line.quantity"
                     (valueChange)="cart.setQuantity(line.productId, $event)" />
```

## Extrait 3

```typescript
quantity.set(3);                 // nouvelle valeur
quantity.update((q) => q + 1);   // à partir de la valeur courante
```

## Extrait 4

```typescript
effect(() => {
  const count = this.cart.count();                  // dépendance
  const user = untracked(() => this.auth.user());   // simple lecture
  console.log(`${user?.firstName} a ${count} article(s)`);
});
```
