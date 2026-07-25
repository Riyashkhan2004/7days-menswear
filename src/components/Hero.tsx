import React from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, Sparkles, MapPin } from 'lucide-react';
import { SignboardLogo } from './Logos';

interface HeroProps {
  onShopClick: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onShopClick }) => {
  return (
    <section id="hero" className="relative w-full min-h-screen flex items-center justify-center overflow-hidden bg-[#0a0a0a] pt-20">
      {/* Background Grayscale Editorial Media with parallax & gradient vignette */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <motion.div
          initial={{ scale: 1.15, filter: 'brightness(0.3) grayscale(100%)' }}
          animate={{ scale: 1, filter: 'brightness(0.45) grayscale(90%) hover:grayscale(70%)' }}
          transition={{ duration: 2, ease: 'easeOut' }}
          className="w-full h-full bg-cover bg-center transition-all duration-1000"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1507679799987-c73779587ccf?q=80&w=2000&auto=format&fit=crop')`,
          }}
        />
        {/* Grain overlay */}
        <div className="absolute inset-0 bg-noise pointer-events-none opacity-40" />
        
        {/* Gradient dark fades */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-transparent to-[#0a0a0a]/80" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0a0a0a]/90 via-transparent to-[#0a0a0a]/90" />
      </div>

      {/* Floating Signboard Badge top corner element for high brand recognition */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8, duration: 0.8 }}
        className="absolute top-28 right-6 lg:right-12 hidden md:block z-10"
      >
        <SignboardLogo size={170} />
      </motion.div>

      {/* Main Hero Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 flex flex-col items-center text-center">
        
        {/* Location & Tagline Pill */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.8 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-neutral-900/80 border border-neutral-700/80 backdrop-blur-md mb-8 shadow-xl"
        >
          <MapPin className="w-3.5 h-3.5 text-[#c0392b]" />
          <span className="text-xs font-bold tracking-[0.25em] text-neutral-300 uppercase">
            NELLIKUPPAM, TAMIL NADU • EST. ATELIER
          </span>
        </motion.div>

        {/* Giant Staggered Headline */}
        <div className="overflow-hidden mb-6 max-w-5xl">
          <motion.h1
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.4, duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="font-anton text-5xl sm:text-7xl md:text-8xl lg:text-9xl tracking-tight text-white uppercase leading-[0.9]"
          >
            STYLE FOR EVERY DAY <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-neutral-200 to-neutral-500">
              OF THE WEEK
            </span>
          </motion.h1>
        </div>

        {/* Subtext description */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7, duration: 0.8 }}
          className="max-w-2xl text-sm sm:text-base md:text-lg text-neutral-300 font-light tracking-wide leading-relaxed mb-10"
        >
          Curated streetwear, bespoke tailoring, organic linens, and celebration wear crafted for the modern gentleman. Experience high-end boutique fashion in Nellikuppam.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9, duration: 0.8 }}
          className="flex flex-col sm:flex-row items-center gap-4 sm:gap-6"
        >
          <button
            onClick={onShopClick}
            className="group relative inline-flex items-center justify-center px-8 py-4 overflow-hidden rounded-none font-bold text-xs tracking-[0.25em] uppercase text-black bg-white hover:text-white transition-colors duration-500 cursor-pointer shadow-2xl"
            data-cursor-text="EXPLORE"
          >
            <span className="absolute inset-0 w-full h-full bg-[#c0392b] transition-all duration-500 ease-out transform -translate-x-full group-hover:translate-x-0" />
            <span className="relative z-10 flex items-center gap-2">
              <span>SHOP THE COLLECTION</span>
              <Sparkles className="w-4 h-4" />
            </span>
          </button>

          <a
            href="#lookbook"
            className="inline-flex items-center justify-center px-8 py-4 rounded-none font-bold text-xs tracking-[0.25em] uppercase text-white border border-neutral-700 hover:border-white transition-colors duration-300 backdrop-blur-sm"
            data-cursor-text="VIEW"
          >
            DISCOVER LOOKBOOK
          </a>
        </motion.div>

        {/* Bottom Feature Badges */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 1 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-6 sm:gap-12 mt-16 pt-8 border-t border-neutral-800/80 max-w-4xl w-full text-left"
        >
          <div>
            <p className="font-anton text-2xl text-white">01 / SHIRTS</p>
            <p className="text-[11px] text-neutral-400 font-mono tracking-wider mt-0.5">French Linen & Oxford</p>
          </div>
          <div>
            <p className="font-anton text-2xl text-white">02 / TROUSERS</p>
            <p className="text-[11px] text-neutral-400 font-mono tracking-wider mt-0.5">Wool Pleats & Chinos</p>
          </div>
          <div>
            <p className="font-anton text-2xl text-white">03 / ETHNIC</p>
            <p className="text-[11px] text-neutral-400 font-mono tracking-wider mt-0.5">Silk Kurtas & Bandhgalas</p>
          </div>
          <div>
            <p className="font-anton text-2xl text-white">04 / DENIM</p>
            <p className="text-[11px] text-neutral-400 font-mono tracking-wider mt-0.5">14.5oz Japanese Selvedge</p>
          </div>
        </motion.div>
      </div>

      {/* Scroll Down Indicator */}
      <motion.a
        href="#marquee"
        animate={{ y: [0, 8, 0] }}
        transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut' }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-neutral-400 hover:text-white transition-colors cursor-pointer z-10"
      >
        <span className="text-[9px] font-mono tracking-[0.3em] uppercase">SCROLL</span>
        <ArrowDown className="w-4 h-4 text-[#c0392b]" />
      </motion.a>
    </section>
  );
};
