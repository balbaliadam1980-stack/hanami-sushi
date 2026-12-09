# Extraits — Chapitre 12 — Les formulaires avec Signal Forms

## Extrait 1

```typescript
private readonly credentials = signal<Credentials>({ email: '', password: '' });
```

## Extrait 2

```typescript
(path) => {
  required(path.email);
  email(path.email);
  required(path.password);
}
```

## Extrait 3

```html
<input id="email" type="email" class="input" [formField]="loginForm.email" />
```

## Extrait 4

```typescript
{ submission: { action: async () => { /* envoi au serveur */ } } }
```

## Extrait 5

```html
<form [formRoot]="loginForm" novalidate> ... <button>Se connecter</button> </form>
```

## Extrait 6

```typescript
validate(path.confirm, ({ value, valueOf }) =>
  value() === valueOf(path.password)
    ? null
    : { kind: 'mismatch', message: 'Les mots de passe ne correspondent pas.' },
);
```

## Extrait 7

```html
<hs-quantity-stepper [formField]="orderLineForm.quantity" [max]="10" />
```
