/**
 * @file order.ts
 * @description Modèles des commandes et libellés des statuts.
 * @author Adam Foued Balbali
 * @copyright 2026 Adam Foued Balbali — projet Hanami Sushi du livre « Angular 22 par la pratique »
 */

export type OrderStatus =
  | 'PENDING' | 'PAID' | 'PREPARING' | 'DELIVERING' | 'DELIVERED' | 'CANCELLED';
export type DeliveryMode = 'DELIVERY' | 'PICKUP';

export interface Address {
  street: string;
  postalCode: string;
  city: string;
  instructions?: string;
}

export interface CreateOrderRequest {
  items: { productId: string; quantity: number }[];
  deliveryMode: DeliveryMode;
  address?: Address;
  slotStart: string;   // ISO 8601
  note?: string;
}

export interface OrderItem {
  productId: string;
  name: string;
  unitPriceCents: number;
  quantity: number;
}

export interface Order {
  id: string;
  number: string;
  status: OrderStatus;
  deliveryMode: DeliveryMode;
  deliveryAddress: Address | null;
  slotStart: string;
  subtotalCents: number;
  deliveryCents: number;
  totalCents: number;
  createdAt: string;
  items: OrderItem[];
}

export const STATUS_LABELS: Record<OrderStatus, string> = {
  PENDING: 'En attente de paiement',
  PAID: 'Payée',
  PREPARING: 'En préparation',
  DELIVERING: 'En livraison',
  DELIVERED: 'Livrée',
  CANCELLED: 'Annulée',
};
