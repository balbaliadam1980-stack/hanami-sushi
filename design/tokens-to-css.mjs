/**
 * @file tokens-to-css.mjs
 * @description Conversion des jetons de design en variables CSS.
 * @author Adam Foued Balbali
 * @copyright 2026 Adam Foued Balbali — projet Hanami Sushi du livre « Angular 22 par la pratique »
 */

// Convertit design/tokens.json (format W3C Design Tokens exporté de Figma)
// en variables CSS : node design/tokens-to-css.mjs > frontend/src/styles/_tokens.generated.scss
import { readFileSync } from 'node:fs';

const tokens = JSON.parse(readFileSync(new URL('./tokens.json', import.meta.url), 'utf8'));
const lines = [':root {'];

function walk(node, path) {
  for (const [key, value] of Object.entries(node)) {
    if (value && typeof value === 'object' && '$value' in value) {
      lines.push(`  --hs-${[...path, key].join('-')}: ${value.$value};`);
    } else if (value && typeof value === 'object') {
      walk(value, [...path, key]);
    }
  }
}
walk(tokens, []);
lines.push('}');
console.log(lines.join('\n'));
