import { Component, Input, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Machine, DigitalOption } from '../../models/machine.model';
import { CartService } from '../../services/cart.service';
import { StripeService } from '../../services/stripe.service';

@Component({
  selector: 'app-machine-card',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './machine-card.component.html',
  styleUrl: './machine-card.component.scss'
})
export class MachineCardComponent {
  @Input({ required: true }) machine!: Machine;

  cart = inject(CartService);
  stripe = inject(StripeService);

  toggleOption(option: DigitalOption): void {
    if (this.cart.isInCart(option.id)) {
      this.cart.removeItem(option.id);
    } else {
      this.cart.addItem(this.machine, option);
    }
  }
}
