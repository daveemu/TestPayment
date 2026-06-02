import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { CartService } from '../../services/cart.service';
import { StripeService } from '../../services/stripe.service';

@Component({
  selector: 'app-cart-sidebar',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './cart-sidebar.component.html',
  styleUrl: './cart-sidebar.component.scss'
})
export class CartSidebarComponent {
  cart = inject(CartService);
  stripe = inject(StripeService);
  router = inject(Router);

  goToCheckout(): void {
    this.router.navigate(['/checkout']);
  }
}
