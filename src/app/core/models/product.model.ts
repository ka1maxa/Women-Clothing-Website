export interface Product {
  id: number;
  name: string;
  subtitle: string;
  price: number;
  category: string;
  image: string;
  colors: string[];
  swatches: string[];
  sizes: string[];
  fabric: string;
  inStock: boolean;
  sold: number;
  description: string;
  isNew: boolean;
}