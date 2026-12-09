/**
 * @file order.service.ts
 * @description Création, paiement et consultation des commandes.
 * @author Adam Foued Balbali
 * @copyright 2026 Adam Foued Balbali — projet Hanami Sushi du livre « Angular 22 par la pratique »
 */

import { HttpClient, httpResource } from '@angular/common/http';
import { inject, Service, type Signal } from '@angular/core';
import { firstValueFrom } from 'rxjs';
import type { CreateOrderRequest, Order } from '../models/order';

@Service()
export class OrderService {
  private readonly http = inject(HttpClient);

  create(request: CreateOrderRequest) {
    return firstValueFrom(this.http.post<Order>('/api/orders', request));
  }

  /** Démarre le paiement Stripe et renvoie l'URL de redirection. */
  checkout(orderId: string) {
    return firstValueFrom(this.http.post<{ url: string }>(`/api/orders/${orderId}/checkout`, {}));
  }

  myOrders() {
    return httpResource<Order[]>(() => '/api/orders', { defaultValue: [] });
  }

  order(id: Signal<string | undefined>) {
    return httpResource<Order>(() => (id() ? `/api/orders/${id()}` : undefined));
  }
}
