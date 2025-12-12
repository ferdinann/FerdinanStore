import React, { useEffect, useState } from 'react';
import { ShoppingBag, Heart, Menu, X, Package, User } from 'lucide-react';
import { useStore } from '../context/StoreContext';

interface NavbarProps {
  onOpenCart: () => void;
  onOpenWishlist: () => void;
  onOpenOrders: () => void;
  onNavigateHome: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ onOpenCart, onOpenWishlist, onOpenOrders, onNavigateHome }) => {
  const { cart, wishlist } = useStore();
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Add shadow on scroll
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const cartItemCount = cart.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <nav className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${scrolled ? 'glass border-b border-gray-200/50 shadow-sm' : 'bg-transparent'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20 items-center">
          
          {/* Logo */}
          <div className="flex-shrink-0 flex items-center cursor-pointer group" onClick={onNavigateHome}>
            <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center text-white font-bold text-xl mr-2 transform group-hover:rotate-12 transition-transform">F</div>
            <span className="text-2xl font-extrabold tracking-tight text-slate-900">
              Ferdinan<span className="text-indigo-600">Store</span>
            </span>
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center space-x-8">
            <button onClick={onNavigateHome} className="text-sm font-semibold text-slate-600 hover:text-indigo-600 transition tracking-wide">Home</button>
            <button onClick={onOpenOrders} className="text-sm font-semibold text-slate-600 hover:text-indigo-600 transition tracking-wide flex items-center">
              <Package className="h-4 w-4 mr-1.5" /> My Orders
            </button>
          </div>

          {/* Icons */}
          <div className="flex items-center space-x-2 sm:space-x-4">
            <button onClick={onOpenWishlist} className="p-2.5 rounded-full text-slate-500 hover:bg-slate-100 hover:text-red-500 transition relative group">
              <Heart className="h-5 w-5 group-hover:scale-110 transition-transform" />
              {wishlist.length > 0 && (
                <span className="absolute top-1 right-1 h-4 w-4 bg-red-500 rounded-full text-[10px] text-white flex items-center justify-center border-2 border-white shadow-sm">
                  {wishlist.length}
                </span>
              )}
            </button>

            <button onClick={onOpenCart} className="p-2.5 rounded-full text-slate-500 hover:bg-slate-100 hover:text-indigo-600 transition relative group">
              <ShoppingBag className="h-5 w-5 group-hover:scale-110 transition-transform" />
              {cartItemCount > 0 && (
                <span className="absolute top-1 right-1 h-4 w-4 bg-indigo-600 rounded-full text-[10px] text-white flex items-center justify-center border-2 border-white shadow-sm">
                  {cartItemCount}
                </span>
              )}
            </button>

            <div className="md:hidden">
              <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="p-2.5 rounded-full text-slate-600 hover:bg-slate-100">
                {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden absolute w-full bg-white border-b border-gray-100 shadow-xl">
          <div className="px-4 pt-2 pb-6 space-y-2">
            <button onClick={() => { onNavigateHome(); setIsMenuOpen(false); }} className="block w-full text-left px-4 py-3 rounded-xl text-base font-medium text-slate-700 hover:text-indigo-600 hover:bg-indigo-50 transition">Home</button>
            <button onClick={() => { onOpenOrders(); setIsMenuOpen(false); }} className="block w-full text-left px-4 py-3 rounded-xl text-base font-medium text-slate-700 hover:text-indigo-600 hover:bg-indigo-50 transition">My Orders</button>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;