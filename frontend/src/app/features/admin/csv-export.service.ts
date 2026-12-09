/**
 * @file csv-export.service.ts
 * @description Export des données du back-office au format CSV.
 * @author Adam Foued Balbali
 * @copyright 2026 Adam Foued Balbali — projet Hanami Sushi du livre « Angular 22 par la pratique »
 */

import { Service } from '@angular/core';
import type { Order } from '../../core/models/order';

/**
 * Service volumineux chargé à la demande via injectAsync() :
 * son code n'est téléchargé que lorsqu'un administrateur exporte.
 */
@Service()
export class CsvExportService {
  download(orders: Order[], filename = 'commandes.csv'): void {
    const header = ['Numéro', 'Date', 'Statut', 'Mode', 'Total (€)'];
    const rows = orders.map((o) => [
      o.number, new Date(o.createdAt).toLocaleString('fr-FR'), o.status, o.deliveryMode,
      (o.totalCents / 100).toFixed(2).replace('.', ','),
    ]);
    // Séparateur « ; » et BOM UTF-8 pour une ouverture correcte dans Excel (France)
    const csv = '﻿' + [header, ...rows].map((r) => r.join(';')).join('\r\n');
    const url = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8' }));
    const a = Object.assign(document.createElement('a'), { href: url, download: filename });
    a.click();
    URL.revokeObjectURL(url);
  }
}
