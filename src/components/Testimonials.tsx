import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, Quote, ChevronLeft, ChevronRight } from 'lucide-react';
import { TESTIMONIALS } from '../data/storeData';

export const Testimonials: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev === TESTIMONIALS.length - 1 ? 0 : prev + 1));
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const current = TESTIMONIALS[currentIndex];

  return (
    <section className="py-24 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto border-t border-neutral-800 text-center">
      <div className="flex items-center justify-center gap-2 text-xs font-mono tracking-[0.3em] uppercase text-[#c0392b] mb-4">
        <Quote className="w-4 h-4" />
        <span>05 // GENTLEMEN'S REVIEWS</span>
      </div>

      <h2 className="font-anton text-4xl sm:text-5xl tracking-wider text-white uppercase mb-12">
        PATRON TESTIMONIALS
      </h2>

      {/* Review Card Slider */}
      <div className="relative min-h-[260px] flex items-center justify-center bg-neutral-900/60 border border-neutral-800 p-8 sm:p-12">
        <AnimatePresence mode="wait">
          <motion.div
            key={current.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5 }}
            className="flex flex-col items-center max-w-2xl"
          >
            {/* White outline stars */}
            <div className="flex items-center gap-1.5 mb-6">
              {[...Array(current.rating)].map((_, i) => (
                <Star key={i} className="w-5 h-5 fill-white stroke-white" />
              ))}
            </div>

            {/* Quote */}
            <p className="text-base sm:text-xl text-neutral-200 font-light italic leading-relaxed mb-8">
              "{current.comment}"
            </p>

            {/* Author */}
            <div>
              <h4 className="font-anton text-xl tracking-wider text-white uppercase">
                {current.name}
              </h4>
              <p className="text-xs font-mono text-neutral-400 mt-0.5">
                {current.role} • <span className="text-[#c0392b]">{current.city}</span>
              </p>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Carousel controls */}
        <button
          onClick={() => setCurrentIndex((prev) => (prev === 0 ? TESTIMONIALS.length - 1 : prev - 1))}
          className="absolute left-4 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-neutral-800 text-neutral-300 hover:text-white hover:bg-[#c0392b] transition-colors cursor-pointer"
          aria-label="Previous Testimonial"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>

        <button
          onClick={() => setCurrentIndex((prev) => (prev === TESTIMONIALS.length - 1 ? 0 : prev + 1))}
          className="absolute right-4 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-neutral-800 text-neutral-300 hover:text-white hover:bg-[#c0392b] transition-colors cursor-pointer"
          aria-label="Next Testimonial"
        >
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>

      {/* Slide Indicators */}
      <div className="flex justify-center items-center gap-3 mt-6">
        {TESTIMONIALS.map((_, idx) => (
          <button
            key={idx}
            onClick={() => setCurrentIndex(idx)}
            className={`h-1.5 transition-all cursor-pointer ${
              currentIndex === idx ? 'w-8 bg-[#c0392b]' : 'w-2 bg-neutral-800 hover:bg-neutral-600'
            }`}
          />
        ))}
      </div>
    </section>
  );
};
