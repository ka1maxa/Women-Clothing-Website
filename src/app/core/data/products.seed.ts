import { Product } from '../models/product.model';

const img = (n: number) => `https://picsum.photos/seed/modimal${n}/392/540`;

export const PRODUCTS_SEED: Product[] = [
  { id: 1, name: 'Wrap Top', price: 68, category: 'Tops', image: img(1), colors: ['Ivory', 'Sage'], sizes: ['XS', 'S', 'M', 'L'], description: 'Versatile and universally flattering, our wrap blouse can be tied, draped, snapped and wrapped multiple ways.' },
  { id: 2, name: 'High Waist Trousers', price: 89, category: 'Pants', image: img(2), colors: ['Black', 'Sand'], sizes: ['S', 'M', 'L', 'XL'], description: 'Tailored high waist trousers with a relaxed straight leg.' },
  { id: 3, name: 'Linen Shirt', price: 65, category: 'Shirts', image: img(3), colors: ['White', 'Sage'], sizes: ['S', 'M', 'L', 'XL'], description: 'Breathable linen shirt made from sustainably sourced flax.' },
  { id: 4, name: 'Summer Dress', price: 120, category: 'Dresses', image: img(4), colors: ['Sage', 'Black'], sizes: ['XS', 'S', 'M'], description: 'Lightweight midi dress with a flowing silhouette.' },
  { id: 5, name: 'Plus Size Cardigan', price: 99, category: 'Plus Size', image: img(5), colors: ['Oat', 'Charcoal'], sizes: ['XL', '2XL', '3XL'], description: 'Soft knit cardigan designed for comfort and layering.' },
  { id: 6, name: 'Silk Blouse', price: 135, category: 'Tops', image: img(6), colors: ['Ivory', 'Black'], sizes: ['XS', 'S', 'M', 'L'], description: 'Organic silk blouse with a lustrous finish.' },
  { id: 7, name: 'Cashmere Sweater', price: 210, category: 'Knitwear', image: img(7), colors: ['Camel', 'Grey'], sizes: ['S', 'M', 'L'], description: 'Good Cashmere Standard certified sweater.' },
  { id: 8, name: 'Wide Leg Pants', price: 95, category: 'Pants', image: img(8), colors: ['Black', 'Stone'], sizes: ['S', 'M', 'L', 'XL'], description: 'Wide leg pants with an elastic back waist for all-day comfort.' },
  { id: 9, name: 'Plus Size Dress', price: 130, category: 'Plus Size', image: img(9), colors: ['Sage', 'Navy'], sizes: ['XL', '2XL', '3XL'], description: 'Flattering wrap dress cut for a fuller figure.' },
  { id: 10, name: 'Cotton Tee', price: 35, category: 'Tops', image: img(10), colors: ['White', 'Black', 'Sage'], sizes: ['XS', 'S', 'M', 'L', 'XL'], description: 'Everyday tee made from certified organic cotton.' },
];