/**
 * @file legal.page.ts
 * @description Page des mentions légales et conditions de vente.
 * @author Adam Foued Balbali
 * @copyright 2026 Adam Foued Balbali — projet Hanami Sushi du livre « Angular 22 par la pratique »
 */

import { Component } from '@angular/core';

@Component({
  selector: 'hs-legal-page',
  template: `
    <article class="container prose">
      <h1>Mentions légales et protection des données</h1>
      <h2>Éditeur</h2>
      <p>Hanami Sushi SAS — 22 avenue des Cerisiers, 91000 Évry-Courcouronnes.</p>
      <h2>Données personnelles (RGPD)</h2>
      <p>Les données collectées (identité, coordonnées, historique de commandes) sont
        nécessaires à l'exécution du contrat de vente. Elles sont conservées trois ans après
        la dernière commande. Vous disposez d'un droit d'accès, de rectification et
        d'effacement : contact&#64;hanami-sushi.fr.</p>
      <h2>Paiement</h2>
      <p>Le paiement est opéré par Stripe ; aucune donnée bancaire n'est stockée par Hanami Sushi.</p>
      <h2>Allergènes</h2>
      <p>Conformément au règlement (UE) n° 1169/2011, la liste des allergènes figure sur chaque fiche produit.</p>
    </article>
  `,
})
export class LegalPage {}
