import { Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ProductService } from '../../core/services/product.service';
import { FavouritesService } from '../../core/services/favourites.service';
import { ProductCardComponent } from '../../shared/components/product-card/product-card.component';

@Component({
  selector: 'app-favourites',
  imports: [RouterLink, ProductCardComponent],
  templateUrl: './favourites.component.html',
  styleUrl: './favourites.component.scss',
})
export class FavouritesComponent {
  private productService = inject(ProductService);
  private favourites = inject(FavouritesService);

  readonly items = computed(() => {
    const ids = this.favourites.all();
    return this.productService.getAll().filter(p => ids.includes(p.id));
  });
}