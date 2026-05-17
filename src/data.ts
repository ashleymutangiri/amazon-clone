export interface Product {
  id: string;
  title: string;
  price: number;
  rating: number;
  ratingCount: number;
  image: string;
  category: string;
  description: string;
}

export const CATEGORIES = ['Electronics', 'Books', 'Home', 'Fashion'];

export const mockProducts: Product[] = [
  {
    id: '1',
    title: 'Echo Dot (5th Gen) | Smart speaker with Alexa',
    price: 49.99,
    rating: 4.7,
    ratingCount: 12543,
    image: 'https://images.unsplash.com/photo-1543512214-318c7553f230?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    category: 'Electronics',
    description: 'Our best-sounding Echo Dot yet. Enjoy an improved audio experience compared to any previous Echo Dot with Alexa for clearer vocals, deeper bass and vibrant sound in any room.',
  },
  {
    id: '2',
    title: 'Sony WH-1000XM5 Wireless Noise Canceling Headphones',
    price: 348.00,
    rating: 4.6,
    ratingCount: 8932,
    image: 'https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    category: 'Electronics',
    description: 'Industry leading noise cancelation optimized to you. Magnificent Sound, engineered to perfection. Crystal clear hands-free calling.',
  },
  {
    id: '3',
    title: 'The Great Gatsby by F. Scott Fitzgerald',
    price: 10.99,
    rating: 4.4,
    ratingCount: 5621,
    image: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    category: 'Books',
    description: 'The story of the fabulously wealthy Jay Gatsby and his love for the beautiful Daisy Buchanan.',
  },
  {
    id: '4',
    title: 'Minimalist Ceramic Coffee Mug Set',
    price: 24.50,
    rating: 4.8,
    ratingCount: 1204,
    image: 'https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    category: 'Home',
    description: 'Set of 4 minimalist style ceramic coffee mugs. Microwave and dishwasher safe. 12 oz capacity.',
  },
  {
    id: '5',
    title: 'Men\'s Classic Fit Cotton T-Shirt',
    price: 15.00,
    rating: 4.3,
    ratingCount: 2310,
    image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    category: 'Fashion',
    description: 'Comfortable, classic fit t-shirt. 100% cotton, pre-shrunk. Great for everyday wear.',
  },
  {
    id: '6',
    title: 'Apple Watch Series 9 [GPS 45mm]',
    price: 399.00,
    rating: 4.9,
    ratingCount: 15200,
    image: 'https://images.unsplash.com/photo-1434493789847-2f02b0d2a6ea?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    category: 'Electronics',
    description: 'Smartwatch with Midnight Aluminum Case with Midnight Sport Band. Fitness Tracker, Blood Oxygen & ECG Apps.',
  },
  {
    id: '7',
    title: 'Dyson V15 Detect Cordless Vacuum Cleaner',
    price: 749.99,
    rating: 4.5,
    ratingCount: 3412,
    image: 'https://images.unsplash.com/photo-1558317374-067fb5f30001?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    category: 'Home',
    description: 'Dyson\'s most powerful, intelligent cordless vacuum. Reveals invisible dust. Intelligently optimizes suction and run time.',
  },
  {
    id: '8',
    title: 'Atomic Habits by James Clear',
    price: 14.99,
    rating: 4.9,
    ratingCount: 85400,
    image: 'https://images.unsplash.com/photo-1589829085413-56de8ae18c73?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    category: 'Books',
    description: 'No matter your goals, Atomic Habits offers a proven framework for improving--every day.',
  },
  {
    id: '9',
    title: 'Women\'s Vintage Floral Summer Dress',
    price: 32.99,
    rating: 4.2,
    ratingCount: 1850,
    image: 'https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    category: 'Fashion',
    description: 'Lightweight and breathable vintage floral print dress. Perfect for summer outings and beach vacations.',
  },
  {
    id: '10',
    title: 'Logitech MX Master 3S Wireless Mouse',
    price: 99.99,
    rating: 4.8,
    ratingCount: 11200,
    image: 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    category: 'Electronics',
    description: 'Ultrafast scrolling, ergonomic shape, 8K DPI tracks on glass, quiet clicks, USB-C, Bluetooth.',
  },
];
