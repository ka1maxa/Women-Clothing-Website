import { Component, computed, effect, inject, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { MatIconModule } from '@angular/material/icon';
import { map } from 'rxjs';
import { ProductService } from '../../core/services/product.service';
import { CartService } from '../../core/services/cart.service';
import { AuthService } from '../../core/services/auth.service';
import { FavouritesService } from '../../core/services/favourites.service';
import { ProductCardComponent } from '../../shared/components/product-card/product-card.component';

interface AccordionItem {
  key: string;
  title: string;
  lines: string[];
}

const FABRIC_TEXT: Record<string, string> = {
  Silk: 'This material is our signature high-stretch fabric that drapes like silk and is soft to the touch. Silk is OEKO-TEX® certified and made in Italy in a mill 100% powered by renewable energy (solar and biomass).',
};

@Component({
  selector: 'app-product-details',
  imports: [ReactiveFormsModule, RouterLink, MatIconModule, ProductCardComponent],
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

  readonly tags = ['Quick Dry', 'Chemical Free', 'Machine Washable'];

  readonly sizeGuide = [
    { size: 'XS', us: '0-4' },
    { size: 'S', us: '4-6' },
    { size: 'M', us: '6-10' },
    { size: 'L', us: '10-14' },
    { size: 'XL', us: '12-16' },
  ];

  private id = toSignal(
    this.route.paramMap.pipe(map(params => Number(params.get('id')))),
    { initialValue: 0 }
  );

  readonly product = computed(() => this.productService.getById(this.id()));
  readonly activeImage = signal<string | null>(null);
  readonly openItems = signal<string[]>(['care', 'shipping']);
  readonly showGuide = signal(false);
  readonly added = signal(false);

  readonly form = this.fb.nonNullable.group({
    color: ['', Validators.required],
    size: ['', Validators.required],
  });

  readonly gallery = computed(() => this.product()?.gallery ?? []);

  readonly mainImage = computed(() => {
    const p = this.product();
    if (!p) return '';
    const active = this.activeImage();
    return active && this.gallery().includes(active) ? active : (p.detailImage ?? p.image);
  });

  readonly related = computed(() =>
    this.productService
      .getAll()
      .filter(p => p.id !== this.id())
      .slice(0, 3)
  );

  readonly fabricText = computed(() => {
    const fabric = this.product()?.fabric ?? '';
    return (
      FABRIC_TEXT[fabric] ??
      `${fabric} is carefully sourced, soft to the touch and made to last, in a mill powered by renewable energy.`
    );
  });

  readonly accordion = computed<AccordionItem[]>(() => [
    {
      key: 'fitting',
      title: 'Fitting',
      lines: ['Relaxed fit, true to size.', 'The model is 5\'9" and wears a size S.'],
    },
    {
      key: 'care',
      title: 'Fabric & Care',
      lines: [
        'Fabric: Tailored stretch,',
        'Made in Italy 62% nylon, 38% elastane, 100% vegan materials',
        'Care:',
        'Cold machine wash, line dry',
        'Do not tumble dry or dry clean, do not use bleach or fabric softener',
      ],
    },
    {
      key: 'detail',
      title: 'Product Detail',
      lines: [this.product()?.description ?? ''],
    },
    {
      key: 'shipping',
      title: 'Shipping And Return',
      lines: [
        'Shipping:',
        'Is free on US, Canada orders are $175',
        'Returns:',
        'Unwashed, unworn items are eligible for returns or exchanges within 30 days of purchase. Final sale items are not eligible for returns or exchanges.',
      ],
    },
  ]);

  constructor() {
    // a new product (for example from "You May Also Like") starts with a clean form
    effect(() => {
      this.id();
      this.form.reset();
      this.activeImage.set(null);
      this.added.set(false);
      this.showGuide.set(false);
    });
  }

  isOpen(key: string): boolean {
    return this.openItems().includes(key);
  }

  toggleItem(key: string): void {
    this.openItems.update(list => (list.includes(key) ? list.filter(k => k !== key) : [...list, key]));
  }

  chooseColor(color: string): void {
    this.form.controls.color.setValue(color);
    this.added.set(false);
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

    const { size, color } = this.form.getRawValue();
    this.cart.add({ productId: product.id, size, color, quantity: 1 });
    this.added.set(true);
  }
}