import React from 'react';
import { Heart, ShoppingBag, ArrowRight } from 'lucide-react';
import { Product } from '../types';
import { useStore } from '../context/StoreContext';

interface ProductCardProps {
  product: Product;
  onClick: () => void;
}

const ProductCard: React.FC<ProductCardProps> = ({ product, onClick }) => {
  const { toggleWishlist, wishlist } = useStore();
  const isWishlisted = wishlist.includes(product.id);

  const handleWishlist = (e: React.MouseEvent) => {
    e.stopPropagation();
    toggleWishlist(product.id);
  };

  return (
    <div 
      className="group relative bg-white rounded-3xl overflow-hidden cursor-pointer transition-all duration-300 hover:shadow-xl hover:shadow-indigo-500/10 hover:-translate-y-1"
      onClick={onClick}
    >
      <div className="relative aspect-[4/5] overflow-hidden bg-gray-100">
        <img 
          src={product.image} 
          alt={product.name} 
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        
        {/* Badges */}
        <div className="absolute top-4 left-4 flex flex-col gap-2">
           {product.isNew && (
            <span className="bg-slate-900/90 backdrop-blur-sm text-white text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-wider">
              New
            </span>
          )}
        </div>

        {/* Wishlist Button */}
        <button 
          onClick={handleWishlist}
          className={`absolute top-4 right-4 p-2.5 rounded-full transition-all duration-300 ${
            isWishlisted 
              ? 'bg-red-500 text-white shadow-red-200 shadow-lg scale-110' 
              : 'bg-white/90 backdrop-blur-sm text-slate-400 hover:text-red-500 hover:bg-white shadow-sm'
          }`}
        >
          <Heart className={`h-4 w-4 ${isWishlisted ? 'fill-current' : ''}`} />
        </button>

        {/* Action Overlay */}
        <div className="absolute inset-x-4 bottom-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
           <button className="w-full bg-white/95 backdrop-blur-sm text-slate-900 font-bold py-3 rounded-xl shadow-lg hover:bg-indigo-600 hover:text-white transition-colors flex items-center justify-center gap-2">
             <ShoppingBag className="h-4 w-4" />
             Quick View
           </button>
        </div>
      </div>
      
      <div className="p-5">
        <div className="text-xs font-semibold text-indigo-600 uppercase tracking-wider mb-1.5">{product.category}</div>
        <h3 className="font-bold text-slate-900 text-base mb-2 line-clamp-1 group-hover:text-indigo-600 transition-colors">{product.name}</h3>
        <div className="flex items-center justify-between">
           <span className="text-lg font-extrabold text-slate-900">
            Rp {product.price.toLocaleString('id-ID')}
           </span>
           <div className="w-8 h-8 rounded-full bg-gray-50 flex items-center justify-center group-hover:bg-indigo-50 transition-colors">
              <ArrowRight className="h-4 w-4 text-gray-400 group-hover:text-indigo-600 -rotate-45 group-hover:rotate-0 transition-transform duration-300" />
           </div>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;