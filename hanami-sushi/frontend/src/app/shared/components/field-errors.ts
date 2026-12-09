/**
 * @file field-errors.ts
 * @description Composant d'affichage des erreurs d'un champ de formulaire.
 * @author Adam Foued Balbali
 * @copyright 2026 Adam Foued Balbali — projet Hanami Sushi du livre « Angular 22 par la pratique »
 */

import { Component, input } from '@angular/core';

/** Contrat minimal d'un état de champ Signal Forms (typage structurel). */
export interface FieldStateLike {
  touched(): boolean;
  errors(): readonly { kind: string; message?: string }[];
}

/** Affiche les messages d'erreur d'un champ une fois celui-ci « touché ». */
@Component({
  selector: 'hs-field-errors',
  template: `
    @if (state().touched()) {
      @for (error of state().errors(); track error.kind) {
        <small class="field-error" role="alert">{{ error.message ?? defaultMessage(error.kind) }}</small>
      }
    }
  `,
  styles: `.field-error { display: block; color: var(--hs-primary); font-size: .8rem; margin-top: .25rem; }`,
})
export class FieldErrors {
  readonly state = input.required<FieldStateLike>();

  defaultMessage(kind: string): string {
    const messages: Record<string, string> = {
      required: 'Ce champ est obligatoire.',
      email: 'Adresse e-mail invalide.',
      minLength: 'Valeur trop courte.',
      pattern: 'Format incorrect.',
    };
    return messages[kind] ?? 'Valeur invalide.';
  }
}
