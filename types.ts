export interface ProductOption {
  name: string;
  values: string[];
}

export interface Product {
  id: string;
  name: string;
  price: number;
  category: string;
  description: string;
  image: string;
  options?: ProductOption[];
  isNew?: boolean;
}

export interface CartItem extends Product {
  cartId: string; // Unique ID for the cart entry (handling same product diff variants)
  quantity: number;
  selectedOptions: Record<string, string>;
}

export type OrderStatus = 'pending' | 'packed' | 'shipped' | 'completed' | 'cancelled';

export interface Order {
  id: string;
  items: CartItem[];
  total: number;
  customerName: string;
  customerPhone: string;
  shippingAddress: string;
  paymentMethod: string;
  date: string;
  status: OrderStatus;
}

export type SortOption = 'price-asc' | 'price-desc' | 'newest';

export interface PaymentMethod {
  id: string;
  name: string;
  accountNumber?: string;
}