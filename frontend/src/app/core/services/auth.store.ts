/**
 * @file auth.store.ts
 * @description Magasin de l'authentification (session, connexion, inscription, déconnexion).
 * @author Adam Foued Balbali
 * @copyright 2026 Adam Foued Balbali — projet Hanami Sushi du livre « Angular 22 par la pratique »
 */

import { HttpClient } from '@angular/common/http';
import { computed, inject, Service, signal } from '@angular/core';
import { Router } from '@angular/router';
import { firstValueFrom } from 'rxjs';
import type { Credentials, RegisterRequest, Session } from '../models/user';
import { BrowserStorage } from './browser-storage';

const STORAGE_KEY = 'hanami.session.v1';

@Service()
export class AuthStore {
  private readonly http = inject(HttpClient);
  private readonly router = inject(Router);
  private readonly storage = inject(BrowserStorage);

  private readonly session = signal<Session | null>(this.restore());

  readonly user = computed(() => this.session()?.user ?? null);
  readonly token = computed(() => this.session()?.token ?? null);
  readonly isLoggedIn = computed(() => this.session() !== null);
  readonly isAdmin = computed(() => this.user()?.role === 'ADMIN');

  async login(credentials: Credentials): Promise<void> {
    const session = await firstValueFrom(
      this.http.post<Session>('/api/auth/login', credentials),
    );
    this.open(session);
  }

  async register(data: RegisterRequest): Promise<void> {
    const session = await firstValueFrom(
      this.http.post<Session>('/api/auth/register', data),
    );
    this.open(session);
  }

  logout(): void {
    this.session.set(null);
    this.storage.remove(STORAGE_KEY);
    void this.router.navigateByUrl('/');
  }

  private open(session: Session): void {
    this.session.set(session);
    this.storage.write(STORAGE_KEY, session);
  }

  /** Recharge la session et ignore un jeton expiré (lecture du champ « exp » du JWT). */
  private restore(): Session | null {
    const saved = this.storage.read<Session | null>(STORAGE_KEY, null);
    if (!saved) return null;
    try {
      // Le JWT est encodé en base64url : on revient au base64 attendu par atob()
      const part = saved.token.split('.')[1].replace(/-/g, '+').replace(/_/g, '/');
      const payload = JSON.parse(atob(part));
      return payload.exp * 1000 > Date.now() ? saved : null;
    } catch {
      return null;
    }
  }
}
