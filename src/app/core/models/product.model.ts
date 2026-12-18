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
  description: string;
  isNew: boolean;
}