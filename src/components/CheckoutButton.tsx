'use client';

import React from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

interface CheckoutButtonProps {
  total: number;
  disabled?: boolean;
}

export default function CheckoutButton({ total, disabled = false }: CheckoutButtonProps) {
  const formatCurrency = (amount: number): string => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(amount);
  };

  const isDisabled = disabled || total === 0;

  if (isDisabled) {
    return (
      <Button 
        disabled 
        className={cn(
          "w-full py-3 text-lg font-semibold",
          "bg-gray-300 text-gray-500 cursor-not-allowed"
        )}
      >
        {total === 0 ? 'Cart is Empty' : 'Checkout Unavailable'}
      </Button>
    );
  }

  return (
    <Link href="/checkout" className="block w-full">
      <Button 
        className={cn(
          "w-full py-3 text-lg font-semibold",
          "bg-blue-600 hover:bg-blue-700 text-white",
          "transition-colors duration-200"
        )}
      >
        Proceed to Checkout • {formatCurrency(total)}
      </Button>
    </Link>
  );
}