/**
 * @file login.page.ts
 * @description Page de connexion.
 * @author Adam Foued Balbali
 * @copyright 2026 Adam Foued Balbali — projet Hanami Sushi du livre « Angular 22 par la pratique »
 */

import { HttpErrorResponse } from '@angular/common/http';
import { Component, inject, input, signal } from '@angular/core';
import { email, FormField, FormRoot, form, required } from '@angular/forms/signals';
import { Router, RouterLink } from '@angular/router';
import type { Credentials } from '../../core/models/user';
import { AuthStore } from '../../core/services/auth.store';
import { ToastService } from '../../core/services/toast.service';
import { FieldErrors } from '../../shared/components/field-errors';

@Component({
  selector: 'hs-login-page',
  imports: [FormField, FormRoot, FieldErrors, RouterLink],
  template: `
    <section class="container narrow">
      <form [formRoot]="loginForm" class="card-panel auth-card" novalidate>
        <h1>Connexion</h1>
        @if (serverError()) { <p class="alert alert-error" role="alert">{{ serverError() }}</p> }

        <div class="field">
          <label for="email">Adresse e-mail</label>
          <input id="email" type="email" class="input" autocomplete="email" [formField]="loginForm.email" />
          <hs-field-errors [state]="loginForm.email()" />
        </div>
        <div class="field">
          <label for="password">Mot de passe</label>
          <input id="password" type="password" class="input" autocomplete="current-password"
                 [formField]="loginForm.password" />
          <hs-field-errors [state]="loginForm.password()" />
        </div>

        <button class="btn btn-primary btn-block" [disabled]="loginForm().submitting()">
          {{ loginForm().submitting() ? 'Connexion…' : 'Se connecter' }}
        </button>
        <p class="switch">Pas encore client ? <a routerLink="/inscription">Créer un compte</a></p>
      </form>
    </section>
  `,
})
export class LoginPage {
  private readonly auth = inject(AuthStore);
  private readonly router = inject(Router);
  private readonly toast = inject(ToastService);

  /** ?retour=/commande : page à rouvrir après connexion */
  readonly retour = input<string>();
  protected readonly serverError = signal<string | null>(null);

  private readonly credentials = signal<Credentials>({ email: '', password: '' });

  protected readonly loginForm = form(
    this.credentials,
    (path) => {
      required(path.email, { message: 'Saisissez votre e-mail.' });
      email(path.email, { message: 'Adresse e-mail invalide.' });
      required(path.password, { message: 'Saisissez votre mot de passe.' });
    },
    {
      submission: {
        action: async () => {
          this.serverError.set(null);
          try {
            await this.auth.login(this.credentials());
            this.toast.success(`Bonjour ${this.auth.user()?.firstName} !`);
            await this.router.navigateByUrl(this.retour() ?? '/carte');
          } catch (e) {
            this.serverError.set(
              e instanceof HttpErrorResponse && e.status === 401
                ? 'E-mail ou mot de passe incorrect.'
                : 'Connexion impossible pour le moment.',
            );
          }
        },
      },
    },
  );
}
