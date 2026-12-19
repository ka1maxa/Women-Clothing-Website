import { DecimalPipe, Location } from '@angular/common';
import { Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MatIconModule } from '@angular/material/icon';
import { CartService } from '../../core/services/cart.service';
import { ProductService } from '../../core/services/product.service';
import { CartItem } from '../../core/models/cart-item.model';
import { Product } from '../../core/models/product.model';
import { LogoComponent } from '../../shared/components/logo/logo.component';

const TAX_RATE = 0.08;

interface CartLine {
  item: CartItem;
  product: Product;
  total: number;
}

@Component({
  selector: 'app-cart',
  imports: [RouterLink, DecimalPipe, MatIconModule, LogoComponent],
  templateUrl: './cart.component.html',
  styleUrl: './cart.component.scss',
})
export class CartComponent {
  private cart = inject(CartService);
  private productService = inject(ProductService);
  private location = inject(Location);

  readonly lines = computed<CartLine[]>(() =>
    this.cart.all().flatMap(item => {
      const product = this.productService.getById(item.productId);
      return product ? [{ item, product, total: product.price * item.quantity }] : [];
    })
  );

  readonly count = computed(() => this.lines().reduce((sum, l) => sum + l.item.quantity, 0));
  readonly subtotal = computed(() => this.lines().reduce((sum, l) => sum + l.total, 0));
  readonly tax = computed(() => Math.round(this.subtotal() * TAX_RATE * 100) / 100);
  readonly total = computed(() => this.subtotal() + this.tax());

  back(): void {
    this.location.back();
  }

  changeQuantity(line: CartLine, delta: number): void {
    this.cart.setQuantity(line.item, line.item.quantity + delta);
  }

  remove(line: CartLine): void {
    this.cart.remove(line.item);
  }
}