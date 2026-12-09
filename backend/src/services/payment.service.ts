/**
 * @file payment.service.ts
 * @description Paiement Stripe Checkout et paiement simulé.
 * @author Adam Foued Balbali
 * @copyright 2026 Adam Foued Balbali — projet Hanami Sushi du livre « Angular 22 par la pratique »
 */

import Stripe from 'stripe';
import { env } from '../config/env.ts';
import { getOrder, updateStatus } from './order.service.ts';

const stripe = env.STRIPE_SECRET_KEY ? new Stripe(env.STRIPE_SECRET_KEY) : null;

interface OrderLine { name: string; unitPriceCents: number; quantity: number }
interface OrderForPayment {
  id: string; number: string; deliveryCents: number; items: OrderLine[];
}

/**
 * Crée une session Stripe Checkout et renvoie l'URL de paiement.
 * Sans clé Stripe (développement), le paiement est simulé.
 */
export async function createCheckoutSession(orderId: string, userId: string) {
  const order = (await getOrder(orderId, userId)) as OrderForPayment;

  if (!stripe) {
    await updateStatus(order.id, 'PAID', 'SIMULATION');
    return { url: `${env.FRONTEND_URL}/commande/confirmation/${order.id}` };
  }

  const lineItems: Stripe.Checkout.SessionCreateParams.LineItem[] = order.items.map((i) => ({
    quantity: i.quantity,
    price_data: { currency: 'eur', unit_amount: i.unitPriceCents, product_data: { name: i.name } },
  }));
  if (order.deliveryCents > 0) {
    lineItems.push({
      quantity: 1,
      price_data: { currency: 'eur', unit_amount: order.deliveryCents,
                    product_data: { name: 'Frais de livraison' } },
    });
  }

  const session = await stripe.checkout.sessions.create({
    mode: 'payment',
    line_items: lineItems,
    client_reference_id: order.id,
    metadata: { orderNumber: order.number },
    success_url: `${env.FRONTEND_URL}/commande/confirmation/${order.id}`,
    cancel_url: `${env.FRONTEND_URL}/panier?annule=1`,
    locale: 'fr',
  });
  return { url: session.url };
}

/** Traite le webhook Stripe (signature vérifiée sur le corps brut). */
export async function handleWebhook(rawBody: Buffer, signature: string) {
  if (!stripe) return;
  const event = stripe.webhooks.constructEvent(rawBody, signature, env.STRIPE_WEBHOOK_SECRET);
  if (event.type === 'checkout.session.completed') {
    const session = event.data.object;
    if (session.client_reference_id) {
      await updateStatus(session.client_reference_id, 'PAID', session.id);
    }
  }
}
