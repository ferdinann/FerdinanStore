import { Product } from '../types';

export const INITIAL_PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Ferdinan Signature Hoodie',
    price: 350000,
    category: 'Fashion',
    description: 'Premium cotton hoodie with embroidered logo. Comfortable for daily use.',
    image: 'https://picsum.photos/400/400?random=1',
    options: [
      { name: 'Color', values: ['Black', 'Navy', 'Grey'] },
      { name: 'Size', values: ['S', 'M', 'L', 'XL'] }
    ],
    isNew: true
  },
  {
    id: '2',
    name: 'Wireless Noise Cancelling Headphones',
    price: 1200000,
    category: 'Electronics',
    description: 'Immersive sound with 30-hour battery life and active noise cancellation.',
    image: 'https://picsum.photos/400/400?random=2',
    options: [
      { name: 'Color', values: ['Black', 'Silver'] }
    ]
  },
  {
    id: '3',
    name: 'Mechanical Keyboard RGB',
    price: 850000,
    category: 'Electronics',
    description: 'Tactile mechanical switches with customizable RGB lighting.',
    image: 'https://picsum.photos/400/400?random=3',
    options: [
      { name: 'Switch', values: ['Red', 'Blue', 'Brown'] },
      { name: 'Layout', values: ['Full Size', 'TKL'] }
    ]
  },
  {
    id: '4',
    name: 'Running Shoes Pro',
    price: 650000,
    category: 'Sports',
    description: 'Lightweight running shoes designed for marathon runners.',
    image: 'https://picsum.photos/400/400?random=4',
    options: [
      { name: 'Size', values: ['39', '40', '41', '42', '43'] },
      { name: 'Color', values: ['Neon Green', 'Black'] }
    ]
  },
  {
    id: '5',
    name: 'Smart Watch Series 5',
    price: 2500000,
    category: 'Electronics',
    description: 'Track your fitness, heart rate, and notifications on the go.',
    image: 'https://picsum.photos/400/400?random=5',
    options: [
      { name: 'Band', values: ['Silicone', 'Leather', 'Metal'] }
    ],
    isNew: true
  },
  {
    id: '6',
    name: 'Minimalist Backpack',
    price: 450000,
    category: 'Accessories',
    description: 'Water-resistant backpack with laptop compartment.',
    image: 'https://picsum.photos/400/400?random=6',
    options: [
       { name: 'Color', values: ['Charcoal', 'Sand', 'Olive'] }
    ]
  }
];

export const PAYMENT_METHODS = [
  { id: 'dana', name: 'DANA' },
  { id: 'gopay', name: 'GoPay' },
  { id: 'bca', name: 'Bank BCA' },
  { id: 'bri', name: 'Bank BRI' },
  { id: 'cod', name: 'Cash on Delivery (COD)' },
];