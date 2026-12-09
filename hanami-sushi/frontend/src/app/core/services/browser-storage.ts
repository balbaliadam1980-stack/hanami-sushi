/**
 * @file browser-storage.ts
 * @description Accès au localStorage, sans effet pendant le rendu serveur.
 * @author Adam Foued Balbali
 * @copyright 2026 Adam Foued Balbali — projet Hanami Sushi du livre « Angular 22 par la pratique »
 */

import { inject, PLATFORM_ID, Service } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';

/**
 * Accès sécurisé au localStorage : sur le serveur (SSR) il n'existe pas,
 * les méthodes deviennent alors sans effet.
 */
@Service()
export class BrowserStorage {
  private readonly isBrowser = isPlatformBrowser(inject(PLATFORM_ID));

  read<T>(key: string, fallback: T): T {
    if (!this.isBrowser) return fallback;
    try {
      const raw = localStorage.getItem(key);
      return raw ? (JSON.parse(raw) as T) : fallback;
    } catch {
      return fallback;
    }
  }

  write(key: string, value: unknown): void {
    if (this.isBrowser) localStorage.setItem(key, JSON.stringify(value));
  }

  remove(key: string): void {
    if (this.isBrowser) localStorage.removeItem(key);
  }
}
