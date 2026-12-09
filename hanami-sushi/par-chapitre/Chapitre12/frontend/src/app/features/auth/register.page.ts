/**
 * @file register.page.ts
 * @description Page de création de compte.
 * @author Adam Foued Balbali
 * @copyright 2026 Adam Foued Balbali — projet Hanami Sushi du livre « Angular 22 par la pratique »
 */

import { HttpErrorResponse } from '@angular/common/http';
import { Component, inject, signal } from '@angular/core';
import {
  email, FormField, FormRoot, form, minLength, pattern, required, validate,
} from '@angular/forms/signals';
import { Router, RouterLink } from '@angular/router';
import { AuthStore } from '../../core/services/auth.store';
import { FieldErrors } from '../../shared/components/field-errors';

interface RegisterModel {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  password: string;
  confirm: string;
}

@Component({
  selector: 'hs-register-page',
  imports: [FormField, FormRoot, FieldErrors, RouterLink],
  template: `
    <section class="container narrow">
      <form [formRoot]="registerForm" class="card-panel auth-card" novalidate>
        <h1>Créer un compte</h1>
        @if (serverError()) { <p class="alert alert-error" role="alert">{{ serverError() }}</p> }

        <div class="row">
          <div class="field">
            <label for="firstName">Prénom</label>
            <input id="firstName" class="input" autocomplete="given-name" [formField]="registerForm.firstName" />
            <hs-field-errors [state]="registerForm.firstName()" />
          </div>
          <div class="field">
            <label for="lastName">Nom</label>
            <input id="lastName" class="input" autocomplete="family-name" [formField]="registerForm.lastName" />
            <hs-field-errors [state]="registerForm.lastName()" />
          </div>
        </div>
        <div class="field">
          <label for="email">E-mail</label>
          <input id="email" type="email" class="input" autocomplete="email" [formField]="registerForm.email" />
          <hs-field-errors [state]="registerForm.email()" />
        </div>
        <div class="field">
          <label for="phone">Téléphone (facultatif)</label>
          <input id="phone" type="tel" class="input" autocomplete="tel" [formField]="registerForm.phone" />
          <hs-field-errors [state]="registerForm.phone()" />
        </div>
        <div class="field">
          <label for="password">Mot de passe</label>
          <input id="password" type="password" class="input" autocomplete="new-password"
                 [formField]="registerForm.password" aria-describedby="pwd-help" />
          <small id="pwd-help" class="muted">10 caractères minimum, dont une majuscule et un chiffre.</small>
          <hs-field-errors [state]="registerForm.password()" />
        </div>
        <div class="field">
          <label for="confirm">Confirmation</label>
          <input id="confirm" type="password" class="input" autocomplete="new-password"
                 [formField]="registerForm.confirm" />
          <hs-field-errors [state]="registerForm.confirm()" />
        </div>

        <button class="btn btn-primary btn-block" [disabled]="registerForm().submitting()">Créer mon compte</button>
        <p class="switch">Déjà client ? <a routerLink="/connexion">Se connecter</a></p>
      </form>
    </section>
  `,
})
export class RegisterPage {
  private readonly auth = inject(AuthStore);
  private readonly router = inject(Router);
  protected readonly serverError = signal<string | null>(null);

  private readonly model = signal<RegisterModel>({
    firstName: '', lastName: '', email: '', phone: '', password: '', confirm: '',
  });

  protected readonly registerForm = form(
    this.model,
    (path) => {
      required(path.firstName, { message: 'Prénom obligatoire.' });
      minLength(path.firstName, 2, { message: '2 caractères minimum.' });
      required(path.lastName, { message: 'Nom obligatoire.' });
      required(path.email, { message: 'E-mail obligatoire.' });
      email(path.email, { message: 'Adresse e-mail invalide.' });
      pattern(path.phone, /^(0[1-9][0-9]{8})?$/, { message: '10 chiffres sans espace.' });
      required(path.password, { message: 'Mot de passe obligatoire.' });
      minLength(path.password, 10, { message: '10 caractères minimum.' });
      pattern(path.password, /(?=.*[A-Z])(?=.*[0-9])/, { message: 'Une majuscule et un chiffre requis.' });
      // Validation croisée : la confirmation doit être identique
      validate(path.confirm, ({ value, valueOf }) =>
        value() === valueOf(path.password)
          ? null
          : { kind: 'mismatch', message: 'Les mots de passe ne correspondent pas.' },
      );
    },
    {
      submission: {
        action: async () => {
          const { confirm: _c, phone, ...rest } = this.model();
          try {
            await this.auth.register({ ...rest, phone: phone || undefined });
            await this.router.navigateByUrl('/carte');
          } catch (e) {
            this.serverError.set(
              e instanceof HttpErrorResponse && e.status === 409
                ? 'Un compte existe déjà avec cette adresse.'
                : 'Inscription impossible pour le moment.',
            );
          }
        },
      },
    },
  );
}
