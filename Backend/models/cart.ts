import { Product } from './product';

export interface CartItem {
  productId: string;
  quantity: number;
}

export interface Cart {
  userId: string;
  items: CartItem[];
}

export interface CartWithProducts {
  userId: string;
  items: (CartItem & { product?: Product })[];
}