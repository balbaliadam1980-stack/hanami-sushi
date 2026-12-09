/**
 * @file euro.pipe.ts
 * @description Pipe de formatage des montants en centimes vers l'euro.
 * @author Adam Foued Balbali
 * @copyright 2026 Adam Foued Balbali — projet Hanami Sushi du livre « Angular 22 par la pratique »
 */

import { Pipe, type PipeTransform } from '@angular/core';

const formatter = new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'EUR' });

/** Convertit des centimes en montant lisible : 1290 → « 12,90 € ». */
@Pipe({ name: 'euro' })
export class EuroPipe implements PipeTransform {
  transform(cents: number | null | undefined): string {
    return formatter.format((cents ?? 0) / 100);
  }
}
