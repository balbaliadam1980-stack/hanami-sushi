/**
 * @file parcours-achat.spec.ts
 * @description Test de bout en bout Playwright du parcours d'achat.
 * @author Adam Foued Balbali
 * @copyright 2026 Adam Foued Balbali — projet Hanami Sushi du livre « Angular 22 par la pratique »
 */

import { expect, test } from '@playwright/test';

test.describe('Parcours d\'achat complet', () => {
  test('un client commande un plateau en retrait', async ({ page }) => {
    // 1. Connexion
    await page.goto('/connexion');
    await page.getByLabel('Adresse e-mail').fill('client@exemple.fr');
    await page.getByLabel('Mot de passe').fill('Client#2026');
    await page.getByRole('button', { name: 'Se connecter' }).click();
    await expect(page).toHaveURL(/\/carte/);

    // 2. Ajout au panier depuis la carte
    await page.getByRole('button', { name: 'Ajouter Plateau Hanami au panier' }).click();
    await expect(page.getByRole('status')).toContainText('ajouté au panier');
    await expect(page.locator('.cart-btn .count')).toHaveText('1');

    // 3. Panier
    await page.getByLabel('Voir le panier').click();
    await expect(page.getByText('Livraison', { exact: true })).toBeVisible();
    await page.getByRole('link', { name: 'Passer la commande' }).click();

    // 4. Formulaire de commande (Signal Forms)
    await page.getByText('Retrait en boutique').click();
    await page.getByLabel('Heure souhaitée').selectOption({ index: 1 });
    await page.getByLabel('Téléphone').fill('0612345678');
    await page.getByLabel(/J'accepte/).check();
    await page.getByRole('button', { name: /Payer/ }).click();

    // 5. Confirmation (paiement simulé en développement)
    await expect(page.getByRole('heading', { name: /commande HS-\d+ est enregistrée/ })).toBeVisible();
  });

  test('le formulaire signale les champs manquants', async ({ page }) => {
    await page.goto('/connexion');
    await page.getByRole('button', { name: 'Se connecter' }).click();
    await expect(page.getByText('Saisissez votre e-mail.')).toBeVisible();
  });
});
