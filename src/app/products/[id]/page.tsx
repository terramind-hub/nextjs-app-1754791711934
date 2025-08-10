import { notFound } from 'next/navigation';
import ProductDetail from '@/components/ProductDetail';
import { products } from '@/lib/data';

interface ProductDetailPageProps {
  params: {
    id: string;
  };
}

export default function ProductDetailPage({ params }: ProductDetailPageProps) {
  const product = products.find(p => p.id === params.id);

  if (!product) {
    notFound();
  }

  const handleAddToCart = (productId: string, quantity: number) => {
    // This will be handled by the ProductDetail component
    // which will use the CartProvider context
    console.log(`Adding ${quantity} of product ${productId} to cart`);
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <ProductDetail 
        product={product} 
        onAddToCart={handleAddToCart}
      />
    </div>
  );
}