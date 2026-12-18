import { Injectable, inject } from '@angular/core';
import { StorageService } from './storage.service';
import { Product } from '../models/product.model';
import { PRODUCTS_SEED } from '../data/products.seed';

@Injectable({ providedIn: 'root' })
export class ProductService {
  private storage = inject(StorageService);
  private readonly KEY = 'products';

  constructor() {
    if (!this.storage.has(this.KEY)) {
      this.storage.set(this.KEY, PRODUCTS_SEED);
    }
  }

  getAll(): Product[] {
    return this.storage.get<Product[]>(this.KEY, PRODUCTS_SEED);
  }

  getById(id: number): Product | undefined {
    return this.getAll().find(p => p.id === id);
  }

  getCategories(): string[] {
    return [...new Set(this.getAll().map(p => p.category))];
  }
}