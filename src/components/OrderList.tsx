'use client';

import React from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Order } from '@/types/order';
import { cn } from '@/lib/utils';

interface OrderListProps {
  orders?: Order[];
  onViewOrder?: (orderId: string) => void;
}

export default function OrderList({ 
  orders = [], 
  onViewOrder = () => {} 
}: OrderListProps) {
  // Handle empty orders list
  if (orders.length === 0) {
    return (
      <div className="text-center py-12">
        <h3 className="text-lg font-medium text-gray-900 dark:text-gray-100 mb-2">
          No orders found
        </h3>
        <p className="text-gray-500 dark:text-gray-400 mb-6">
          You haven't placed any orders yet.
        </p>
        <Link href="/products">
          <Button>Start Shopping</Button>
        </Link>
      </div>
    );
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(amount);
  };

  const getStatusColor = (status: string) => {
    switch (status.toLowerCase()) {
      case 'pending':
        return 'text-yellow-600 bg-yellow-50 dark:text-yellow-400 dark:bg-yellow-900/20';
      case 'processing':
        return 'text-blue-600 bg-blue-50 dark:text-blue-400 dark:bg-blue-900/20';
      case 'shipped':
        return 'text-purple-600 bg-purple-50 dark:text-purple-400 dark:bg-purple-900/20';
      case 'delivered':
        return 'text-green-600 bg-green-50 dark:text-green-400 dark:bg-green-900/20';
      case 'cancelled':
        return 'text-red-600 bg-red-50 dark:text-red-400 dark:bg-red-900/20';
      default:
        return 'text-gray-600 bg-gray-50 dark:text-gray-400 dark:bg-gray-900/20';
    }
  };

  return (
    <div className="space-y-4">
      <div className="grid gap-4 md:gap-6">
        {orders.map((order) => (
          <Card key={order.id} className="hover:shadow-md transition-shadow">
            <CardHeader className="pb-3">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                <CardTitle className="text-lg">
                  Order #{order.id}
                </CardTitle>
                <span
                  className={cn(
                    'inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium capitalize w-fit',
                    getStatusColor(order.status)
                  )}
                >
                  {order.status}
                </span>
              </div>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
                <div>
                  <p className="text-sm text-gray-500 dark:text-gray-400">Date</p>
                  <p className="font-medium">{formatDate(order.createdAt)}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500 dark:text-gray-400">Total</p>
                  <p className="font-medium">{formatCurrency(order.total)}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500 dark:text-gray-400">Items</p>
                  <p className="font-medium">{order.items.length} item{order.items.length !== 1 ? 's' : ''}</p>
                </div>
                <div className="sm:col-span-2 lg:col-span-1">
                  <p className="text-sm text-gray-500 dark:text-gray-400">Shipping</p>
                  <p className="font-medium truncate">{order.shippingAddress.street}</p>
                </div>
              </div>
              
              {/* Order items preview */}
              <div className="mb-4">
                <p className="text-sm text-gray-500 dark:text-gray-400 mb-2">Items</p>
                <div className="space-y-1">
                  {order.items.slice(0, 3).map((item, index) => (
                    <div key={index} className="flex justify-between text-sm">
                      <span className="truncate mr-2">{item.name}</span>
                      <span className="text-gray-500 dark:text-gray-400 whitespace-nowrap">
                        {item.quantity}x {formatCurrency(item.price)}
                      </span>
                    </div>
                  ))}
                  {order.items.length > 3 && (
                    <p className="text-sm text-gray-500 dark:text-gray-400">
                      +{order.items.length - 3} more item{order.items.length - 3 !== 1 ? 's' : ''}
                    </p>
                  )}
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-2">
                <Link href={`/orders/${order.id}`} className="flex-1">
                  <Button 
                    variant="outline" 
                    className="w-full"
                    onClick={() => onViewOrder(order.id)}
                  >
                    View Details
                  </Button>
                </Link>
                {order.status === 'delivered' && (
                  <Button variant="outline" className="flex-1">
                    Reorder
                  </Button>
                )}
                {(order.status === 'pending' || order.status === 'processing') && (
                  <Button variant="outline" className="flex-1">
                    Track Order
                  </Button>
                )}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}