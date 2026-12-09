/**
 * @file app.config.ts
 * @description Configuration de l'application : routeur, HttpClient, intercepteurs, hydratation, locale fr-FR.
 * @author Adam Foued Balbali
 * @copyright 2026 Adam Foued Balbali — projet Hanami Sushi du livre « Angular 22 par la pratique »
 */

import { provideHttpClient, withInterceptors } from '@angular/common/http';
import {
  type ApplicationConfig,
  LOCALE_ID,
  provideBrowserGlobalErrorListeners,
} from '@angular/core';
import { registerLocaleData } from '@angular/common';
import localeFr from '@angular/common/locales/fr';
import { provideClientHydration, withEventReplay } from '@angular/platform-browser';
import {
  provideRouter,
  withComponentInputBinding,
  withInMemoryScrolling,
  withViewTransitions,
} from '@angular/router';
import { provideSignalFormsConfig } from '@angular/forms/signals';
import { NG_STATUS_CLASSES } from '@angular/forms/signals/compat';
import { routes } from './app.routes';
import { authInterceptor } from './core/interceptors/auth.interceptor';
import { errorInterceptor } from './core/interceptors/error.interceptor';
import { serverApiInterceptor } from './core/interceptors/server-api.interceptor';

registerLocaleData(localeFr);

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    // Angular 22 : application « zoneless » par défaut, OnPush par défaut,
    // HttpClient basé sur fetch() par défaut.
    provideRouter(
      routes,
      withComponentInputBinding(),                       // paramètres d'URL -> input()
      withViewTransitions(),                             // animations natives entre pages
      withInMemoryScrolling({ scrollPositionRestoration: 'top' }),
    ),
    provideHttpClient(withInterceptors([serverApiInterceptor, authInterceptor, errorInterceptor])),
    provideClientHydration(withEventReplay()),           // hydratation incrémentale incluse
    provideSignalFormsConfig({ classes: NG_STATUS_CLASSES }),
    { provide: LOCALE_ID, useValue: 'fr-FR' },
  ],
};
