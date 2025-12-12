import React, { useState, useEffect } from 'react';
import { X, ShoppingBag, Minus, Plus, Check } from 'lucide-react';
import { Product } from '../types';
import { useStore } from '../context/StoreContext';

interface ProductModalProps {
  product: Product | null;
  isOpen: boolean;
  onClose: () => void;
}

const ProductModal: React.FC<ProductModalProps> = ({ product, isOpen, onClose }) => {
  const { addToCart } = useStore();
  const [selectedOptions, setSelectedOptions] = useState<Record<string, string>>({});
  const [quantity, setQuantity] = useState(1);

  // Reset state when product changes
  useEffect(() => {
    if (product) {
      const initialOptions: Record<string, string> = {};
      product.options?.forEach(opt => {
        initialOptions[opt.name] = opt.values[0];
      });
      setSelectedOptions(initialOptions);
      setQuantity(1);
    }
  }, [product]);

  if (!isOpen || !product) return null;

  const handleOptionChange = (optionName: string, value: string) => {
    setSelectedOptions(prev => ({ ...prev, [optionName]: value }));
  };

  const handleAddToCart = () => {
    addToCart(product, selectedOptions, quantity);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-[60] overflow-y-auto" aria-labelledby="modal-title" role="dialog" aria-modal="true">
      <div className="flex items-center justify-center min-h-screen px-4 pt-4 pb-20 text-center sm:p-0">
        
        {/* Backdrop */}
        <div 
          className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm transition-opacity duration-300" 
          onClick={onClose} 
        />

        {/* Modal Card */}
        <div className="relative inline-block align-bottom bg-white rounded-3xl text-left overflow-hidden shadow-2xl transform transition-all sm:my-8 sm:align-middle sm:max-w-4xl w-full">
          
          <button 
            onClick={onClose} 
            className="absolute top-4 right-4 z-10 p-2 bg-white/50 backdrop-blur rounded-full text-slate-500 hover:bg-white hover:text-slate-900 transition-colors"
          >
            <X className="h-6 w-6" />
          </button>

          <div className="flex flex-col md:flex-row">
            {/* Image Section */}
            <div className="md:w-1/2 bg-gray-100 relative h-96 md:h-auto">
              <img 
                src={product.image} 
                alt={product.name} 
                className="w-full h-full object-cover" 
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent pointer-events-none" />
            </div>

            {/* Content Section */}
            <div className="md:w-1/2 p-8 md:p-10 flex flex-col justify-center">
              <div>
                <span className="text-indigo-600 font-bold tracking-wider text-xs uppercase mb-2 block">{product.category}</span>
                <h2 className="text-3xl font-extrabold text-slate-900 mb-2 leading-tight">{product.name}</h2>
                <div className="text-3xl font-bold text-slate-900 mb-6">Rp {product.price.toLocaleString('id-ID')}</div>
                
                <p className="text-slate-600 leading-relaxed mb-8 text-base">
                  {product.description}
                </p>

                {/* Variants */}
                <div className="space-y-6 mb-8">
                  {product.options?.map((option) => (
                    <div key={option.name}>
                      <label className="block text-sm font-bold text-slate-900 mb-3">{option.name}</label>
                      <div className="flex flex-wrap gap-3">
                        {option.values.map((value) => {
                          const isSelected = selectedOptions[option.name] === value;
                          return (
                            <button
                              key={value}
                              onClick={() => handleOptionChange(option.name, value)}
                              className={`px-4 py-2 rounded-xl text-sm font-semibold transition-all duration-200 border-2 ${
                                isSelected
                                  ? 'border-indigo-600 bg-indigo-50 text-indigo-700'
                                  : 'border-gray-200 bg-white text-slate-600 hover:border-indigo-200'
                              }`}
                            >
                              {value}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Footer Actions */}
                <div className="flex items-center gap-4 pt-6 border-t border-gray-100">
                  <div className="flex items-center bg-gray-50 rounded-xl border border-gray-200">
                    <button 
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      className="p-3 hover:text-indigo-600 transition-colors"
                    >
                      <Minus className="h-4 w-4" />
                    </button>
                    <span className="w-10 text-center font-bold text-slate-900">{quantity}</span>
                    <button 
                      onClick={() => setQuantity(quantity + 1)}
                      className="p-3 hover:text-indigo-600 transition-colors"
                    >
                      <Plus className="h-4 w-4" />
                    </button>
                  </div>

                  <button
                    onClick={handleAddToCart}
                    className="flex-1 bg-slate-900 text-white py-3.5 px-6 rounded-xl font-bold text-lg hover:bg-indigo-600 hover:shadow-lg hover:shadow-indigo-500/30 transition-all flex items-center justify-center gap-2 transform active:scale-95"
                  >
                    <ShoppingBag className="h-5 w-5" />
                    Add to Cart
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductModal;