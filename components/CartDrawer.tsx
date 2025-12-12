import React from 'react';
import { X, Trash2, ShoppingBag, Plus, Minus } from 'lucide-react';
import { useStore } from '../context/StoreContext';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  onCheckout: () => void;
}

const CartDrawer: React.FC<CartDrawerProps> = ({ isOpen, onClose, onCheckout }) => {
  const { cart, removeFromCart, updateCartQuantity } = useStore();

  const total = cart.reduce((acc, item) => acc + (item.price * item.quantity), 0);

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
                  <h2 className="text-lg font-medium text-gray-900">Shopping Cart</h2>
                  <div className="ml-3 flex h-7 items-center">
                    <button onClick={onClose} className="relative -m-2 p-2 text-gray-400 hover:text-gray-500">
                      <X className="h-6 w-6" />
                    </button>
                  </div>
                </div>

                <div className="mt-8">
                  {cart.length === 0 ? (
                    <div className="flex flex-col items-center justify-center text-center py-12">
                      <ShoppingBag className="h-16 w-16 text-gray-300 mb-4" />
                      <p className="text-gray-500">Your cart is empty.</p>
                      <button onClick={onClose} className="mt-4 text-indigo-600 font-medium hover:underline">
                        Start Shopping
                      </button>
                    </div>
                  ) : (
                    <div className="flow-root">
                      <ul className="-my-6 divide-y divide-gray-200">
                        {cart.map((item) => (
                          <li key={item.cartId} className="flex py-6">
                            <div className="h-24 w-24 flex-shrink-0 overflow-hidden rounded-md border border-gray-200">
                              <img src={item.image} alt={item.name} className="h-full w-full object-cover object-center" />
                            </div>

                            <div className="ml-4 flex flex-1 flex-col">
                              <div>
                                <div className="flex justify-between text-base font-medium text-gray-900">
                                  <h3 className="line-clamp-1">{item.name}</h3>
                                  <p className="ml-4">Rp {item.price.toLocaleString('id-ID')}</p>
                                </div>
                                <div className="mt-1 text-sm text-gray-500">
                                  {Object.entries(item.selectedOptions).map(([key, value]) => (
                                    <span key={key} className="mr-3 inline-block bg-gray-100 px-2 py-0.5 rounded text-xs">
                                      {key}: {value}
                                    </span>
                                  ))}
                                </div>
                              </div>
                              <div className="flex flex-1 items-end justify-between text-sm">
                                <div className="flex items-center border border-gray-300 rounded-md">
                                  <button onClick={() => updateCartQuantity(item.cartId, item.quantity - 1)} className="p-1 px-2 text-gray-600 hover:bg-gray-50">
                                    <Minus className="h-3 w-3" />
                                  </button>
                                  <span className="px-2 font-medium">{item.quantity}</span>
                                  <button onClick={() => updateCartQuantity(item.cartId, item.quantity + 1)} className="p-1 px-2 text-gray-600 hover:bg-gray-50">
                                    <Plus className="h-3 w-3" />
                                  </button>
                                </div>

                                <button onClick={() => removeFromCart(item.cartId)} className="font-medium text-red-500 hover:text-red-700 flex items-center">
                                  <Trash2 className="h-4 w-4 mr-1" /> Remove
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

              {cart.length > 0 && (
                <div className="border-t border-gray-200 px-4 py-6 sm:px-6">
                  <div className="flex justify-between text-base font-medium text-gray-900 mb-4">
                    <p>Subtotal</p>
                    <p>Rp {total.toLocaleString('id-ID')}</p>
                  </div>
                  <p className="mt-0.5 text-sm text-gray-500 mb-6">Shipping and taxes calculated at checkout.</p>
                  <button
                    onClick={onCheckout}
                    className="flex w-full items-center justify-center rounded-md border border-transparent bg-indigo-600 px-6 py-3 text-base font-medium text-white shadow-sm hover:bg-indigo-700 transition"
                  >
                    Checkout
                  </button>
                  <div className="mt-6 flex justify-center text-center text-sm text-gray-500">
                    <p>
                      or 
                      <button onClick={onClose} className="font-medium text-indigo-600 hover:text-indigo-500 ml-1">
                        Continue Shopping
                        <span aria-hidden="true"> &rarr;</span>
                      </button>
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CartDrawer;