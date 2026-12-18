import { Injectable, computed, inject, signal } from '@angular/core';
import { StorageService } from './storage.service';
import { CartItem } from '../models/cart-item.model';

@Injectable({ providedIn: 'root' })
export class CartService {
  private storage = inject(StorageService);
  private readonly KEY = 'cart';

  private items = signal<CartItem[]>(this.storage.get<CartItem[]>(this.KEY, []));

  readonly all = this.items.asReadonly();
  readonly count = computed(() => this.items().reduce((sum, i) => sum + i.quantity, 0));

  add(item: CartItem): void {
    const existing = this.items().find(i => this.same(i, item));
    const next = existing
      ? this.items().map(i => (this.same(i, item) ? { ...i, quantity: i.quantity + item.quantity } : i))
      : [...this.items(), item];
    this.save(next);
  }

  setQuantity(item: CartItem, quantity: number): void {
    if (quantity < 1) return;
    this.save(this.items().map(i => (this.same(i, item) ? { ...i, quantity } : i)));
  }

  remove(item: CartItem): void {
    this.save(this.items().filter(i => !this.same(i, item)));
  }

  clear(): void {
    this.save([]);
  }

  private same(a: CartItem, b: CartItem): boolean {
    return a.productId === b.productId && a.size === b.size && a.color === b.color;
  }

  private save(next: CartItem[]): void {
    this.items.set(next);
    this.storage.set(this.KEY, next);
  }
}