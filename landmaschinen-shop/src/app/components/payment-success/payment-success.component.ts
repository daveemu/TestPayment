import { Component, inject, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, ActivatedRoute } from '@angular/router';
import { CartService } from '../../services/cart.service';

@Component({
  selector: 'app-payment-success',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './payment-success.component.html',
  styleUrl: './payment-success.component.scss'
})
export class PaymentSuccessComponent implements OnInit {
  cart = inject(CartService);
  router = inject(Router);
  route = inject(ActivatedRoute);

  paymentIntentId = signal('');

  ngOnInit(): void {
    const params = this.route.snapshot.queryParams;
    if (params['payment_intent']) {
      this.paymentIntentId.set(params['payment_intent']);
    }
    this.cart.clear();
  }

  goToShop(): void {
    this.router.navigate(['/']);
  }
}
