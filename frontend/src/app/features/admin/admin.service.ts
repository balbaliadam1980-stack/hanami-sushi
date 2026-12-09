/**
 * @file admin.service.ts
 * @description Appels de l'API d'administration.
 * @author Adam Foued Balbali
 * @copyright 2026 Adam Foued Balbali — projet Hanami Sushi du livre « Angular 22 par la pratique »
 */

import { HttpClient, httpResource } from '@angular/common/http';
import { inject, Service, type Signal } from '@angular/core';
import { firstValueFrom } from 'rxjs';
import type { Order, OrderStatus } from '../../core/models/order';

export interface DashboardStats {
  today: { orders: number; revenueCents: number };
  daily: { day: string; orders: number; revenue_cents: number }[];
  top: { id: string; name: string; sold: number }[];
}

export interface ProductPayload {
  categoryId: number;
  slug: string;
  name: string;
  description: string;
  priceCents: number;
  pieces: number;
  imageUrl?: string;
  isVegetarian: boolean;
  isSpicy: boolean;
  isAvailable: boolean;
  stock: number;
  allergens: string[];
  tags: string[];
}

@Service()
export class AdminService {
  private readonly http = inject(HttpClient);

  stats() {
    return httpResource<DashboardStats>(() => '/api/admin/stats');
  }

  orders(status: Signal<OrderStatus | ''>) {
    return httpResource<Order[]>(
      () => {
        const s = status();
        return { url: '/api/admin/orders', params: s ? { status: s } : undefined };
      },
      { defaultValue: [] },
    );
  }

  updateStatus(id: string, status: OrderStatus) {
    return firstValueFrom(this.http.patch(`/api/admin/orders/${id}/status`, { status }));
  }

  saveProduct(payload: ProductPayload, id?: string) {
    return firstValueFrom(
      id
        ? this.http.put<{ id: string }>(`/api/admin/products/${id}`, payload)
        : this.http.post<{ id: string }>('/api/admin/products', payload),
    );
  }

  archiveProduct(id: string) {
    return firstValueFrom(this.http.delete<void>(`/api/admin/products/${id}`));
  }
}
