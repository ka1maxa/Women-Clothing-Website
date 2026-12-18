import { Product } from '../models/product.model';

const img = (name: string) => `/images/${name}.jpg`;

const BLACK = '#0C0C0C';
const SKY = '#7DB9E8';
const SAGE = '#748C70';
const OLIVE = '#8B9A1B';
const RUST = '#C8702A';
const NAVY = '#1B3A8C';

const DESCRIPTION =
  'Versatile and universally flattering, our wrap blouse can be tied, draped, snapped and wrapped multiple ways.';

export const PRODUCTS_SEED: Product[] = [
  {
    id: 1, name: 'Chill Wrap Top', subtitle: 'Turn It Up Top', price: 160, category: 'Tops',
    image: img('chill-wrap-top'), colors: ['Olive'], swatches: [OLIVE],
    sizes: ['XS', 'S', 'M', 'L', 'XL'], description: DESCRIPTION, isNew: false,
  },
  {
    id: 2, name: 'Essential T-Shirt', subtitle: 'Turn It Up T-Shirt', price: 95, category: 'T-Shirts',
    image: img('essential-tshirt'), colors: ['Black', 'Sky', 'Sage'], swatches: [BLACK, SKY, SAGE],
    sizes: ['XS', 'S', 'M', 'L', 'XL'], description: 'Everyday tee made from soft, certified organic cotton.', isNew: true,
  },
  {
    id: 3, name: 'Shirt Dress', subtitle: 'Turn It Up Dress', price: 245, category: 'Dresses',
    image: img('shirt-dress'), colors: ['Black', 'Sky', 'Sage'], swatches: [BLACK, SKY, SAGE],
    sizes: ['XS', 'S', 'M', 'L', 'XL'], description: 'A relaxed shirt dress with a flowing silhouette and a side slit.', isNew: false,
  },
  {
    id: 4, name: 'Rule Zip Jacket', subtitle: 'Turn It Up Jacket', price: 199, category: 'Jackets',
    image: img('rule-zip-jacket'), colors: ['Olive', 'Rust'], swatches: [OLIVE, RUST],
    sizes: ['XS', 'S', 'M', 'L', 'XL'], description: 'A lightweight zip jacket with a clean, tailored fit.', isNew: false,
  },
  {
    id: 5, name: 'New Age Linen', subtitle: 'Turn It Up Pants', price: 180, category: 'Pants',
    image: img('new-age-linen'), colors: ['Black', 'Navy', 'Sage'], swatches: [BLACK, NAVY, SAGE],
    sizes: ['XS', 'S', 'M', 'L', 'XL'], description: 'High waist linen pants with pleats and a relaxed leg.', isNew: false,
  },
  {
    id: 6, name: 'Boss Pullover', subtitle: 'Turn It Up Pullover', price: 280, category: 'Knitwear',
    image: img('boss-pullover'), colors: ['Black', 'Sage'], swatches: [BLACK, SAGE],
    sizes: ['XS', 'S', 'M', 'L', 'XL'], description: 'A soft ribbed V-neck pullover for everyday layering.', isNew: true,
  },
];