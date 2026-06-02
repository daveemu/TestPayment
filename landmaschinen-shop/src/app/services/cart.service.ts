import { Injectable, signal, computed } from '@angular/core';
import { CartItem, DigitalOption, Machine } from '../models/machine.model';

@Injectable({ providedIn: 'root' })
export class CartService {
  private _items = signal<CartItem[]>([]);

  readonly items = this._items.asReadonly();
  readonly totalAmount = computed(() =>
    this._items().reduce((sum, item) => sum + item.option.price, 0)
  );
  readonly itemCount = computed(() => this._items().length);

  addItem(machine: Machine, option: DigitalOption): void {
    const exists = this._items().some(
      (i) => i.machine.id === machine.id && i.option.id === option.id
    );
    if (!exists) {
      this._items.update((items) => [...items, { machine, option }]);
    }
  }

  removeItem(optionId: string): void {
    this._items.update((items) => items.filter((i) => i.option.id !== optionId));
  }

  isInCart(optionId: string): boolean {
    return this._items().some((i) => i.option.id === optionId);
  }

  clear(): void {
    this._items.set([]);
  }
}
