import Hero from '@/components/Hero';
import ProductGrid from '@/components/ProductGrid';
import { products } from '@/lib/data';

export default function HomePage() {
  // Filter products for featured items (first 8 products)
  const featuredProducts = products.slice(0, 8);

  return (
    <div className="min-h-screen">
      <Hero />
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
              Featured Products
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-300">
              Discover our most popular items
            </p>
          </div>
          <ProductGrid 
            products={featuredProducts} 
            showAddToCart={true}
          />
        </div>
      </section>
    </div>
  );
}