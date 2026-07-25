import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Maximize2, X, ChevronLeft, ChevronRight } from 'lucide-react';
import { LOOKBOOK_IMAGES } from '../data/storeData';

export const LookbookGallery: React.FC = () => {
  const [activeLightboxIndex, setActiveLightboxIndex] = useState<number | null>(null);

  const activeItem = activeLightboxIndex !== null ? LOOKBOOK_IMAGES[activeLightboxIndex] : null;

  const handlePrev = () => {
    if (activeLightboxIndex === null) return;
    setActiveLightboxIndex((prev) => (prev! === 0 ? LOOKBOOK_IMAGES.length - 1 : prev! - 1));
  };

  const handleNext = () => {
    if (activeLightboxIndex === null) return;
    setActiveLightboxIndex((prev) => (prev! === LOOKBOOK_IMAGES.length - 1 ? 0 : prev! + 1));
  };

  return (
    <section id="lookbook" className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-neutral-800">
      {/* Section Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-14 pb-6 border-b border-neutral-800">
        <div>
          <div className="flex items-center gap-2 text-xs font-mono tracking-[0.3em] uppercase text-[#c0392b] mb-2">
            <span>04 // EDITORIAL VISUALS</span>
            <span className="w-8 h-[1px] bg-[#c0392b]" />
          </div>
          <h2 className="font-anton text-4xl sm:text-5xl lg:text-6xl tracking-wider text-white uppercase">
            LOOKBOOK & ATELIER CAMPAIGN
          </h2>
        </div>
        <p className="text-xs sm:text-sm text-neutral-400 max-w-md mt-4 md:mt-0 font-light">
          A visual chronicle of our seasonal drops, monochrome silhouettes, and tailoring sessions.
        </p>
      </div>

      {/* Masonry / Asymmetric Editorial Gallery Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {LOOKBOOK_IMAGES.map((item, idx) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.7, delay: idx * 0.12 }}
            onClick={() => setActiveLightboxIndex(idx)}
            className={`group relative overflow-hidden bg-neutral-900 border border-neutral-800 cursor-pointer ${
              idx === 0 ? 'md:col-span-2 aspect-[16/10]' : item.aspectRatio
            }`}
            data-cursor-text="ZOOM"
          >
            {/* Image */}
            <img
              src={item.image}
              alt={item.title}
              className="w-full h-full object-cover filter grayscale contrast-110 group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700 ease-out"
              loading="lazy"
            />

            {/* Dark Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent opacity-80 group-hover:opacity-60 transition-opacity duration-500" />
            <div className="absolute inset-0 bg-noise pointer-events-none opacity-30" />

            {/* Expand Icon */}
            <div className="absolute top-6 right-6 p-3 rounded-full bg-black/60 border border-neutral-700 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              <Maximize2 className="w-4 h-4" />
            </div>

            {/* Caption */}
            <div className="absolute bottom-0 left-0 right-0 p-6 z-10 transform translate-y-2 group-hover:translate-y-0 transition-transform duration-500">
              <span className="text-[10px] font-mono tracking-widest text-[#c0392b] uppercase font-bold block mb-1">
                {item.season}
              </span>
              <h3 className="font-anton text-2xl sm:text-3xl text-white tracking-wide uppercase">
                {item.title}
              </h3>
              <p className="text-xs text-neutral-300 font-light mt-1 opacity-0 group-hover:opacity-100 transition-opacity duration-300 line-clamp-2">
                {item.description}
              </p>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {activeItem && (
          <div className="fixed inset-0 z-[9800] flex items-center justify-center p-4 sm:p-8">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setActiveLightboxIndex(null)}
              className="fixed inset-0 bg-black/95 backdrop-blur-xl"
            />

            {/* Close */}
            <button
              onClick={() => setActiveLightboxIndex(null)}
              className="absolute top-6 right-6 z-20 p-3 rounded-full bg-neutral-900 border border-neutral-700 text-white hover:bg-[#c0392b] transition-colors cursor-pointer"
            >
              <X className="w-6 h-6" />
            </button>

            {/* Navigation arrows */}
            <button
              onClick={handlePrev}
              className="absolute left-6 top-1/2 -translate-y-1/2 z-20 p-3 rounded-full bg-neutral-900/80 border border-neutral-700 text-white hover:bg-[#c0392b] transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>

            <button
              onClick={handleNext}
              className="absolute right-6 top-1/2 -translate-y-1/2 z-20 p-3 rounded-full bg-neutral-900/80 border border-neutral-700 text-white hover:bg-[#c0392b] transition-colors cursor-pointer"
            >
              <ChevronRight className="w-6 h-6" />
            </button>

            {/* Lightbox Image & Info */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="relative max-w-5xl max-h-[85vh] z-10 flex flex-col items-center"
            >
              <img
                src={activeItem.image}
                alt={activeItem.title}
                className="max-h-[70vh] w-auto object-contain border border-neutral-800 shadow-2xl"
              />

              <div className="mt-6 text-center max-w-xl">
                <span className="text-xs font-mono text-[#c0392b] tracking-widest uppercase font-bold">
                  {activeItem.season}
                </span>
                <h3 className="font-anton text-3xl text-white tracking-wide uppercase mt-1">
                  {activeItem.title}
                </h3>
                <p className="text-xs text-neutral-300 font-light mt-2">
                  {activeItem.description}
                </p>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};
