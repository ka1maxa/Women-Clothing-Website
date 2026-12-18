import { Injectable, computed, inject, signal } from '@angular/core';
import { StorageService } from './storage.service';

@Injectable({ providedIn: 'root' })
export class FavouritesService {
  private storage = inject(StorageService);
  private readonly KEY = 'favourites';

  private ids = signal<number[]>(this.storage.get<number[]>(this.KEY, []));

  readonly all = this.ids.asReadonly();
  readonly count = computed(() => this.ids().length);

  isFavourite(id: number): boolean {
    return this.ids().includes(id);
  }

  toggle(id: number): void {
    const next = this.isFavourite(id)
      ? this.ids().filter(x => x !== id)
      : [...this.ids(), id];
    this.ids.set(next);
    this.storage.set(this.KEY, next);
  }
}