/**
 * @file admin.routes.ts
 * @description Routes du back-office.
 * @author Adam Foued Balbali
 * @copyright 2026 Adam Foued Balbali — projet Hanami Sushi du livre « Angular 22 par la pratique »
 */

import type { Routes } from '@angular/router';
import { AdminLayout } from './admin-layout';

export const ADMIN_ROUTES: Routes = [
  {
    path: '',
    component: AdminLayout,
    children: [
      { path: '', title: 'Tableau de bord', loadComponent: () => import('./dashboard.page').then((m) => m.DashboardPage) },
      { path: 'commandes', title: 'Commandes', loadComponent: () => import('./admin-orders.page').then((m) => m.AdminOrdersPage) },
      { path: 'produits', title: 'Produits', loadComponent: () => import('./admin-products.page').then((m) => m.AdminProductsPage) },
      { path: 'produits/nouveau', title: 'Nouveau produit', loadComponent: () => import('./product-form.page').then((m) => m.ProductFormPage) },
      { path: 'produits/:slug', title: 'Modifier un produit', loadComponent: () => import('./product-form.page').then((m) => m.ProductFormPage) },
    ],
  },
];
