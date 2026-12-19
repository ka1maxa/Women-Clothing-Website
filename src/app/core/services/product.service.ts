import { Injectable, inject } from '@angular/core';
import { StorageService } from './storage.service';
import { Product } from '../models/product.model';
import { PRODUCTS_SEED } from '../data/products.seed';

const SEED_VERSION = 14;

@Injectable({ providedIn: 'root' })
export class ProductService {
  private storage = inject(StorageService);
  private readonly KEY = 'products';
  private readonly VERSION_KEY = 'products_version';

  constructor() {
    const stored = this.storage.get<number>(this.VERSION_KEY, 0);
    if (stored !== SEED_VERSION) {
      this.storage.set(this.KEY, PRODUCTS_SEED);
      this.storage.set(this.VERSION_KEY, SEED_VERSION);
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