import { Injectable, inject } from '@angular/core';
import { StorageService } from './storage.service';
import { Order } from '../models/order.model';

@Injectable({ providedIn: 'root' })
export class OrderService {
  private storage = inject(StorageService);
  private readonly KEY = 'orders';

  getAll(): Order[] {
    return this.storage.get<Order[]>(this.KEY, []);
  }

  add(data: Omit<Order, 'id' | 'date'>): Order {
    const order: Order = { ...data, id: Date.now(), date: new Date().toISOString() };
    this.storage.set(this.KEY, [...this.getAll(), order]);
    return order;
  }
}