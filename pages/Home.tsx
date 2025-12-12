import React, { useState, useMemo } from 'react';
import { Search, SlidersHorizontal, Sparkles, ArrowRight } from 'lucide-react';
import ProductCard from '../components/ProductCard';
import ProductModal from '../components/ProductModal';
import { Product, SortOption } from '../types';
import { useStore } from '../context/StoreContext';

const Home: React.FC = () => {
  const { products } = useStore();
  const [searchInput, setSearchInput] = useState('');
  const [activeSearch, setActiveSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [sortOption, setSortOption] = useState<SortOption>('newest');
  
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Extract unique categories
  const categories = useMemo(() => {
    return ['All', ...Array.from(new Set(products.map(p => p.category)))];
  }, [products]);

  // Filter and Sort Logic
  const filteredProducts = useMemo(() => {
    let result = [...products];

    if (activeSearch) {
      result = result.filter(p => 
        p.name.toLowerCase().includes(activeSearch.toLowerCase()) || 
        p.category.toLowerCase().includes(activeSearch.toLowerCase())
      );
    }

    if (selectedCategory !== 'All') {
      result = result.filter(p => p.category === selectedCategory);
    }

    switch (sortOption) {
      case 'price-asc':
        result.sort((a, b) => a.price - b.price);
        break;
      case 'price-desc':
        result.sort((a, b) => b.price - a.price);
        break;
      case 'newest':
        result.sort((a, b) => (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0));
        break;
    }

    return result;
  }, [products, activeSearch, selectedCategory, sortOption]);

  const handleSearchSubmit = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      setActiveSearch(searchInput);
      setSearchInput('');
    }
  };

  const handleProductClick = (product: Product) => {
    setSelectedProduct(product);
    setIsModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      
      {/* Premium Hero Section */}
      <div className="relative bg-slate-900 text-white overflow-hidden pt-24 pb-32 sm:pt-32 sm:pb-40 lg:pb-48">
        {/* Abstract Background */}
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-gradient-to-br from-indigo-900/90 to-slate-900/90 z-10" />
          <img 
            src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?ixlib=rb-1.2.1&auto=format&fit=crop&w=1950&q=80" 
            alt="Background" 
            className="w-full h-full object-cover opacity-50"
          />
        </div>
        
        <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
    
          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight mb-6 leading-tight">
            Elevate Your <br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-cyan-300">Daily Lifestyle</span>
          </h1>
          <p className="max-w-xl mx-auto text-lg sm:text-xl text-slate-300 mb-10">
            Curated fashion, electronics, and essentials designed for the modern individual.
          </p>
          <button 
             onClick={() => document.getElementById('products-section')?.scrollIntoView({ behavior: 'smooth' })}
             className="inline-flex items-center gap-2 px-8 py-4 bg-white text-slate-900 rounded-full font-bold text-lg hover:bg-indigo-50 transition-all shadow-lg hover:shadow-xl hover:scale-105"
          >
            Start Shopping <ArrowRight className="h-5 w-5" />
          </button>
        </div>
      </div>

      <div id="products-section" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-20 relative z-30">
        
        {/* Floating Controls Bar */}
        <div className="bg-white/80 backdrop-blur-xl rounded-3xl shadow-xl border border-white/50 p-6 mb-12">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            
            {/* Modern Search */}
            <div className="relative flex-1 group">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                <Search className="h-5 w-5 text-slate-400 group-focus-within:text-indigo-500 transition-colors" />
              </div>
              <input
                type="text"
                placeholder="Find your next favorite..."
                className="block w-full pl-11 pr-4 py-3.5 bg-gray-50/50 border-0 rounded-2xl text-slate-900 placeholder-slate-400 focus:ring-2 focus:ring-indigo-500/20 focus:bg-white transition-all font-medium"
                value={searchInput}
                onChange={(e) => setSearchInput(e.target.value)}
                onKeyDown={handleSearchSubmit}
              />
            </div>

            <div className="flex flex-col sm:flex-row gap-4 items-center">
              {/* Pill Categories */}
              <div className="flex items-center overflow-x-auto pb-2 sm:pb-0 space-x-2 no-scrollbar w-full sm:w-auto mask-linear-fade">
                {categories.map(cat => (
                  <button
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    className={`px-5 py-2.5 rounded-full text-sm font-bold whitespace-nowrap transition-all duration-300 ${
                      selectedCategory === cat 
                      ? 'bg-slate-900 text-white shadow-lg shadow-slate-900/20 scale-105' 
                      : 'bg-white text-slate-600 hover:bg-gray-100 hover:text-slate-900'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>

              {/* Minimalist Sort */}
              <div className="relative min-w-[160px]">
                <div className="flex items-center px-4 py-3 bg-white rounded-2xl border border-gray-100 shadow-sm hover:border-indigo-200 transition-colors cursor-pointer group">
                  <SlidersHorizontal className="h-4 w-4 text-slate-400 mr-2 group-hover:text-indigo-500 transition-colors" />
                  <select
                    value={sortOption}
                    onChange={(e) => setSortOption(e.target.value as SortOption)}
                    className="w-full bg-transparent border-none text-sm font-bold text-slate-700 focus:ring-0 p-0 cursor-pointer appearance-none"
                  >
                    <option value="newest">Newest Arrivals</option>
                    <option value="price-asc">Price: Low to High</option>
                    <option value="price-desc">Price: High to Low</option>
                  </select>
                </div>
              </div>
            </div>
          </div>
          
          {/* Active Filters Display */}
          {activeSearch && (
            <div className="mt-4 pt-4 border-t border-gray-100 flex items-center animate-fade-in">
              <span className="text-sm text-slate-500 font-medium mr-3">Active Search:</span>
              <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-semibold bg-indigo-50 text-indigo-700 border border-indigo-100">
                "{activeSearch}"
                <button onClick={() => setActiveSearch('')} className="ml-2 p-0.5 rounded-full hover:bg-indigo-200 transition-colors">
                  <span className="sr-only">Remove</span>
                  &times;
                </button>
              </span>
            </div>
          )}
        </div>

        {/* Product Grid */}
        <div className="space-y-6">
          <div className="flex items-baseline justify-between">
            <h2 className="text-2xl font-bold text-slate-900 tracking-tight">
              {activeSearch ? 'Search Results' : (selectedCategory === 'All' ? 'All Products' : selectedCategory)}
            </h2>
            <span className="text-sm text-slate-500 font-medium">{filteredProducts.length} items</span>
          </div>

          {filteredProducts.length > 0 ? (
            <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-6 gap-y-10">
              {filteredProducts.map(product => (
                <ProductCard 
                  key={product.id} 
                  product={product} 
                  onClick={() => handleProductClick(product)}
                />
              ))}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center py-24 bg-white rounded-3xl border border-dashed border-gray-200">
              <div className="w-16 h-16 bg-gray-50 rounded-full flex items-center justify-center mb-4">
                <Search className="h-8 w-8 text-gray-300" />
              </div>
              <h3 className="text-lg font-bold text-slate-900">No products found</h3>
              <p className="text-slate-500 mt-1">Try adjusting your search or filters.</p>
              <button 
                onClick={() => {setActiveSearch(''); setSortOption('newest'); setSelectedCategory('All');}}
                className="mt-6 px-6 py-2.5 bg-indigo-600 text-white rounded-xl font-bold hover:bg-indigo-700 transition shadow-lg shadow-indigo-200"
              >
                Clear Filters
              </button>
            </div>
          )}
        </div>
      </div>

      <ProductModal 
        product={selectedProduct} 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
      />
    </div>
  );
};

export default Home;