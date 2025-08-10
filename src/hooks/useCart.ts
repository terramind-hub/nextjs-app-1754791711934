'use client';

import { useContext } from 'react';
import { CartContext } from '@/components/CartProvider';
import type { CartItem, Cart } from '@/types/cart';

export function useCart() {
  const context = useContext(CartContext);
  
  if (!context) {
    // Return safe defaults when context is unavailable
    return {
      cart: { items: [], total: 0, itemCount: 0 } as Cart,
      addToCart: () => {},
      removeFromCart: () => {},
      updateQuantity: () => {},
      clearCart: () => {},
      getCartTotal: () => 0,
      getCartItemCount: () => 0,
      isInCart: () => false,
      getCartItem: () => undefined
    };
  }
  
  return context;
}