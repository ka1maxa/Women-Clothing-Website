import { Component, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MatIconModule } from '@angular/material/icon';
import { Product } from '../../../core/models/product.model';
import { FavouritesService } from '../../../core/services/favourites.service';

@Component({
  selector: 'app-product-card',
  imports: [RouterLink, MatIconModule],
  templateUrl: './product-card.component.html',
  styleUrl: './product-card.component.scss',
})
export class ProductCardComponent {
  readonly product = input.required<Product>();
  readonly favourites = inject(FavouritesService);
}