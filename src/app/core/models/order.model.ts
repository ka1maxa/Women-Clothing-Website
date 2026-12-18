import { CartItem } from './cart-item.model';

export interface OrderAddress {
  firstName: string;
  lastName: string;
  address: string;
  city: string;
  country: string;
  zip: string;
  phone: string;
  email: string;
}

export interface Order {
  id: number;
  userId: number;
  date: string;
  items: CartItem[];
  total: number;
  address: OrderAddress;
  paymentMethod: string;
}