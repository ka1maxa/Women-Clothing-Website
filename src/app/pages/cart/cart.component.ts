import { Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MatIconModule } from '@angular/material/icon';
import { CartService } from '../../core/services/cart.service';
import { ProductService } from '../../core/services/product.service';
import { CartItem } from '../../core/models/cart-item.model';
import { Product } from '../../core/models/product.model';

interface CartLine {
  item: CartItem;
  product: Product;
  total: number;
}

@Component({
  selector: 'app-cart',
  imports: [RouterLink, MatIconModule],
  templateUrl: './cart.component.html',
  styleUrl: './cart.component.scss',
})
export class CartComponent {
  private cart = inject(CartService);
  private productService = inject(ProductService);

  readonly lines = computed<CartLine[]>(() =>
    this.cart.all().flatMap(item => {
      const product = this.productService.getById(item.productId);
      return product ? [{ item, product, total: product.price * item.quantity }] : [];
    })
  );

  readonly subtotal = computed(() => this.lines().reduce((sum, l) => sum + l.total, 0));

  changeQuantity(line: CartLine, delta: number): void {
    this.cart.setQuantity(line.item, line.item.quantity + delta);
  }

  remove(line: CartLine): void {
    this.cart.remove(line.item);
  }
}