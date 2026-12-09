# Extraits — Annexe C — Migrer une application d'Angular 16 vers Angular 22

## Extrait 1

```bash
ng update @angular/core@17 @angular/cli@17
# tests, commit
ng update @angular/core@18 @angular/cli@18
# … jusqu'à la version 22
```

## Extrait 2

```typescript
// Angular 16
@Component({
  selector: 'app-product-card',
  templateUrl: './product-card.component.html',
})
export class ProductCardComponent implements OnChanges {
  @Input() product!: Product;
  @Output() added = new EventEmitter<Product>();
  label = '';
  constructor(private cart: CartService) {}
  ngOnChanges() { this.label = `Ajouter ${this.product.name}`; }
}
```

## Extrait 3

```typescript
// Angular 22
@Component({ selector: 'hs-product-card', templateUrl: './product-card.html' })
export class ProductCard {
  private readonly cart = inject(CartStore);
  readonly product = input.required<Product>();
  readonly added = output<Product>();
  protected readonly label = computed(() => `Ajouter ${this.product().name}`);
}
```

## Extrait 4

```html
<!-- Angular 16 -->
<div *ngIf="products$ | async as products; else loading">
  <app-product-card *ngFor="let p of products; trackBy: trackById" [product]="p">
  </app-product-card>
</div>
<ng-template #loading>Chargement…</ng-template>
```

## Extrait 5

```html
<!-- Angular 22 -->
@if (products.hasValue()) {
  @for (p of products.value(); track p.id) {
    <hs-product-card [product]="p" />
  }
} @else {
  Chargement…
}
```

## Extrait 6

```typescript
// Angular 16
products$ = combineLatest([this.category$, this.search$.pipe(debounceTime(300))]).pipe(
  switchMap(([category, q]) => this.http.get<Product[]>('/api/products', { params: { category, q } })),
);
```

## Extrait 7

```typescript
// Angular 22
private readonly q = debounced(this.search, 300);
readonly products = httpResource<Product[]>(
  () => ({ url: '/api/products', params: { category: this.category(), q: this.q.value() ?? '' } }),
  { defaultValue: [] },
);
```

## Extrait 8

```typescript
// Angular 16 — formulaires réactifs
form = this.fb.nonNullable.group({
  email: ['', [Validators.required, Validators.email]],
  password: ['', Validators.required],
});
// template : <form [formGroup]="form" (ngSubmit)="save()"> <input formControlName="email">
```

## Extrait 9

```typescript
// Angular 22 — Signal Forms
readonly model = signal({ email: '', password: '' });
readonly loginForm = form(this.model, (p) => {
  required(p.email); email(p.email); required(p.password);
}, { submission: { action: () => this.save() } });
// template : <form [formRoot]="loginForm"> <input [formField]="loginForm.email">
```

## Extrait 10

```typescript
// Angular 16
@Injectable({ providedIn: 'root' })
export class CatalogService { constructor(private http: HttpClient) {} }

@NgModule({ imports: [BrowserModule, HttpClientModule, AppRoutingModule], bootstrap: [AppComponent] })
export class AppModule {}
```

## Extrait 11

```typescript
// Angular 22
@Service()
export class CatalogService { private readonly http = inject(HttpClient); }

bootstrapApplication(App, {
  providers: [provideRouter(routes), provideHttpClient(withInterceptors([authInterceptor]))],
});
```

## Extrait 12

```typescript
// Angular 16 : classes implémentant CanActivate et HttpInterceptor
// Angular 22 : simples fonctions
export const authGuard: CanActivateFn = () =>
  inject(AuthStore).isLoggedIn() || inject(Router).createUrlTree(['/connexion']);
```
