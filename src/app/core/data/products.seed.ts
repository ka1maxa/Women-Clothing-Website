import { Product } from '../models/product.model';

const img = (name: string) => `/images/${name}.jpg`;


const BLACK = '#0C0C0C';
const SKY = '#7DB9E8';
const SAGE = '#748C70';
const OLIVE = '#8B9A1B';
const RUST = '#C8702A';
const RED = '#C00000';
const WHITE = '#FFFFFF';  
const NAVY = '#1B3A8C';

const SIZES = ['XS', 'S', 'M', 'L', 'XL'];

export const PRODUCTS_SEED: Product[] = [
  {
    id: 1, name: 'Chill Wrap Top', detailName: 'Wrap Top', subtitle: 'Turn It Up Top', price: 160, category: 'Top + Blouses',
    image: img('chill-wrap-top'),
    detailImage: img('chill-wrap-top'),
    gallery: [img('chill-wrap-top'), img('chill-wrap-top'), img('chill-wrap-top'), img('chill-wrap-top')],
    colors: ['Red', 'White'], swatches: [RED, WHITE], sizes: SIZES,
    fabric: 'Silk', inStock: true, sold: 120, isNew: false,
    description: 'Versatile and universally flattering, our wrap blouse can be tied, draped, snapped and wrapped multiple ways.',
  },
  {
    id: 2, name: 'Essential T-Shirt', subtitle: 'Turn It Up T-Shirt', price: 95, category: 'T-Shirts',
    image: img('essential-tshirt'), colors: ['Black', 'Light Blue', 'Green'], swatches: [BLACK, SKY, SAGE], sizes: SIZES,
    fabric: 'Cotton', inStock: true, sold: 340, isNew: true,
    description: 'Everyday tee made from soft, certified organic cotton.',
  },
  {
    id: 3, name: 'Shirt Dress', subtitle: 'Turn It Up Dress', price: 245, category: 'Dresses',
    image: img('shirt-dress'), colors: ['Black', 'Light Blue', 'Green'], swatches: [BLACK, SKY, SAGE], sizes: SIZES,
    fabric: 'Linen', inStock: true, sold: 210, isNew: false,
    description: 'A relaxed shirt dress with a flowing silhouette and a side slit.',
  },
  {
    id: 4, name: 'Rule Zip Jacket', subtitle: 'Turn It Up Jacket', price: 199, category: 'Jackets',
    image: img('rule-zip-jacket'), colors: ['Yellow', 'Orange'], swatches: [OLIVE, RUST], sizes: SIZES,
    fabric: 'Wool', inStock: true, sold: 90, isNew: false,
    description: 'A lightweight zip jacket with a clean, tailored fit.',
  },
  {
    id: 5, name: 'New Age Linen', subtitle: 'Turn It Up Pants', price: 180, category: 'Pants',
    image: img('new-age-linen'), colors: ['Black', 'Dark Blue', 'Green'], swatches: [BLACK, NAVY, SAGE], sizes: SIZES,
    fabric: 'Linen', inStock: false, sold: 150, isNew: false,
    description: 'High waist linen pants with pleats and a relaxed leg.',
  },
  {
    id: 6, name: 'Boss Pullover', subtitle: 'Turn It Up Pullover', price: 280, category: 'Knitwear',
    image: img('boss-pullover'), colors: ['Black', 'Green'], swatches: [BLACK, SAGE], sizes: SIZES,
    fabric: 'Cashmere', inStock: true, sold: 260, isNew: true,
    description: 'A soft ribbed V-neck pullover for everyday layering.',
  },
  {
    id: 7, name: 'Casual Wild Leg', subtitle: 'Turn It Up Pants', price: 130, category: 'Pants',
    image: img('casual-wild-leg'), colors: ['Black', 'Green'], swatches: [BLACK, SAGE], sizes: SIZES,
    fabric: 'Cotton', inStock: true, sold: 180, isNew: false,
    description: 'Wide leg pants with a comfortable high waist and a relaxed fit.',
  },
  {
    id: 8, name: 'Essential Dress', subtitle: 'Turn It Up Dress', price: 195, category: 'Plus Size',
    image: img('essential-dress'), colors: ['Black', 'Green'], swatches: [BLACK, SAGE], sizes: ['1X', '2X', '3X'],
    fabric: 'Cotton', inStock: true, sold: 95, isNew: false,
    description: 'A dress that embodies success. Our best-selling dress designed to be fitted through the body.',
  },
];