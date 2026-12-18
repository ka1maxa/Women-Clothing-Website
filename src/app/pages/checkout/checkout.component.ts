import { Component, computed, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { CartService } from '../../core/services/cart.service';
import { ProductService } from '../../core/services/product.service';
import { AuthService } from '../../core/services/auth.service';
import { OrderService } from '../../core/services/order.service';
import { Order } from '../../core/models/order.model';

@Component({
  selector: 'app-checkout',
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './checkout.component.html',
  styleUrl: './checkout.component.scss',
})
export class CheckoutComponent {
  private fb = inject(FormBuilder);
  private cart = inject(CartService);
  private productService = inject(ProductService);
  private auth = inject(AuthService);
  private orders = inject(OrderService);

  readonly methods = ['Visa', 'Mastercard', 'Amex'];

  readonly fields = [
    { name: 'firstName', placeholder: 'First name', error: 'Enter your first name' },
    { name: 'lastName', placeholder: 'Last name', error: 'Enter your last name' },
    { name: 'address', placeholder: 'Address', error: 'Enter your address' },
    { name: 'city', placeholder: 'City', error: 'Enter your city' },
    { name: 'country', placeholder: 'Country', error: 'Enter your country' },
    { name: 'zip', placeholder: 'Postal code', error: 'Postal code must be 4-6 digits' },
    { name: 'phone', placeholder: 'Phone (+995...)', error: 'Enter a valid phone number' },
    { name: 'email', placeholder: 'Email', error: 'Enter a valid email address' },
  ];

  readonly form = this.fb.nonNullable.group({
    address: this.fb.nonNullable.group({
      firstName: ['', [Validators.required, Validators.minLength(2)]],
      lastName: ['', [Validators.required, Validators.minLength(2)]],
      address: ['', [Validators.required, Validators.minLength(5)]],
      city: ['', Validators.required],
      country: ['', Validators.required],
      zip: ['', [Validators.required, Validators.pattern(/^\d{4,6}$/)]],
      phone: ['', [Validators.required, Validators.pattern(/^\+?\d{9,15}$/)]],
      email: [this.auth.user()?.email ?? '', [Validators.required, Validators.email]],
    }),
    payment: this.fb.nonNullable.group({
      method: ['', Validators.required],
      cardNumber: ['', [Validators.required, Validators.pattern(/^(\d{4} ?){3}\d{4}$/)]],
      expiryMonth: ['', [Validators.required, Validators.pattern(/^(0?[1-9]|1[0-2])$/)]],
      expiryYear: ['', [Validators.required, Validators.pattern(/^20(2[6-9]|3\d|4[0-5])$/)]],
      securityCode: ['', [Validators.required, Validators.pattern(/^\d{3,4}$/)]],
    }),
  });

  readonly total = computed(() =>
    this.cart.all().reduce((sum, item) => {
      const product = this.productService.getById(item.productId);
      return sum + (product ? product.price * item.quantity : 0);
    }, 0)
  );

  readonly hasItems = computed(() => this.cart.all().length > 0);
  readonly placedOrder = signal<Order | null>(null);

  show(path: string): boolean {
    const control = this.form.get(path);
    return !!control && control.touched && control.invalid;
  }

  selectMethod(method: string): void {
    this.form.controls.payment.controls.method.setValue(method);
  }

  submit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const user = this.auth.user();
    if (!user || !this.hasItems()) return;

    const { address, payment } = this.form.getRawValue();

    const order = this.orders.add({
      userId: user.id,
      items: this.cart.all(),
      total: this.total(),
      address,
      paymentMethod: payment.method,
    });

    this.cart.clear();
    this.placedOrder.set(order);
  }
}