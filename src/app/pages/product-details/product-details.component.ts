import { Component, computed, inject, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { MatIconModule } from '@angular/material/icon';
import { map } from 'rxjs';
import { ProductService } from '../../core/services/product.service';
import { CartService } from '../../core/services/cart.service';
import { AuthService } from '../../core/services/auth.service';
import { FavouritesService } from '../../core/services/favourites.service';

@Component({
  selector: 'app-product-details',
  imports: [ReactiveFormsModule, RouterLink, MatIconModule],
  templateUrl: './product-details.component.html',
  styleUrl: './product-details.component.scss',
})
export class ProductDetailsComponent {
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private fb = inject(FormBuilder);
  private productService = inject(ProductService);
  private cart = inject(CartService);
  private auth = inject(AuthService);
  readonly favourites = inject(FavouritesService);

  private id = toSignal(
    this.route.paramMap.pipe(map(params => Number(params.get('id')))),
    { initialValue: 0 }
  );

  readonly product = computed(() => this.productService.getById(this.id()));
  readonly added = signal(false);

  readonly form = this.fb.nonNullable.group({
    size: ['', Validators.required],
    color: ['', Validators.required],
    quantity: [1, [Validators.required, Validators.min(1), Validators.max(10)]],
  });

  choose(control: 'size' | 'color', value: string): void {
    this.form.controls[control].setValue(value);
    this.added.set(false);
  }

  changeQuantity(delta: number): void {
    const next = this.form.controls.quantity.value + delta;
    if (next >= 1 && next <= 10) {
      this.form.controls.quantity.setValue(next);
    }
  }

  addToCart(): void {
    const product = this.product();
    if (!product) return;

    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    if (!this.auth.isLoggedIn()) {
      this.router.navigate(['/auth'], { queryParams: { returnUrl: this.router.url } });
      return;
    }

    const { size, color, quantity } = this.form.getRawValue();
    this.cart.add({ productId: product.id, size, color, quantity });
    this.added.set(true);
  }
}