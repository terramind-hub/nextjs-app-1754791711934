import { notFound } from 'next/navigation';
import OrderDetail from '@/components/OrderDetail';
import { orders, products } from '@/lib/data';

interface OrderDetailPageProps {
  params: {
    id: string;
  };
}

export default function OrderDetailPage({ params }: OrderDetailPageProps) {
  const orderId = params.id;
  
  // Find the order by ID
  const order = orders.find(o => o.id === orderId);
  
  if (!order) {
    notFound();
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <OrderDetail order={order} products={products} />
    </div>
  );
}