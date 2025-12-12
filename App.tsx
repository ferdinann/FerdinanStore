import React, { useState, useEffect } from 'react';
import { StoreProvider } from './context/StoreContext';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import AdminDashboard from './pages/AdminDashboard';
import CartDrawer from './components/CartDrawer';
import WishlistDrawer from './components/WishlistDrawer';
import CheckoutModal from './components/CheckoutModal';
import OrdersModal from './components/OrdersModal';
import ProductModal from './components/ProductModal';
import { Product } from './types';

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<'home' | 'admin'>('home');
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isWishlistOpen, setIsWishlistOpen] = useState(false);
  const [isOrdersOpen, setIsOrdersOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  
  // State for opening product from wishlist
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [isProductModalOpen, setIsProductModalOpen] = useState(false);

  // Simple routing simulation based on URL
  useEffect(() => {
    const path = window.location.pathname;
    if (path.includes('/admin')) {
      setCurrentPage('admin');
    }
  }, []);

  const handleProductClick = (product: Product) => {
    setSelectedProduct(product);
    setIsProductModalOpen(true);
    setIsWishlistOpen(false); // Close wishlist when opening product
  };

  return (
    <StoreProvider>
      <div className="min-h-screen bg-slate-50 flex flex-col">
        {/* Only show Navbar if not in admin mode for cleaner separation, or keep it but conditional. 
            User req: "Admin login not in buyer login". We'll keep navbar for both but remove admin link in Navbar component. */}
        {currentPage === 'home' && (
          <Navbar 
            onOpenCart={() => setIsCartOpen(true)} 
            onOpenWishlist={() => setIsWishlistOpen(true)}
            onOpenOrders={() => setIsOrdersOpen(true)}
            onNavigateHome={() => setCurrentPage('home')}
          />
        )}
        
        <main className="flex-grow">
          {currentPage === 'home' ? <Home /> : <AdminDashboard />}
        </main>

        <footer className="bg-white border-t border-gray-200 mt-12 py-8">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-gray-500 text-sm">
            <p>&copy; {new Date().getFullYear()} FerdinanStore. All rights reserved.</p>
            {currentPage === 'home' && (
              <div className="mt-4">
                 <button 
                   onClick={() => {
                     window.history.pushState({}, '', '/admin');
                     setCurrentPage('admin');
                   }}
                   className="text-xs text-gray-300 hover:text-gray-500 transition"
                 >
                   Admin Access
                 </button>
              </div>
            )}
          </div>
        </footer>

        {/* Global Overlays */}
        <CartDrawer 
          isOpen={isCartOpen} 
          onClose={() => setIsCartOpen(false)}
          onCheckout={() => {
            setIsCartOpen(false);
            setIsCheckoutOpen(true);
          }}
        />
        
        <WishlistDrawer 
          isOpen={isWishlistOpen} 
          onClose={() => setIsWishlistOpen(false)}
          onProductClick={handleProductClick}
        />

        <OrdersModal 
          isOpen={isOrdersOpen}
          onClose={() => setIsOrdersOpen(false)}
        />
        
        <CheckoutModal 
          isOpen={isCheckoutOpen} 
          onClose={() => setIsCheckoutOpen(false)} 
        />

        <ProductModal 
          product={selectedProduct}
          isOpen={isProductModalOpen}
          onClose={() => setIsProductModalOpen(false)}
        />
      </div>
    </StoreProvider>
  );
};

export default App;