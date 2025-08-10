import { Product } from '@/types/product';
import { Order } from '@/types/order';
import { User } from '@/types/auth';

// Categories
export const categories = [
  { id: 'electronics', name: 'Electronics', slug: 'electronics' },
  { id: 'clothing', name: 'Clothing', slug: 'clothing' },
  { id: 'books', name: 'Books', slug: 'books' },
  { id: 'home', name: 'Home & Garden', slug: 'home' },
  { id: 'sports', name: 'Sports & Outdoors', slug: 'sports' },
  { id: 'beauty', name: 'Beauty & Personal Care', slug: 'beauty' },
  { id: 'toys', name: 'Toys & Games', slug: 'toys' },
  { id: 'automotive', name: 'Automotive', slug: 'automotive' }
];

// Products
export const products: Product[] = [
  {
    id: '1',
    name: 'Wireless Bluetooth Headphones',
    description: 'Premium noise-cancelling wireless headphones with 30-hour battery life and crystal-clear audio quality.',
    price: 199.99,
    originalPrice: 249.99,
    category: 'electronics',
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&h=500&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&h=500&fit=crop',
      'https://images.unsplash.com/photo-1484704849700-f032a568e944?w=500&h=500&fit=crop'
    ],
    inStock: true,
    stock: 25,
    rating: 4.5,
    reviewCount: 128,
    features: ['Noise Cancellation', '30-hour Battery', 'Wireless', 'Fast Charging'],
    brand: 'AudioTech',
    sku: 'AT-WBH-001'
  },
  {
    id: '2',
    name: 'Organic Cotton T-Shirt',
    description: 'Comfortable and sustainable organic cotton t-shirt available in multiple colors and sizes.',
    price: 29.99,
    originalPrice: 39.99,
    category: 'clothing',
    image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500&h=500&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500&h=500&fit=crop',
      'https://images.unsplash.com/photo-1583743814966-8936f37f4678?w=500&h=500&fit=crop'
    ],
    inStock: true,
    stock: 50,
    rating: 4.2,
    reviewCount: 89,
    features: ['Organic Cotton', 'Machine Washable', 'Multiple Colors', 'Sustainable'],
    brand: 'EcoWear',
    sku: 'EW-OCT-001'
  },
  {
    id: '3',
    name: 'JavaScript: The Definitive Guide',
    description: 'Comprehensive guide to JavaScript programming language, covering ES2020 and beyond.',
    price: 49.99,
    originalPrice: 59.99,
    category: 'books',
    image: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=500&h=500&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=500&h=500&fit=crop'
    ],
    inStock: true,
    stock: 15,
    rating: 4.8,
    reviewCount: 234,
    features: ['ES2020+', '1000+ Pages', 'Code Examples', 'Expert Author'],
    brand: "O'Reilly Media",
    sku: 'ORM-JS-DEF-7ED'
  },
  {
    id: '4',
    name: 'Smart Home Security Camera',
    description: '1080p HD wireless security camera with night vision, motion detection, and smartphone app control.',
    price: 89.99,
    originalPrice: 119.99,
    category: 'electronics',
    image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=500&h=500&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=500&h=500&fit=crop',
      'https://images.unsplash.com/photo-1586953208448-b95a79798f07?w=500&h=500&fit=crop'
    ],
    inStock: true,
    stock: 32,
    rating: 4.3,
    reviewCount: 156,
    features: ['1080p HD', 'Night Vision', 'Motion Detection', 'App Control'],
    brand: 'SecureHome',
    sku: 'SH-CAM-1080'
  },
  {
    id: '5',
    name: 'Yoga Mat Premium',
    description: 'Non-slip premium yoga mat with extra cushioning and eco-friendly materials.',
    price: 39.99,
    originalPrice: 49.99,
    category: 'sports',
    image: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=500&h=500&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=500&h=500&fit=crop',
      'https://images.unsplash.com/photo-1506629905607-d405872a5e0b?w=500&h=500&fit=crop'
    ],
    inStock: true,
    stock: 40,
    rating: 4.6,
    reviewCount: 92,
    features: ['Non-slip', 'Extra Cushioning', 'Eco-friendly', 'Portable'],
    brand: 'ZenFit',
    sku: 'ZF-YM-PREM'
  },
  {
    id: '6',
    name: 'Ceramic Plant Pot Set',
    description: 'Beautiful set of 3 ceramic plant pots with drainage holes and matching saucers.',
    price: 24.99,
    originalPrice: 34.99,
    category: 'home',
    image: 'https://images.unsplash.com/photo-1485955900006-10f4d324d411?w=500&h=500&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1485955900006-10f4d324d411?w=500&h=500&fit=crop',
      'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=500&h=500&fit=crop'
    ],
    inStock: true,
    stock: 28,
    rating: 4.4,
    reviewCount: 67,
    features: ['Set of 3', 'Drainage Holes', 'Matching Saucers', 'Ceramic'],
    brand: 'GreenThumb',
    sku: 'GT-CPP-SET3'
  },
  {
    id: '7',
    name: 'Moisturizing Face Cream',
    description: 'Hydrating face cream with hyaluronic acid and vitamin E for all skin types.',
    price: 34.99,
    originalPrice: 44.99,
    category: 'beauty',
    image: 'https://images.unsplash.com/photo-1556228720-195a672e8a03?w=500&h=500&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1556228720-195a672e8a03?w=500&h=500&fit=crop',
      'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=500&h=500&fit=crop'
    ],
    inStock: true,
    stock: 45,
    rating: 4.7,
    reviewCount: 203,
    features: ['Hyaluronic Acid', 'Vitamin E', 'All Skin Types', 'Dermatologist Tested'],
    brand: 'PureSkin',
    sku: 'PS-MFC-50ML'
  },
  {
    id: '8',
    name: 'Building Blocks Set',
    description: 'Creative building blocks set with 500 pieces for endless construction possibilities.',
    price: 59.99,
    originalPrice: 79.99,
    category: 'toys',
    image: 'https://images.unsplash.com/photo-1558060370-d644479cb6f7?w=500&h=500&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1558060370-d644479cb6f7?w=500&h=500&fit=crop',
      'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=500&h=500&fit=crop'
    ],
    inStock: true,
    stock: 22,
    rating: 4.9,
    reviewCount: 145,
    features: ['500 Pieces', 'Creative Play', 'Educational', 'Age 6+'],
    brand: 'BuildMaster',
    sku: 'BM-BB-500'
  }
];

// Users
export const users: User[] = [
  {
    id: '1',
    email: 'john.doe@example.com',
    name: 'John Doe',
    role: 'customer',
    createdAt: new Date('2023-01-15'),
    address: {
      street: '123 Main St',
      city: 'New York',
      state: 'NY',
      zipCode: '10001',
      country: 'USA'
    }
  },
  {
    id: '2',
    email: 'jane.smith@example.com',
    name: 'Jane Smith',
    role: 'customer',
    createdAt: new Date('2023-02-20'),
    address: {
      street: '456 Oak Ave',
      city: 'Los Angeles',
      state: 'CA',
      zipCode: '90210',
      country: 'USA'
    }
  },
  {
    id: '3',
    email: 'admin@example.com',
    name: 'Admin User',
    role: 'admin',
    createdAt: new Date('2022-12-01'),
    address: {
      street: '789 Admin Blvd',
      city: 'Seattle',
      state: 'WA',
      zipCode: '98101',
      country: 'USA'
    }
  }
];

// Orders
export const orders: Order[] = [
  {
    id: 'ORD-001',
    userId: '1',
    items: [
      {
        id: '1',
        productId: '1',
        name: 'Wireless Bluetooth Headphones',
        price: 199.99,
        quantity: 1,
        image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&h=500&fit=crop'
      },
      {
        id: '2',
        productId: '2',
        name: 'Organic Cotton T-Shirt',
        price: 29.99,
        quantity: 2,
        image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500&h=500&fit=crop'
      }
    ],
    total: 259.97,
    subtotal: 259.97,
    tax: 20.80,
    shipping: 0,
    status: 'delivered',
    createdAt: new Date('2024-01-15'),
    updatedAt: new Date('2024-01-20'),
    shippingAddress: {
      street: '123 Main St',
      city: 'New York',
      state: 'NY',
      zipCode: '10001',
      country: 'USA'
    },
    paymentMethod: 'credit_card',
    trackingNumber: 'TRK123456789'
  },
  {
    id: 'ORD-002',
    userId: '2',
    items: [
      {
        id: '3',
        productId: '3',
        name: 'JavaScript: The Definitive Guide',
        price: 49.99,
        quantity: 1,
        image: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=500&h=500&fit=crop'
      }
    ],
    total: 49.99,
    subtotal: 49.99,
    tax: 4.00,
    shipping: 5.99,
    status: 'processing',
    createdAt: new Date('2024-01-18'),
    updatedAt: new Date('2024-01-18'),
    shippingAddress: {
      street: '456 Oak Ave',
      city: 'Los Angeles',
      state: 'CA',
      zipCode: '90210',
      country: 'USA'
    },
    paymentMethod: 'paypal',
    trackingNumber: null
  },
  {
    id: 'ORD-003',
    userId: '1',
    items: [
      {
        id: '4',
        productId: '4',
        name: 'Smart Home Security Camera',
        price: 89.99,
        quantity: 1,
        image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=500&h=500&fit=crop'
      },
      {
        id: '5',
        productId: '5',
        name: 'Yoga Mat Premium',
        price: 39.99,
        quantity: 1,
        image: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=500&h=500&fit=crop'
      }
    ],
    total: 129.98,
    subtotal: 129.98,
    tax: 10.40,
    shipping: 0,
    status: 'shipped',
    createdAt: new Date('2024-01-20'),
    updatedAt: new Date('2024-01-22'),
    shippingAddress: {
      street: '123 Main St',
      city: 'New York',
      state: 'NY',
      zipCode: '10001',
      country: 'USA'
    },
    paymentMethod: 'credit_card',
    trackingNumber: 'TRK987654321'
  }
];

// Reviews
export const reviews = [
  {
    id: '1',
    productId: '1',
    userId: '1',
    userName: 'John Doe',
    rating: 5,
    title: 'Excellent sound quality!',
    comment: 'These headphones exceeded my expectations. The noise cancellation is fantastic and the battery life is amazing.',
    createdAt: new Date('2024-01-25'),
    verified: true
  },
  {
    id: '2',
    productId: '1',
    userId: '2',
    userName: 'Jane Smith',
    rating: 4,
    title: 'Great headphones, minor issues',
    comment: 'Love the sound quality and comfort. Only issue is they can be a bit tight after long use.',
    createdAt: new Date('2024-01-22'),
    verified: true
  },
  {
    id: '3',
    productId: '2',
    userId: '1',
    userName: 'John Doe',
    rating: 4,
    title: 'Comfortable and sustainable',
    comment: 'Great quality t-shirt. The organic cotton feels really soft and the fit is perfect.',
    createdAt: new Date('2024-01-20'),
    verified: true
  },
  {
    id: '4',
    productId: '3',
    userId: '2',
    userName: 'Jane Smith',
    rating: 5,
    title: 'Must-have for JavaScript developers',
    comment: 'Comprehensive guide that covers everything you need to know about modern JavaScript. Highly recommended!',
    createdAt: new Date('2024-01-19'),
    verified: true
  }
];

// Inventory
export const inventory = [
  { productId: '1', stock: 25, reserved: 3, available: 22 },
  { productId: '2', stock: 50, reserved: 5, available: 45 },
  { productId: '3', stock: 15, reserved: 2, available: 13 },
  { productId: '4', stock: 32, reserved: 4, available: 28 },
  { productId: '5', stock: 40, reserved: 3, available: 37 },
  { productId: '6', stock: 28, reserved: 2, available: 26 },
  { productId: '7', stock: 45, reserved: 6, available: 39 },
  { productId: '8', stock: 22, reserved: 1, available: 21 }
];

// Export aliases for consistency
export { products as seedProducts };
export { categories as seedCategories };
export { users as seedUsers };
export { orders as seedOrders };
export { reviews as seedReviews };
export { inventory as seedInventory };