import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ShoppingBag, Check, MessageCircle } from 'lucide-react';
import type { Product } from '../types';

interface QuickViewModalProps {
  product: Product | null;
  onClose: () => void;
  onAddToCart: (product: Product, size: string, color: string, quantity: number) => void;
}

export const QuickViewModal: React.FC<QuickViewModalProps> = ({ product, onClose, onAddToCart }) => {
  if (!product) return null;

  const [selectedSize, setSelectedSize] = useState(product.sizes[0] || 'M');
  const [selectedColor, setSelectedColor] = useState(product.colors[0] || 'Default');
  const [activeImage, setActiveImage] = useState(product.image);
  const [quantity, setQuantity] = useState(1);
  const [isAdded, setIsAdded] = useState(false);

  const handleAdd = () => {
    onAddToCart(product, selectedSize, selectedColor, quantity);
    setIsAdded(true);
    setTimeout(() => setIsAdded(false), 2000);
  };

  const handleWhatsAppOrder = () => {
    const message = encodeURIComponent(
      `Hello 7 Days Men's Wear! I would like to order:\n- Item: ${product.name}\n- Size: ${selectedSize}\n- Color: ${selectedColor}\n- Price: ₹${product.price}\n- Address Delivery: Nellikuppam / Nearby`
    );
    window.open(`https://wa.me/919994308637?text=${message}`, '_blank');
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[9000] flex items-center justify-center p-4 sm:p-6 lg:p-8">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-black/85 backdrop-blur-md"
        />

        {/* Modal Window */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ duration: 0.3 }}
          className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto bg-[#111111] border border-neutral-800 text-white shadow-2xl z-10 grid grid-cols-1 md:grid-cols-2"
        >
          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 z-20 p-2 rounded-full bg-black/60 border border-neutral-700 text-white hover:bg-[#c0392b] transition-colors cursor-pointer"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Left Column: Image Gallery */}
          <div className="p-6 flex flex-col items-center bg-neutral-950/80 border-b md:border-b-0 md:border-r border-neutral-800">
            <div className="relative aspect-[3/4] w-full bg-neutral-900 overflow-hidden mb-4">
              <img
                src={activeImage}
                alt={product.name}
                className="w-full h-full object-cover"
              />
            </div>

            {/* Thumbnail selector */}
            <div className="flex gap-3">
              {[product.image, product.secondaryImage].map((img, i) => (
                <button
                  key={i}
                  onClick={() => setActiveImage(img)}
                  className={`w-16 h-20 border-2 overflow-hidden cursor-pointer ${
                    activeImage === img ? 'border-[#c0392b]' : 'border-neutral-800 opacity-60 hover:opacity-100'
                  }`}
                >
                  <img src={img} alt="Thumbnail" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          </div>

          {/* Right Column: Product Specs & Ordering */}
          <div className="p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <span className="text-xs font-mono tracking-widest text-[#c0392b] uppercase font-bold">
                {product.categoryLabel} • NELLIKUPPAM ATELIER
              </span>

              <h2 className="font-anton text-3xl sm:text-4xl text-white tracking-wide uppercase mt-1 mb-3">
                {product.name}
              </h2>

              {/* Price block */}
              <div className="flex items-baseline gap-3 mb-6 pb-4 border-b border-neutral-800">
                <span className="text-2xl font-bold text-white">₹{product.price.toLocaleString()}</span>
                {product.originalPrice && (
                  <span className="text-sm text-neutral-500 line-through">
                    ₹{product.originalPrice.toLocaleString()}
                  </span>
                )}
                <span className="text-xs text-emerald-400 font-bold bg-emerald-950/60 border border-emerald-800 px-2 py-0.5 ml-auto">
                  IN STOCK AT STORE
                </span>
              </div>

              {/* Description */}
              <p className="text-xs sm:text-sm text-neutral-300 font-light leading-relaxed mb-6">
                {product.description}
              </p>

              {/* Size Selector */}
              <div className="mb-6">
                <label className="block text-xs font-mono tracking-wider text-neutral-400 uppercase mb-2">
                  SELECT SIZE
                </label>
                <div className="flex flex-wrap gap-2">
                  {product.sizes.map((size) => (
                    <button
                      key={size}
                      onClick={() => setSelectedSize(size)}
                      className={`min-w-[44px] h-11 px-3 text-xs font-bold transition-all cursor-pointer border ${
                        selectedSize === size
                          ? 'bg-white text-black border-white'
                          : 'bg-neutral-900 text-neutral-300 border-neutral-800 hover:border-neutral-600'
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>

              {/* Color Selector */}
              <div className="mb-6">
                <label className="block text-xs font-mono tracking-wider text-neutral-400 uppercase mb-2">
                  COLOR VARIANT: <span className="text-white font-bold">{selectedColor}</span>
                </label>
                <div className="flex flex-wrap gap-2">
                  {product.colors.map((color) => (
                    <button
                      key={color}
                      onClick={() => setSelectedColor(color)}
                      className={`px-4 py-2 text-xs font-semibold transition-all cursor-pointer border ${
                        selectedColor === color
                          ? 'bg-[#c0392b] text-white border-[#c0392b]'
                          : 'bg-neutral-900 text-neutral-300 border-neutral-800 hover:border-neutral-600'
                      }`}
                    >
                      {color}
                    </button>
                  ))}
                </div>
              </div>

              {/* Quantity Selector */}
              <div className="mb-6">
                <label className="block text-xs font-mono tracking-wider text-neutral-400 uppercase mb-2">
                  QUANTITY
                </label>
                <div className="inline-flex items-center border border-neutral-700 bg-neutral-900">
                  <button
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    className="px-3 py-2 text-neutral-300 hover:text-white cursor-pointer font-bold"
                  >
                    -
                  </button>
                  <span className="px-4 text-xs font-mono font-bold text-white">
                    {quantity}
                  </span>
                  <button
                    onClick={() => setQuantity((q) => q + 1)}
                    className="px-3 py-2 text-neutral-300 hover:text-white cursor-pointer font-bold"
                  >
                    +
                  </button>
                </div>
              </div>

              {/* Fabric & Craft Details list */}
              <div className="mb-8 p-4 bg-neutral-950 border border-neutral-800">
                <span className="text-[10px] font-mono tracking-widest text-neutral-400 uppercase font-bold block mb-2">
                  SPECIFICATIONS & CRAFT:
                </span>
                <ul className="space-y-1 text-xs text-neutral-300">
                  {product.details.map((detail, i) => (
                    <li key={i} className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#c0392b]" />
                      <span>{detail}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col gap-3 pt-4 border-t border-neutral-800">
              <button
                onClick={handleAdd}
                className={`w-full py-4 font-bold text-xs tracking-[0.2em] uppercase flex items-center justify-center gap-2 transition-all cursor-pointer shadow-xl ${
                  isAdded
                    ? 'bg-emerald-600 text-white'
                    : 'bg-[#c0392b] text-white hover:bg-red-700'
                }`}
              >
                {isAdded ? (
                  <>
                    <Check className="w-4 h-4" />
                    <span>ADDED TO SHOPPING BAG</span>
                  </>
                ) : (
                  <>
                    <ShoppingBag className="w-4 h-4" />
                    <span>ADD TO SHOPPING BAG</span>
                  </>
                )}
              </button>

              <button
                onClick={handleWhatsAppOrder}
                className="w-full py-3.5 bg-emerald-950/60 border border-emerald-700/60 text-emerald-300 font-bold text-xs tracking-widest uppercase flex items-center justify-center gap-2 hover:bg-emerald-900/80 transition-colors cursor-pointer"
              >
                <MessageCircle className="w-4 h-4" />
                <span>ORDER INSTANTLY VIA WHATSAPP</span>
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
