import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MachineCardComponent } from '../machine-card/machine-card.component';
import { CartSidebarComponent } from '../cart-sidebar/cart-sidebar.component';
import { MACHINES } from '../../data/machines.data';

@Component({
  selector: 'app-machine-list',
  standalone: true,
  imports: [CommonModule, MachineCardComponent, CartSidebarComponent],
  templateUrl: './machine-list.component.html',
  styleUrl: './machine-list.component.scss'
})
export class MachineListComponent {
  machines = MACHINES;
}
