/**
 * @file admin.guard.ts
 * @description Garde canMatch réservant le back-office aux administrateurs.
 * @author Adam Foued Balbali
 * @copyright 2026 Adam Foued Balbali — projet Hanami Sushi du livre « Angular 22 par la pratique »
 */

import { inject } from '@angular/core';
import { type CanMatchFn, Router } from '@angular/router';
import { AuthStore } from '../services/auth.store';

/** canMatch : le code du back-office n'est même pas téléchargé par un non-admin. */
export const adminGuard: CanMatchFn = () =>
  inject(AuthStore).isAdmin() ? true : inject(Router).createUrlTree(['/connexion']);
