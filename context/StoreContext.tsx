import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { Product, CartItem, Order, OrderStatus } from '../types';
import { INITIAL_PRODUCTS } from '../services/mockData';

interface StoreContextType {
  products: Product[];
  cart: CartItem[];
  wishlist: string[];
  orders: Order[];
  isAdmin: boolean;
  addToCart: (product: Product, selectedOptions: Record<string, string>, quantity: number) => void;
  removeFromCart: (cartId: string) => void;
  updateCartQuantity: (cartId: string, quantity: number) => void;
  clearCart: () => void;
  toggleWishlist: (productId: string) => void;
  addProduct: (product: Product) => void;
  updateProduct: (product: Product) => void;
  deleteProduct: (id: string) => void;
  placeOrder: (order: Order) => void;
  updateOrderStatus: (orderId: string, status: OrderStatus) => void;
  loginAdmin: (username: string, password: string) => boolean;
  logoutAdmin: () => void;
}

const StoreContext = createContext<StoreContextType | undefined>(undefined);

export const StoreProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  // Initialize state from LocalStorage or Defaults
  const [products, setProducts] = useState<Product[]>(() => {
    const saved = localStorage.getItem('fs_products');
    return saved ? JSON.parse(saved) : INITIAL_PRODUCTS;
  });

  const [cart, setCart] = useState<CartItem[]>(() => {
    const saved = localStorage.getItem('fs_cart');
    return saved ? JSON.parse(saved) : [];
  });

  const [wishlist, setWishlist] = useState<string[]>(() => {
    const saved = localStorage.getItem('fs_wishlist');
    return saved ? JSON.parse(saved) : [];
  });

  const [orders, setOrders] = useState<Order[]>(() => {
    const saved = localStorage.getItem('fs_orders');
    return saved ? JSON.parse(saved) : [];
  });

  const [isAdmin, setIsAdmin] = useState(false);

  // Persistence Effects
  useEffect(() => localStorage.setItem('fs_products', JSON.stringify(products)), [products]);
  useEffect(() => localStorage.setItem('fs_cart', JSON.stringify(cart)), [cart]);
  useEffect(() => localStorage.setItem('fs_wishlist', JSON.stringify(wishlist)), [wishlist]);
  useEffect(() => localStorage.setItem('fs_orders', JSON.stringify(orders)), [orders]);

  // Actions
  const addToCart = (product: Product, selectedOptions: Record<string, string>, quantity: number) => {
    setCart(prev => {
      // Create a unique key for the item based on ID and options
      const optionsKey = JSON.stringify(selectedOptions);
      const existingItem = prev.find(item => item.id === product.id && JSON.stringify(item.selectedOptions) === optionsKey);

      if (existingItem) {
        return prev.map(item => 
          (item.id === product.id && JSON.stringify(item.selectedOptions) === optionsKey)
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }
      
      const newItem: CartItem = {
        ...product,
        cartId: `${product.id}-${Date.now()}`,
        quantity,
        selectedOptions
      };
      return [...prev, newItem];
    });
  };

  const removeFromCart = (cartId: string) => {
    setCart(prev => prev.filter(item => item.cartId !== cartId));
  };

  const updateCartQuantity = (cartId: string, quantity: number) => {
    if (quantity < 1) return;
    setCart(prev => prev.map(item => item.cartId === cartId ? { ...item, quantity } : item));
  };

  const clearCart = () => setCart([]);

  const toggleWishlist = (productId: string) => {
    setWishlist(prev => 
      prev.includes(productId) ? prev.filter(id => id !== productId) : [...prev, productId]
    );
  };

  const addProduct = (product: Product) => {
    setProducts(prev => [product, ...prev]);
  };

  const updateProduct = (updatedProduct: Product) => {
    setProducts(prev => prev.map(p => p.id === updatedProduct.id ? updatedProduct : p));
  };

  const deleteProduct = (id: string) => {
    setProducts(prev => prev.filter(p => p.id !== id));
  };

  const placeOrder = (order: Order) => {
    setOrders(prev => [order, ...prev]);
    clearCart();
  };

  const updateOrderStatus = (orderId: string, status: OrderStatus) => {
    setOrders(prev => prev.map(o => o.id === orderId ? { ...o, status } : o));
  };

  const loginAdmin = (username: string, password: string) => {
    // Hardcoded check
    if (username === 'admin' && password === 'admin123') {
      setIsAdmin(true);
      return true;
    }
    return false;
  };

  const logoutAdmin = () => setIsAdmin(false);

  return (
    <StoreContext.Provider value={{
      products, cart, wishlist, orders, isAdmin,
      addToCart, removeFromCart, updateCartQuantity, clearCart, toggleWishlist,
      addProduct, updateProduct, deleteProduct, placeOrder, updateOrderStatus,
      loginAdmin, logoutAdmin
    }}>
      {children}
    </StoreContext.Provider>
  );
};

export const useStore = () => {
  const context = useContext(StoreContext);
  if (!context) throw new Error("useStore must be used within StoreProvider");
  return context;
};