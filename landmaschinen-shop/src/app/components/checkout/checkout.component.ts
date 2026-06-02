import { Component, inject, OnInit, OnDestroy, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CartService } from '../../services/cart.service';
import { StripeService } from '../../services/stripe.service';

@Component({
  selector: 'app-checkout',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './checkout.component.html',
  styleUrl: './checkout.component.scss'
})
export class CheckoutComponent implements OnInit, OnDestroy {
  cart = inject(CartService);
  stripe = inject(StripeService);
  router = inject(Router);

  isLoading = signal(true);
  isSubmitting = signal(false);
  errorMessage = signal('');
  stripeReady = signal(false);

  // Demo: simulated PaymentIntent client_secret
  // In production this comes from your backend: POST /create-payment-intent
  readonly DEMO_CLIENT_SECRET =
    'pi_3demo_secret_demo_THIS_IS_A_TEST_KEY_REPLACE_WITH_REAL_BACKEND';

  ngOnInit(): void {
    if (this.cart.itemCount() === 0) {
      this.router.navigate(['/']);
      return;
    }
    this.loadStripeElement();
  }

  private async loadStripeElement(): Promise<void> {
    try {
      // In production: fetch client secret from your backend
      // const res = await fetch('/api/create-payment-intent', {
      //   method: 'POST',
      //   headers: { 'Content-Type': 'application/json' },
      //   body: JSON.stringify({ amount: this.cart.totalAmount(), currency: 'eur' })
      // });
      // const { clientSecret } = await res.json();

      await this.stripe.mountPaymentElement('#payment-element', this.DEMO_CLIENT_SECRET);
      this.stripeReady.set(true);
    } catch {
      this.errorMessage.set('Stripe Elements konnten nicht geladen werden. Bitte stellen Sie sicher, dass ein gültiger API-Key konfiguriert ist.');
    } finally {
      this.isLoading.set(false);
    }
  }

  async submitPayment(): Promise<void> {
    if (this.isSubmitting()) return;
    this.isSubmitting.set(true);
    this.errorMessage.set('');

    const returnUrl = `${window.location.origin}/payment-success`;
    const { error } = await this.stripe.confirmPayment(returnUrl);

    if (error) {
      this.errorMessage.set(error);
      this.isSubmitting.set(false);
    }
    // On success, Stripe redirects to returnUrl
  }

  goBack(): void {
    this.router.navigate(['/']);
  }

  ngOnDestroy(): void {
    this.stripe.unmount();
  }
}
