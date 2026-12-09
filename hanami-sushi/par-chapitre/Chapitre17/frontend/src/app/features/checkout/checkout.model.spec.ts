/**
 * @file checkout.model.spec.ts
 * @description Tests du schéma de validation et des créneaux de commande.
 * @author Adam Foued Balbali
 * @copyright 2026 Adam Foued Balbali — projet Hanami Sushi du livre « Angular 22 par la pratique »
 */

import { Injector, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { form } from '@angular/forms/signals';
import { buildSlots, checkoutSchema, emptyCheckout } from './checkout.model';

describe('checkoutSchema', () => {
  const create = (patch = {}) => {
    const model = signal({ ...emptyCheckout(), ...patch });
    const injector = TestBed.inject(Injector);
    return form(model, checkoutSchema, { injector });
  };

  it('exige l\'adresse en livraison', () => {
    const f = create({ slot: '19:30', phone: '0612345678', acceptTerms: true });
    expect(f.street().invalid()).toBe(true);
  });

  it('n\'exige pas l\'adresse en retrait', () => {
    const f = create({ deliveryMode: 'PICKUP', slot: '19:30', phone: '0612345678', acceptTerms: true });
    expect(f().valid()).toBe(true);
  });

  it('refuse un code postal hors zone', () => {
    const f = create({ postalCode: '75001' });
    expect(f.postalCode().errors().map((e) => e.kind)).toContain('zone');
  });
});

describe('buildSlots', () => {
  it('propose des créneaux de 30 minutes après un délai de 45 minutes', () => {
    const slots = buildSlots(new Date(2026, 10, 3, 18, 10));
    expect(slots[0]).toBe('19:00');
    expect(slots.at(-1)).toBe('22:30');
  });
});
