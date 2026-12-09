/**
 * @file error.interceptor.ts
 * @description Intercepteur HTTP de traitement transversal des erreurs.
 * @author Adam Foued Balbali
 * @copyright 2026 Adam Foued Balbali — projet Hanami Sushi du livre « Angular 22 par la pratique »
 */

import { HttpErrorResponse, type HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { catchError, throwError } from 'rxjs';
import { AuthStore } from '../services/auth.store';
import { ToastService } from '../services/toast.service';

/** Traitement transversal des erreurs HTTP. */
export const errorInterceptor: HttpInterceptorFn = (req, next) => {
  const toast = inject(ToastService);
  const auth = inject(AuthStore);

  return next(req).pipe(
    catchError((err: HttpErrorResponse) => {
      if (err.status === 401 && auth.isLoggedIn()) {
        toast.error('Votre session a expiré, veuillez vous reconnecter.');
        auth.logout();
      } else if (err.status === 0) {
        toast.error('Serveur injoignable. Vérifiez votre connexion.');
      } else if (err.status >= 500) {
        toast.error('Une erreur technique est survenue.');
      }
      return throwError(() => err);
    }),
  );
};
