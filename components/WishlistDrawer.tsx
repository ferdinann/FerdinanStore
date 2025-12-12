import React from 'react';
import { X, Heart, ShoppingBag } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { Product } from '../types';

interface WishlistDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  onProductClick: (product: Product) => void;
}

const WishlistDrawer: React.FC<WishlistDrawerProps> = ({ isOpen, onClose, onProductClick }) => {
  const { wishlist, products, toggleWishlist } = useStore();

  const wishlistedProducts = products.filter(p => wishlist.includes(p.id));

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[60] overflow-hidden">
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute inset-0 bg-gray-500 bg-opacity-75 transition-opacity" onClick={onClose} />
        
        <div className="pointer-events-none fixed inset-y-0 right-0 flex max-w-full pl-10">
          <div className="pointer-events-auto w-screen max-w-md">
            <div className="flex h-full flex-col overflow-y-scroll bg-white shadow-xl">
              <div className="flex-1 overflow-y-auto px-4 py-6 sm:px-6">
                <div className="flex items-start justify-between">
                  <h2 className="text-lg font-medium text-gray-900">My Wishlist</h2>
                  <div className="ml-3 flex h-7 items-center">
                    <button onClick={onClose} className="relative -m-2 p-2 text-gray-400 hover:text-gray-500">
                      <X className="h-6 w-6" />
                    </button>
                  </div>
                </div>

                <div className="mt-8">
                  {wishlistedProducts.length === 0 ? (
                    <div className="flex flex-col items-center justify-center text-center py-12">
                      <Heart className="h-16 w-16 text-gray-300 mb-4" />
                      <p className="text-gray-500">Your wishlist is empty.</p>
                      <button onClick={onClose} className="mt-4 text-indigo-600 font-medium hover:underline">
                        Explore Products
                      </button>
                    </div>
                  ) : (
                    <div className="flow-root">
                      <ul className="-my-6 divide-y divide-gray-200">
                        {wishlistedProducts.map((item) => (
                          <li key={item.id} className="flex py-6">
                            <div className="h-24 w-24 flex-shrink-0 overflow-hidden rounded-md border border-gray-200 cursor-pointer" onClick={() => onProductClick(item)}>
                              <img src={item.image} alt={item.name} className="h-full w-full object-cover object-center" />
                            </div>

                            <div className="ml-4 flex flex-1 flex-col">
                              <div>
                                <div className="flex justify-between text-base font-medium text-gray-900">
                                  <h3 className="line-clamp-1 cursor-pointer hover:text-indigo-600" onClick={() => onProductClick(item)}>{item.name}</h3>
                                  <p className="ml-4">Rp {item.price.toLocaleString('id-ID')}</p>
                                </div>
                                <p className="mt-1 text-sm text-gray-500">{item.category}</p>
                              </div>
                              <div className="flex flex-1 items-end justify-between text-sm">
                                <button 
                                  onClick={() => onProductClick(item)}
                                  className="text-indigo-600 hover:text-indigo-500 font-medium flex items-center"
                                >
                                  <ShoppingBag className="h-4 w-4 mr-1" /> View Product
                                </button>

                                <button onClick={() => toggleWishlist(item.id)} className="font-medium text-red-500 hover:text-red-700">
                                  Remove
                                </button>
                              </div>
                            </div>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WishlistDrawer;