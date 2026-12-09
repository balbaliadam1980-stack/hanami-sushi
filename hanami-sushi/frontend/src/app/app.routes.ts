/**
 * @file app.routes.ts
 * @description Table de routage de la boutique (chargement différé des pages, gardes).
 * @author Adam Foued Balbali
 * @copyright 2026 Adam Foued Balbali — projet Hanami Sushi du livre « Angular 22 par la pratique »
 */

import type { Routes } from '@angular/router';
import { adminGuard } from './core/guards/admin.guard';
import { authGuard } from './core/guards/auth.guard';
import { HomePage } from './features/home/home.page';

export const routes: Routes = [
  { path: '', component: HomePage, title: 'Hanami Sushi — Sushis frais livrés chez vous' },
  {
    path: 'carte',
    title: 'Notre carte — Hanami Sushi',
    loadComponent: () => import('./features/catalog/catalog.page').then((m) => m.CatalogPage),
  },
  {
    path: 'produit/:slug',
    loadComponent: () =>
      import('./features/product/product-detail.page').then((m) => m.ProductDetailPage),
  },
  {
    path: 'panier',
    title: 'Mon panier — Hanami Sushi',
    loadComponent: () => import('./features/cart/cart.page').then((m) => m.CartPage),
  },
  {
    path: 'commande',
    canActivate: [authGuard],
    children: [
      {
        path: '',
        title: 'Finaliser ma commande',
        loadComponent: () =>
          import('./features/checkout/checkout.page').then((m) => m.CheckoutPage),
      },
      {
        path: 'confirmation/:id',
        title: 'Commande confirmée',
        loadComponent: () =>
          import('./features/checkout/confirmation.page').then((m) => m.ConfirmationPage),
      },
    ],
  },
  {
    path: 'connexion',
    title: 'Connexion',
    loadComponent: () => import('./features/auth/login.page').then((m) => m.LoginPage),
  },
  {
    path: 'inscription',
    title: 'Créer un compte',
    loadComponent: () => import('./features/auth/register.page').then((m) => m.RegisterPage),
  },
  {
    path: 'compte/commandes',
    title: 'Mes commandes',
    canActivate: [authGuard],
    loadComponent: () => import('./features/account/orders.page').then((m) => m.OrdersPage),
  },
  {
    path: 'admin',
    canMatch: [adminGuard],
    loadChildren: () => import('./features/admin/admin.routes').then((m) => m.ADMIN_ROUTES),
  },
  {
    path: 'mentions-legales',
    title: 'Mentions légales',
    loadComponent: () => import('./features/home/legal.page').then((m) => m.LegalPage),
  },
  {
    path: '**',
    title: 'Page introuvable',
    loadComponent: () => import('./features/home/not-found.page').then((m) => m.NotFoundPage),
  },
];
