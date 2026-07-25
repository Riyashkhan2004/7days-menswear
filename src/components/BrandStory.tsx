import React from 'react';
import { motion } from 'framer-motion';
import { SignboardLogo } from './Logos';
import { STORE_INFO } from '../data/storeData';
import { Award, ShieldCheck, Compass } from 'lucide-react';

export const BrandStory: React.FC = () => {
  return (
    <section id="about" className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-neutral-800">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
        
        {/* Left Column: Image Stack / Storefront Signboard Inspiration */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.8 }}
          className="lg:col-span-6 relative"
        >
          <div className="relative aspect-[4/5] w-full bg-neutral-900 overflow-hidden border border-neutral-800 shadow-2xl group">
            <img
              src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?q=80&w=1200&auto=format&fit=crop"
              alt="7 Days Men's Wear Atelier Storefront"
              className="w-full h-full object-cover filter grayscale contrast-125 group-hover:grayscale-0 transition-all duration-1000"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/30" />
            <div className="absolute inset-0 bg-noise pointer-events-none opacity-40" />

            {/* Overlaid Signboard Logo */}
            <div className="absolute bottom-8 left-8 right-8 z-10">
              <SignboardLogo size={240} className="mx-auto" />
            </div>
          </div>

          {/* Decorative floating badge */}
          <div className="absolute -top-6 -right-6 hidden sm:flex items-center gap-3 p-4 bg-neutral-900 border border-neutral-700 shadow-2xl backdrop-blur-md">
            <Award className="w-8 h-8 text-[#c0392b]" />
            <div>
              <p className="text-xs font-bold text-white uppercase tracking-wider">HERITAGE TAILORING</p>
              <p className="text-[10px] text-neutral-400 font-mono">NELLIKUPPAM • TAMIL NADU</p>
            </div>
          </div>
        </motion.div>

        {/* Right Column: Brand Story Content */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="lg:col-span-6 flex flex-col justify-center"
        >
          <div className="flex items-center gap-2 text-xs font-mono tracking-[0.3em] uppercase text-[#c0392b] mb-3">
            <span>03 // OUR ATELIER PHILOSOPHY</span>
            <span className="w-8 h-[1px] bg-[#c0392b]" />
          </div>

          <h2 className="font-anton text-4xl sm:text-5xl lg:text-6xl tracking-wider text-white uppercase mb-6 leading-tight">
            REDEFINING MENSWEAR <br />
            <span className="text-neutral-400">IN NELLIKUPPAM</span>
          </h2>

          <p className="text-sm sm:text-base text-neutral-300 font-light leading-relaxed mb-6">
            Founded with a singular commitment: to provide gentlemen with immaculate, high-end garments for every occasion — from boardroom presentations to weekend leisure and grand celebrations.
          </p>

          <p className="text-xs sm:text-sm text-neutral-400 font-light leading-relaxed mb-8">
            At <strong className="text-white">7 Days Men's Wear</strong>, we reject fast-fashion compromises. Each shirt, trouser, and ethnic garment is crafted from hand-selected organic linens, long-staple cottons, and fine merino wools. Our Nellikuppam store offers bespoke fittings and personal styling advice.
          </p>

          {/* Features grid */}
          <div className="grid grid-cols-2 gap-6 mb-10 pt-6 border-t border-neutral-800">
            <div className="flex items-start gap-3">
              <ShieldCheck className="w-5 h-5 text-[#c0392b] flex-shrink-0 mt-0.5" />
              <div>
                <h4 className="text-xs font-bold text-white uppercase tracking-wider">Unmatched Fabrics</h4>
                <p className="text-[11px] text-neutral-400 font-light mt-0.5">French flax, Japanese denim & pure silk.</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Compass className="w-5 h-5 text-[#c0392b] flex-shrink-0 mt-0.5" />
              <div>
                <h4 className="text-xs font-bold text-white uppercase tracking-wider">Tailored Precision</h4>
                <p className="text-[11px] text-neutral-400 font-light mt-0.5">Custom fits engineered for all body types.</p>
              </div>
            </div>
          </div>

          {/* Animated Counter Stats */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 p-6 bg-neutral-900/90 border border-neutral-800 text-center">
            {STORE_INFO.stats.map((stat, idx) => (
              <div key={idx} className="flex flex-col">
                <span className="font-anton text-3xl sm:text-4xl text-white tracking-widest">
                  {stat.value}
                </span>
                <span className="text-[10px] font-mono tracking-wider text-neutral-400 uppercase mt-1">
                  {stat.label}
                </span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};
