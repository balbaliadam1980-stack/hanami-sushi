/**
 * @file checkout.model.ts
 * @description Modèle, schéma de validation et créneaux du formulaire de commande.
 * @author Adam Foued Balbali
 * @copyright 2026 Adam Foued Balbali — projet Hanami Sushi du livre « Angular 22 par la pratique »
 */

import { applyWhen, maxLength, pattern, required, schema, validate } from '@angular/forms/signals';
import type { DeliveryMode } from '../../core/models/order';

/** Modèle du formulaire de commande (valeurs brutes saisies). */
export interface CheckoutModel {
  deliveryMode: DeliveryMode;
  street: string;
  postalCode: string;
  city: string;
  instructions: string;
  slot: string;          // « 19:30 »
  phone: string;
  note: string;
  acceptTerms: boolean;
}

export const emptyCheckout = (): CheckoutModel => ({
  deliveryMode: 'DELIVERY',
  street: '', postalCode: '', city: '', instructions: '',
  slot: '', phone: '', note: '', acceptTerms: false,
});

/** Codes postaux desservis par nos livreurs (rayon de 5 km). */
export const DELIVERY_ZONE = ['91000', '91080', '91100', '91130', '91520', '91540'];

/** Schéma de validation réutilisable (et testable isolément). */
export const checkoutSchema = schema<CheckoutModel>((path) => {
  // Règles appliquées uniquement lorsque le client choisit la livraison
  applyWhen(
    path,
    ({ valueOf }) => valueOf(path.deliveryMode) === 'DELIVERY',
    (address) => {
      required(address.street, { message: 'Indiquez votre adresse.' });
      required(address.city, { message: 'Indiquez votre ville.' });
      required(address.postalCode, { message: 'Indiquez votre code postal.' });
      pattern(address.postalCode, /^[0-9]{5}$/, { message: 'Le code postal comporte 5 chiffres.' });
      validate(address.postalCode, ({ value }) =>
        /^[0-9]{5}$/.test(value()) && !DELIVERY_ZONE.includes(value())
          ? { kind: 'zone', message: 'Désolé, nous ne livrons pas encore ce secteur.' }
          : null,
      );
    },
  );

  required(path.slot, { message: 'Choisissez un créneau.' });
  required(path.phone, { message: 'Le livreur doit pouvoir vous joindre.' });
  pattern(path.phone, /^0[1-9]([ .]?[0-9]{2}){4}$/, { message: 'Numéro à 10 chiffres attendu.' });
  maxLength(path.note, 300, { message: '300 caractères au maximum.' });
  validate(path.acceptTerms, ({ value }) =>
    value() ? null : { kind: 'terms', message: 'Vous devez accepter les conditions de vente.' },
  );
});

/** Créneaux de 30 min, de maintenant + 45 min jusqu'à 22 h 30. */
export function buildSlots(now = new Date()): string[] {
  const slots: string[] = [];
  const start = new Date(now.getTime() + 45 * 60_000);
  start.setMinutes(start.getMinutes() < 30 ? 30 : 60, 0, 0);
  const end = new Date(now);
  end.setHours(22, 30, 0, 0);
  for (let t = start; t <= end; t = new Date(t.getTime() + 30 * 60_000)) {
    slots.push(t.toTimeString().slice(0, 5));
  }
  return slots;
}

/** Transforme « 19:30 » en date ISO du jour. */
export function slotToIso(slot: string, day = new Date()): string {
  const [h, m] = slot.split(':').map(Number);
  const d = new Date(day);
  d.setHours(h, m, 0, 0);
  return d.toISOString();
}
