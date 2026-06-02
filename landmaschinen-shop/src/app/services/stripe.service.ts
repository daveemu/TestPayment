import { Injectable } from '@angular/core';
import { loadStripe, Stripe, StripeElements, StripePaymentElement } from '@stripe/stripe-js';

// Test publishable key — replace with your own from https://dashboard.stripe.com/test/apikeys
const STRIPE_PUBLISHABLE_KEY = 'pk_test_51234567890abcdefghijklmnopqrstuvwxyz';

@Injectable({ providedIn: 'root' })
export class StripeService {
  private stripe: Stripe | null = null;
  private elements: StripeElements | null = null;
  private paymentElement: StripePaymentElement | null = null;

  async initialize(): Promise<Stripe | null> {
    if (!this.stripe) {
      this.stripe = await loadStripe(STRIPE_PUBLISHABLE_KEY);
    }
    return this.stripe;
  }

  async mountPaymentElement(
    mountPoint: string,
    clientSecret: string
  ): Promise<void> {
    const stripe = await this.initialize();
    if (!stripe) throw new Error('Stripe konnte nicht geladen werden.');

    this.elements = stripe.elements({ clientSecret, locale: 'de' });
    this.paymentElement = this.elements.create('payment', {
      layout: 'tabs',
    });
    this.paymentElement.mount(mountPoint);
  }

  async confirmPayment(returnUrl: string): Promise<{ error?: string }> {
    if (!this.stripe || !this.elements) {
      return { error: 'Stripe ist nicht initialisiert.' };
    }

    const { error } = await this.stripe.confirmPayment({
      elements: this.elements,
      confirmParams: { return_url: returnUrl },
    });

    return { error: error?.message };
  }

  unmount(): void {
    this.paymentElement?.unmount();
    this.paymentElement = null;
    this.elements = null;
  }

  formatPrice(cents: number): string {
    return new Intl.NumberFormat('de-AT', {
      style: 'currency',
      currency: 'EUR',
    }).format(cents / 100);
  }
}
