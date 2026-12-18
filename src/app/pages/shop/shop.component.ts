import { Component, computed, inject, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { MatIconModule } from '@angular/material/icon';
import { map } from 'rxjs';
import { ProductService } from '../../core/services/product.service';
import { ProductCardComponent } from '../../shared/components/product-card/product-card.component';
import { HighlightDirective } from '../../shared/directives/highlight.directive';
import { AutofocusDirective } from '../../shared/directives/autofocus.directive';

type GroupKey = 'size' | 'color' | 'collection' | 'fabric';
type FilterKey = GroupKey | 'sort';
type SortKey = 'featured' | 'best' | 'low' | 'high';

interface Option {
  value: string;
  label: string;
  swatch?: string;
}

interface FilterGroup {
  key: FilterKey;
  title: string;
  options: Option[];
}

// Load More shows this many products at a time
const PAGE_SIZE = 4;

@Component({
  selector: 'app-shop',
  imports: [
    ReactiveFormsModule,
    RouterLink,
    MatIconModule,
    ProductCardComponent,
    HighlightDirective,
    AutofocusDirective,
  ],
  templateUrl: './shop.component.html',
  styleUrl: './shop.component.scss',
})
export class ShopComponent {
  private productService = inject(ProductService);
  private route = inject(ActivatedRoute);

  readonly products = this.productService.getAll();

  readonly groups: FilterGroup[] = [
    {
      key: 'sort',
      title: 'Sort By',
      options: [
        { value: 'featured', label: 'Featured' },
        { value: 'best', label: 'Best Seller' },
        { value: 'low', label: 'Price: Low To High' },
        { value: 'high', label: 'Price: High To Low' },
      ],
    },
    {
      key: 'size',
      title: 'Size',
      options: [
        { value: 'XS', label: 'XS / US (0-4)' },
        { value: 'S', label: 'S / US (4-6)' },
        { value: 'M', label: 'M / US (6-10)' },
        { value: 'L', label: 'L / US (10-14)' },
        { value: 'XL', label: 'XL / US (12-16)' },
      ],
    },
    {
      key: 'color',
      title: 'Color',
      options: [
        { value: 'Black', label: 'Black', swatch: '#0C0C0C' },
        { value: 'Red', label: 'Red', swatch: '#C00000' },
        { value: 'Green', label: 'Green', swatch: '#748C70' },
        { value: 'Yellow', label: 'Yellow', swatch: '#8B9A1B' },
        { value: 'Dark Blue', label: 'Dark Blue', swatch: '#1B3A8C' },
        { value: 'Purple', label: 'Purple', swatch: '#C9A0DC' },
        { value: 'Pink', label: 'Pink', swatch: '#D6338A' },
        { value: 'Light Blue', label: 'Light Blue', swatch: '#7DB9E8' },
        { value: 'Orange', label: 'Orange', swatch: '#C8702A' },
        { value: 'White', label: 'White', swatch: '#FFFFFF' },
      ],
    },
    {
      key: 'collection',
      title: 'Collection',
      options: [
        { value: 'In Stock', label: 'In Stock' },
        { value: 'Out Of Stock', label: 'Out Of Stock' },
      ],
    },
    {
      key: 'fabric',
      title: 'Fabric',
      options: ['Cotton', 'Linen', 'Wool', 'Silk', 'Cashmere'].map(f => ({ value: f, label: f })),
    },
  ];

  readonly sort = signal<SortKey>('featured');
  readonly selected = signal<Record<GroupKey, string[]>>({
    size: [],
    color: [],
    collection: [],
    fabric: [],
  });

  // all filter groups start open; use [] to start with all of them closed
  readonly open = signal<FilterKey[]>(['sort', 'size', 'color', 'collection', 'fabric']);
  readonly limit = signal(PAGE_SIZE);

  readonly searchOpen = toSignal(
    this.route.queryParamMap.pipe(map(params => params.has('search'))),
    { initialValue: false }
  );
  readonly search = new FormControl('', { nonNullable: true });
  private searchText = toSignal(this.search.valueChanges, { initialValue: '' });

  readonly filtered = computed(() => {
    const s = this.selected();
    const text = this.searchText().trim().toLowerCase();

    const list = this.products.filter(
      p =>
        (!s.size.length || p.sizes.some(x => s.size.includes(x))) &&
        (!s.color.length || p.colors.some(x => s.color.includes(x))) &&
        (!s.collection.length || s.collection.includes(p.inStock ? 'In Stock' : 'Out Of Stock')) &&
        (!s.fabric.length || s.fabric.includes(p.fabric)) &&
        (!text || p.name.toLowerCase().includes(text) || p.subtitle.toLowerCase().includes(text))
    );

    switch (this.sort()) {
      case 'best':
        return [...list].sort((a, b) => b.sold - a.sold);
      case 'low':
        return [...list].sort((a, b) => a.price - b.price);
      case 'high':
        return [...list].sort((a, b) => b.price - a.price);
      default:
        return list;
    }
  });

  readonly visible = computed(() => this.filtered().slice(0, this.limit()));

  readonly chips = computed(() => {
    const chips: { key: FilterKey; value: string; label: string }[] = [];
    if (this.sort() !== 'featured') {
      chips.push({ key: 'sort', value: this.sort(), label: this.labelOf('sort', this.sort()) });
    }
    const s = this.selected();
    for (const key of ['size', 'color', 'collection', 'fabric'] as GroupKey[]) {
      for (const value of s[key]) {
        chips.push({ key, value, label: this.labelOf(key, value) });
      }
    }
    return chips;
  });

  isOpen(key: FilterKey): boolean {
    return this.open().includes(key);
  }

  toggleOpen(key: FilterKey): void {
    this.open.update(list => (list.includes(key) ? list.filter(k => k !== key) : [...list, key]));
  }

  isSelected(key: FilterKey, value: string): boolean {
    return key === 'sort' ? this.sort() === value : this.selected()[key].includes(value);
  }

  toggle(key: FilterKey, value: string): void {
    this.limit.set(PAGE_SIZE);

    if (key === 'sort') {
      this.sort.set(this.sort() === value ? 'featured' : (value as SortKey));
      return;
    }

    this.selected.update(s => ({
      ...s,
      [key]: s[key].includes(value) ? s[key].filter(v => v !== value) : [...s[key], value],
    }));
  }

  clearAll(): void {
    this.sort.set('featured');
    this.selected.set({ size: [], color: [], collection: [], fabric: [] });
    this.limit.set(PAGE_SIZE);
  }

  loadMore(): void {
    this.limit.update(n => n + PAGE_SIZE);
  }

  private labelOf(key: FilterKey, value: string): string {
    return this.groups.find(g => g.key === key)?.options.find(o => o.value === value)?.label ?? value;
  }
}