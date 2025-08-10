'use client';

import { useState } from 'react';
import ProductCard from '@/components/ProductCard';
import { useCart } from '@/hooks/useCart';
import { Product } from '@/types/product';

interface ProductGridProps {
  products?: Product[];
  showAddToCart?: boolean;
  onAddToCart?: (product: Product) => void;
}

export default function ProductGrid({ 
  products = [], 
  showAddToCart = true,
  onAddToCart = () => {}
}: ProductGridProps) {
  const { addToCart } = useCart();

  const handleAddToCart = (product: Product) => {
    if (typeof addToCart === 'function') {
      addToCart(product);
    }
    if (typeof onAddToCart === 'function') {
      onAddToCart(product);
    }
  };

  if (!products || products.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-16 text-center">
        <div className="text-gray-500 text-lg mb-2">No products found</div>
        <div className="text-gray-400 text-sm">Try adjusting your filters or check back later</div>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
      {products.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
          onAddToCart={handleAddToCart}
          showAddToCart={showAddToCart}
        />
      ))}
    </div>
  );
}