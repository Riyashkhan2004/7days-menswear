import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Eye, ShoppingBag, Check } from 'lucide-react';
import type { Product } from '../types';
import { PRODUCTS } from '../data/storeData';

interface FeaturedProductsProps {
  onQuickView: (product: Product) => void;
  onAddToCart: (product: Product, size: string, color: string) => void;
  selectedCategory: string;
  onCategoryChange: (cat: string) => void;
}

export const FeaturedProducts: React.FC<FeaturedProductsProps> = ({
  onQuickView,
  onAddToCart,
  selectedCategory,
  onCategoryChange,
}) => {
  const [hoveredProductId, setHoveredProductId] = useState<string | null>(null);
  const [addedProductId, setAddedProductId] = useState<string | null>(null);

  const categories = [
    { id: 'all', label: 'All Collection' },
    { id: 'shirts', label: 'Shirts' },
    { id: 'trousers', label: 'Trousers' },
    { id: 'ethnic', label: 'Ethnic Wear' },
    { id: 'denim', label: 'Selvedge Denim' },
    { id: 'footwear', label: 'Footwear' },
    { id: 'accessories', label: 'Accessories' },
  ];

  const filteredProducts = selectedCategory === 'all'
    ? PRODUCTS
    : PRODUCTS.filter((p) => p.category === selectedCategory);

  const handleQuickAdd = (e: React.MouseEvent, product: Product) => {
    e.stopPropagation();
    onAddToCart(product, product.sizes[0] || 'M', product.colors[0] || 'Default');
    setAddedProductId(product.id);
    setTimeout(() => setAddedProductId(null), 1800);
  };

  return (
    <section id="products" className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto bg-[#0a0a0a]">
      {/* Section Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 pb-6 border-b border-neutral-800">
        <div>
          <div className="flex items-center gap-2 text-xs font-mono tracking-[0.3em] uppercase text-[#c0392b] mb-2">
            <span>02 // ESSENTIALS</span>
            <span className="w-8 h-[1px] bg-[#c0392b]" />
          </div>
          <h2 className="font-anton text-4xl sm:text-5xl lg:text-6xl tracking-wider text-white uppercase">
            NEW ARRIVALS & BESTSELLERS
          </h2>
        </div>
        <p className="text-xs sm:text-sm text-neutral-400 max-w-md mt-4 md:mt-0 font-light">
          Handpicked garments constructed with premium natural fibers, custom hardware, and ergonomic tailoring.
        </p>
      </div>

      {/* Category Tabs */}
      <div className="flex items-center gap-2 sm:gap-4 overflow-x-auto pb-6 mb-10 no-scrollbar">
        {categories.map((cat) => (
          <button
            key={cat.id}
            onClick={() => onCategoryChange(cat.id)}
            className={`px-5 py-2.5 text-xs font-bold tracking-widest uppercase transition-all duration-300 whitespace-nowrap cursor-pointer rounded-none ${
              selectedCategory === cat.id
                ? 'bg-white text-black shadow-lg'
                : 'bg-neutral-900 border border-neutral-800 text-neutral-400 hover:text-white hover:border-neutral-700'
            }`}
            data-cursor-text="FILTER"
          >
            {cat.label}
          </button>
        ))}
      </div>

      {/* Products Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        <AnimatePresence mode="popLayout">
          {filteredProducts.map((product, idx) => {
            const isHovered = hoveredProductId === product.id;
            const isAdded = addedProductId === product.id;

            return (
              <motion.div
                key={product.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
                onMouseEnter={() => setHoveredProductId(product.id)}
                onMouseLeave={() => setHoveredProductId(null)}
                className="group relative flex flex-col bg-neutral-900/60 border border-neutral-800/80 rounded-none overflow-hidden cursor-pointer"
                onClick={() => onQuickView(product)}
                data-cursor-text="QUICK VIEW"
              >
                {/* Product Image Frame */}
                <div className="relative aspect-[3/4] w-full overflow-hidden bg-neutral-950">
                  {/* Primary & Secondary Hover Image */}
                  <img
                    src={isHovered ? product.secondaryImage : product.image}
                    alt={product.name}
                    className="w-full h-full object-cover object-center transition-all duration-700 ease-out group-hover:scale-105 filter brightness-95 group-hover:brightness-100"
                    loading="lazy"
                  />

                  {/* Badge (Bestseller / New Arrival) */}
                  {product.tag && (
                    <div className="absolute top-4 left-4 z-10">
                      <span className="text-[10px] font-mono tracking-widest font-bold uppercase text-white bg-[#0a0a0a]/90 backdrop-blur-md border border-neutral-700 px-2.5 py-1">
                        {product.tag}
                      </span>
                    </div>
                  )}

                  {/* Red accent ribbon line top right */}
                  <div className="absolute top-0 right-0 w-12 h-12 overflow-hidden pointer-events-none z-10">
                    <div className="bg-[#c0392b] text-[8px] font-mono font-bold text-white text-center py-1 rotate-45 translate-x-3 -translate-y-1 w-24">
                      7 DAYS
                    </div>
                  </div>

                  {/* Quick View / Add overlay */}
                  <div
                    className={`absolute inset-0 bg-black/60 backdrop-blur-[2px] flex flex-col items-center justify-center gap-3 p-6 transition-all duration-300 ${
                      isHovered ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
                    }`}
                  >
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onQuickView(product);
                      }}
                      className="w-full py-3 bg-white text-black font-bold text-xs tracking-widest uppercase flex items-center justify-center gap-2 hover:bg-neutral-200 transition-colors shadow-xl cursor-pointer"
                    >
                      <Eye className="w-4 h-4" />
                      <span>QUICK VIEW</span>
                    </button>

                    <button
                      onClick={(e) => handleQuickAdd(e, product)}
                      className={`w-full py-3 font-bold text-xs tracking-widest uppercase flex items-center justify-center gap-2 transition-all shadow-xl cursor-pointer ${
                        isAdded
                          ? 'bg-emerald-600 text-white'
                          : 'bg-[#c0392b] text-white hover:bg-red-700'
                      }`}
                    >
                      {isAdded ? (
                        <>
                          <Check className="w-4 h-4" />
                          <span>ADDED TO BAG</span>
                        </>
                      ) : (
                        <>
                          <ShoppingBag className="w-4 h-4" />
                          <span>QUICK ADD</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>

                {/* Product Meta Details */}
                <div className="p-5 flex flex-col flex-grow justify-between border-t border-neutral-800">
                  <div>
                    <span className="text-[10px] font-mono tracking-widest text-[#c0392b] uppercase font-semibold">
                      {product.categoryLabel}
                    </span>
                    <h3 className="font-anton text-xl tracking-wide text-white group-hover:text-neutral-300 transition-colors mt-0.5 line-clamp-1">
                      {product.name}
                    </h3>
                  </div>

                  {/* Price & Size indicators */}
                  <div className="flex items-center justify-between mt-4 pt-3 border-t border-neutral-800/60">
                    <div className="flex items-baseline gap-2">
                      <span className="font-bold text-base text-white">₹{product.price.toLocaleString()}</span>
                      {product.originalPrice && (
                        <span className="text-xs text-neutral-500 line-through">
                          ₹{product.originalPrice.toLocaleString()}
                        </span>
                      )}
                    </div>

                    <span className="text-[10px] font-mono text-neutral-400 uppercase">
                      {product.sizes.length} Sizes
                    </span>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>
    </section>
  );
};
