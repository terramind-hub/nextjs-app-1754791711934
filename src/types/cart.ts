import { Product } from '@/types/product';

export interface CartItem {
  id: string;
  product: Product;
  quantity: number;
  selectedVariant?: {
    size?: string;
    color?: string;
    style?: string;
  };
  addedAt: Date;
}

export interface Cart {
  id: string;
  items: CartItem[];
  totalItems: number;
  totalPrice: number;
  currency: string;
  createdAt: Date;
  updatedAt: Date;
}