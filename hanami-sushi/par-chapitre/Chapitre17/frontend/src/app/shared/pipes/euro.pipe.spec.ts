/**
 * @file euro.pipe.spec.ts
 * @description Tests du pipe euro.
 * @author Adam Foued Balbali
 * @copyright 2026 Adam Foued Balbali — projet Hanami Sushi du livre « Angular 22 par la pratique »
 */

import { EuroPipe } from './euro.pipe';

describe('EuroPipe', () => {
  const pipe = new EuroPipe();
  // Intl utilise des espaces insécables : on les normalise pour comparer
  const norm = (s: string) => s.replace(/\s/g, ' ');

  it('formate les centimes en euros (format français)', () => {
    expect(norm(pipe.transform(1290))).toBe('12,90 €');
    expect(norm(pipe.transform(0))).toBe('0,00 €');
  });

  it('gère null et undefined', () => {
    expect(norm(pipe.transform(null))).toBe('0,00 €');
  });
});
