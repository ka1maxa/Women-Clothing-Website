export interface Product {
  id: number;
  name: string;
  detailName?: string;
  subtitle: string;
  price: number;
  category: string;
  image: string;
  detailImage?: string;
  gallery?: string[];
  colors: string[];
  swatches: string[];
  sizes: string[];
  fabric: string;
  inStock: boolean;
  sold: number;
  description: string;
  isNew: boolean;
}