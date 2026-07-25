import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { CATEGORIES } from '../data/storeData';

interface CategoriesGridProps {
  onSelectCategory: (categoryId: string) => void;
}

export const CategoriesGrid: React.FC<CategoriesGridProps> = ({ onSelectCategory }) => {
  return (
    <section id="categories" className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      {/* Section Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-14 pb-6 border-b border-neutral-800">
        <div>
          <div className="flex items-center gap-2 text-xs font-mono tracking-[0.3em] uppercase text-[#c0392b] mb-2">
            <span>01 // SECTIONS</span>
            <span className="w-8 h-[1px] bg-[#c0392b]" />
          </div>
          <h2 className="font-anton text-4xl sm:text-5xl lg:text-6xl tracking-wider text-white uppercase">
            CURATED COLLECTIONS
          </h2>
        </div>
        <p className="text-xs sm:text-sm text-neutral-400 max-w-md mt-4 md:mt-0 font-light">
          Explore our six core wardrobe departments. Each piece designed to seamlessly transition from weekday boardroom to weekend leisure.
        </p>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
        {CATEGORIES.map((cat, index) => (
          <motion.div
            key={cat.id}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
            onClick={() => onSelectCategory(cat.id)}
            className="group relative h-[420px] rounded-none overflow-hidden bg-neutral-900 border border-neutral-800 cursor-pointer"
            data-cursor-text="VIEW"
          >
            {/* Background Image with Desaturate to Saturate transition */}
            <div
              className="absolute inset-0 bg-cover bg-center transition-all duration-700 ease-out grayscale group-hover:grayscale-0 group-hover:scale-110"
              style={{ backgroundImage: `url('${cat.image}')` }}
            />

            {/* Dark Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent opacity-85 group-hover:opacity-75 transition-opacity duration-500" />
            <div className="absolute inset-0 bg-noise pointer-events-none opacity-30" />

            {/* Top Category Tag */}
            <div className="absolute top-6 left-6 right-6 flex items-center justify-between z-10">
              <span className="text-[11px] font-mono tracking-[0.25em] text-white/90 bg-black/60 backdrop-blur-md px-3 py-1 border border-neutral-700">
                {cat.itemCount}
              </span>
              <div className="w-10 h-10 rounded-full bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center text-white group-hover:bg-[#c0392b] group-hover:border-[#c0392b] transition-all duration-300 transform group-hover:rotate-45">
                <ArrowUpRight className="w-5 h-5" />
              </div>
            </div>

            {/* Caption Sliding Up */}
            <div className="absolute bottom-0 left-0 right-0 p-8 z-10 transform translate-y-2 group-hover:translate-y-0 transition-transform duration-500">
              <span className="text-xs font-mono tracking-widest text-[#c0392b] uppercase font-bold block mb-1">
                DEPARTMENT 0{index + 1}
              </span>
              <h3 className="font-anton text-3xl sm:text-4xl text-white tracking-wider uppercase mb-1">
                {cat.name}
              </h3>
              <p className="text-xs text-neutral-300 font-light opacity-90 group-hover:opacity-100 transition-opacity">
                {cat.tagline}
              </p>
              
              {/* Bottom underline accent */}
              <div className="w-0 h-[2px] bg-[#c0392b] mt-4 transition-all duration-500 group-hover:w-full" />
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};
