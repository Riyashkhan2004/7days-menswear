import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Trash2, Plus, Minus, ShoppingBag, ArrowRight, MessageCircle, ShieldCheck } from 'lucide-react';
import confetti from 'canvas-confetti';
import type { CartItem } from '../types';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  onUpdateQuantity: (index: number, newQty: number) => void;
  onRemoveItem: (index: number) => void;
  onClearCart: () => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  onClose,
  items,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
}) => {
  const subtotal = items.reduce((acc, item) => acc + item.product.price * item.quantity, 0);

  const handleWhatsAppCheckout = () => {
    if (items.length === 0) return;

    // Trigger celebratory confetti
    confetti({
      particleCount: 80,
      spread: 70,
      origin: { y: 0.6 }
    });

    let messageText = `*NEW ORDER — 7 DAYS MEN'S WEAR*\n`;
    messageText += `------------------------------------\n`;
    items.forEach((item, idx) => {
      messageText += `${idx + 1}. *${item.product.name}*\n`;
      messageText += `   Size: ${item.selectedSize} | Color: ${item.selectedColor}\n`;
      messageText += `   Qty: ${item.quantity} × ₹${item.product.price} = ₹${item.product.price * item.quantity}\n\n`;
    });
    messageText += `------------------------------------\n`;
    messageText += `*TOTAL AMOUNT: ₹${subtotal.toLocaleString()}*\n`;
    messageText += `Store Location: 206 SH 9, Nellikuppam, Tamil Nadu\n`;
    messageText += `Please confirm availability and store pickup/home delivery.`;

    const encoded = encodeURIComponent(messageText);
    window.open(`https://wa.me/919994308637?text=${encoded}`, '_blank');
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[9500] overflow-hidden">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/80 backdrop-blur-sm"
          />

          <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.4, ease: [0.77, 0, 0.175, 1] }}
              className="w-screen max-w-md bg-[#0e0e0e] border-l border-neutral-800 text-white shadow-2xl flex flex-col justify-between"
            >
              {/* Header */}
              <div className="p-6 border-b border-neutral-800 flex items-center justify-between bg-neutral-950">
                <div className="flex items-center gap-2">
                  <ShoppingBag className="w-5 h-5 text-[#c0392b]" />
                  <span className="font-anton text-2xl tracking-wider uppercase">YOUR SHOPPING BAG</span>
                  <span className="text-xs font-mono text-neutral-400 font-bold bg-neutral-800 px-2 py-0.5 rounded-full">
                    ({items.reduce((sum, i) => sum + i.quantity, 0)})
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  {items.length > 0 && (
                    <button
                      onClick={onClearCart}
                      className="text-[10px] font-mono tracking-wider text-neutral-400 hover:text-[#c0392b] transition-colors cursor-pointer mr-2 underline uppercase"
                    >
                      CLEAR ALL
                    </button>
                  )}
                  <button
                    onClick={onClose}
                    className="p-2 text-neutral-400 hover:text-white hover:bg-neutral-800 transition-colors cursor-pointer"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
              </div>

              {/* Items List */}
              <div className="flex-1 overflow-y-auto p-6 space-y-6">
                {items.length === 0 ? (
                  <div className="h-full flex flex-col items-center justify-center text-center p-8 text-neutral-500">
                    <ShoppingBag className="w-16 h-16 stroke-[1] mb-4 opacity-40 text-neutral-600" />
                    <p className="font-anton text-2xl text-neutral-300">YOUR BAG IS EMPTY</p>
                    <p className="text-xs mt-1 font-light max-w-xs">
                      Discover our curated shirts, trousers, selvedge denim, and ethnic wear collection.
                    </p>
                    <button
                      onClick={onClose}
                      className="mt-6 px-6 py-3 bg-white text-black font-bold text-xs tracking-widest uppercase hover:bg-[#c0392b] hover:text-white transition-colors cursor-pointer"
                    >
                      EXPLORE COLLECTION
                    </button>
                  </div>
                ) : (
                  items.map((item, index) => (
                    <div
                      key={index}
                      className="flex gap-4 p-4 bg-neutral-900/80 border border-neutral-800/80 relative group"
                    >
                      <img
                        src={item.product.image}
                        alt={item.product.name}
                        className="w-20 h-24 object-cover bg-neutral-950"
                      />

                      <div className="flex-1 flex flex-col justify-between">
                        <div>
                          <div className="flex justify-between items-start">
                            <h4 className="font-anton text-lg tracking-wide text-white line-clamp-1 pr-6">
                              {item.product.name}
                            </h4>
                            <button
                              onClick={() => onRemoveItem(index)}
                              className="text-neutral-500 hover:text-[#c0392b] transition-colors cursor-pointer"
                              title="Remove item"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>

                          <div className="text-[11px] font-mono text-neutral-400 mt-0.5 space-x-2">
                            <span>SIZE: <strong className="text-white">{item.selectedSize}</strong></span>
                            <span>•</span>
                            <span>COLOR: <strong className="text-white">{item.selectedColor}</strong></span>
                          </div>
                        </div>

                        <div className="flex items-center justify-between mt-3 pt-2 border-t border-neutral-800">
                          {/* Quantity control */}
                          <div className="flex items-center border border-neutral-700 bg-black">
                            <button
                              onClick={() => onUpdateQuantity(index, item.quantity - 1)}
                              className="px-2 py-1 text-neutral-400 hover:text-white cursor-pointer"
                            >
                              <Minus className="w-3 h-3" />
                            </button>
                            <span className="px-3 text-xs font-mono font-bold text-white">
                              {item.quantity}
                            </span>
                            <button
                              onClick={() => onUpdateQuantity(index, item.quantity + 1)}
                              className="px-2 py-1 text-neutral-400 hover:text-white cursor-pointer"
                            >
                              <Plus className="w-3 h-3" />
                            </button>
                          </div>

                          <span className="font-bold text-sm text-white">
                            ₹{(item.product.price * item.quantity).toLocaleString()}
                          </span>
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>

              {/* Footer Summary & Direct WhatsApp Checkout */}
              {items.length > 0 && (
                <div className="p-6 border-t border-neutral-800 bg-neutral-950 space-y-4">
                  <div className="space-y-2 text-xs font-mono text-neutral-400">
                    <div className="flex justify-between">
                      <span>SUBTOTAL</span>
                      <span className="text-white font-bold">₹{subtotal.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>STORE PICKUP / DELIVERY</span>
                      <span className="text-emerald-400 font-bold">FREE IN NELLIKUPPAM</span>
                    </div>
                    <div className="flex justify-between text-sm text-white font-bold pt-2 border-t border-neutral-800">
                      <span>ESTIMATED TOTAL</span>
                      <span className="text-[#c0392b]">₹{subtotal.toLocaleString()}</span>
                    </div>
                  </div>

                  <button
                    onClick={handleWhatsAppCheckout}
                    className="w-full py-4 bg-[#c0392b] hover:bg-red-700 text-white font-bold text-xs tracking-[0.2em] uppercase flex items-center justify-center gap-2 transition-all shadow-2xl cursor-pointer"
                    data-cursor-text="ORDER"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>CHECKOUT VIA WHATSAPP</span>
                    <ArrowRight className="w-4 h-4 ml-1" />
                  </button>

                  <p className="text-[10px] text-center text-neutral-500 font-mono flex items-center justify-center gap-1">
                    <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                    <span>DIRECT CONNECT TO STORE MANAGER • +91 99943 08637</span>
                  </p>
                </div>
              )}
            </motion.div>
          </div>
        </div>
      )}
    </AnimatePresence>
  );
};
