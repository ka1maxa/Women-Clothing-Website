import { Component, computed, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { ProductService } from '../../core/services/product.service';
import { ProductCardComponent } from '../../shared/components/product-card/product-card.component';
import { HighlightDirective } from '../../shared/directives/highlight.directive';
import { AutofocusDirective } from '../../shared/directives/autofocus.directive';
@Component({
  selector: 'app-shop',
  imports: [ReactiveFormsModule, ProductCardComponent, HighlightDirective, AutofocusDirective],
  templateUrl: './shop.component.html',
  styleUrl: './shop.component.scss',
})
export class ShopComponent {
  private productService = inject(ProductService);

  readonly products = this.productService.getAll();
  readonly categories = ['All', ...this.productService.getCategories()];

  readonly search = new FormControl('', { nonNullable: true });
  readonly category = new FormControl('All', { nonNullable: true });

  private searchValue = toSignal(this.search.valueChanges, { initialValue: '' });
  private categoryValue = toSignal(this.category.valueChanges, { initialValue: 'All' });

  readonly filtered = computed(() => {
    const text = this.searchValue().trim().toLowerCase();
    const cat = this.categoryValue();
    return this.products.filter(
      p =>
        (cat === 'All' || p.category === cat) &&
        p.name.toLowerCase().includes(text)
    );
  });
}