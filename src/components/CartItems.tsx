'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Minus, Plus, Trash2 } from 'lucide-react';
import { CartItem } from '@/types/cart';
import { cn } from '@/lib/utils';

interface CartItemsProps {
  items?: CartItem[];
  onUpdate?: (id: string, quantity: number) => void;
  onRemove?: (id: string) => void;
}

export default function CartItems({ 
  items = [], 
  onUpdate = () => {}, 
  onRemove = () => {} 
}: CartItemsProps) {
  const [quantities, setQuantities] = useState<Record<string, number>>({});

  const handleQuantityChange = (id: string, newQuantity: number) => {
    // Validate quantity (must be positive integer)
    const validQuantity = Math.max(1, Math.floor(newQuantity));
    setQuantities(prev => ({ ...prev, [id]: validQuantity }));
    
    if (typeof onUpdate === 'function') {
      onUpdate(id, validQuantity);
    }
  };

  const handleQuantityInputChange = (id: string, value: string) => {
    const numValue = parseInt(value) || 1;
    handleQuantityChange(id, numValue);
  };

  const incrementQuantity = (id: string, currentQuantity: number) => {
    handleQuantityChange(id, currentQuantity + 1);
  };

  const decrementQuantity = (id: string, currentQuantity: number) => {
    if (currentQuantity > 1) {
      handleQuantityChange(id, currentQuantity - 1);
    }
  };

  const handleRemove = (id: string) => {
    if (typeof onRemove === 'function') {
      onRemove(id);
    }
  };

  const getItemQuantity = (item: CartItem) => {
    return quantities[item.id] ?? item.quantity ?? 1;
  };

  if (!items || items.length === 0) {
    return (
      <div className="text-center py-8">
        <p className="text-muted-foreground">Your cart is empty</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {items.map((item) => {
        const currentQuantity = getItemQuantity(item);
        const itemTotal = (item.price || 0) * currentQuantity;

        return (
          <div
            key={item.id}
            className="flex items-center gap-4 p-4 border rounded-lg bg-card"
          >
            {/* Product Image */}
            <div className="w-16 h-16 bg-muted rounded-md flex-shrink-0">
              {item.image ? (
                <img
                  src={item.image}
                  alt={item.name || 'Product'}
                  className="w-full h-full object-cover rounded-md"
                />
              ) : (
                <div className="w-full h-full bg-muted rounded-md" />
              )}
            </div>

            {/* Product Info */}
            <div className="flex-1 min-w-0">
              <h3 className="font-medium truncate">{item.name || 'Product'}</h3>
              <p className="text-sm text-muted-foreground">
                ${(item.price || 0).toFixed(2)} each
              </p>
            </div>

            {/* Quantity Controls */}
            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                size="icon"
                className="h-8 w-8"
                onClick={() => decrementQuantity(item.id, currentQuantity)}
                disabled={currentQuantity <= 1}
              >
                <Minus className="h-3 w-3" />
              </Button>
              
              <Input
                type="number"
                min="1"
                value={currentQuantity}
                onChange={(e) => handleQuantityInputChange(item.id, e.target.value)}
                className="w-16 h-8 text-center"
              />
              
              <Button
                variant="outline"
                size="icon"
                className="h-8 w-8"
                onClick={() => incrementQuantity(item.id, currentQuantity)}
              >
                <Plus className="h-3 w-3" />
              </Button>
            </div>

            {/* Item Total */}
            <div className="text-right min-w-0">
              <p className="font-medium">${itemTotal.toFixed(2)}</p>
            </div>

            {/* Remove Button */}
            <Button
              variant="ghost"
              size="icon"
              className="h-8 w-8 text-destructive hover:text-destructive"
              onClick={() => handleRemove(item.id)}
            >
              <Trash2 className="h-4 w-4" />
            </Button>
          </div>
        );
      })}
    </div>
  );
}