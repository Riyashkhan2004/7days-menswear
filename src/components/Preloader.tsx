import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CircularLogoBadge } from './Logos';

interface PreloaderProps {
  onComplete: () => void;
}

export const Preloader: React.FC<PreloaderProps> = ({ onComplete }) => {
  const [progress, setProgress] = useState(0);
  const [isFinished, setIsFinished] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(timer);
          setTimeout(() => {
            setIsFinished(true);
            setTimeout(onComplete, 800);
          }, 300);
          return 100;
        }
        const diff = Math.floor(Math.random() * 12) + 5;
        return Math.min(prev + diff, 100);
      });
    }, 90);

    return () => clearInterval(timer);
  }, [onComplete]);

  return (
    <AnimatePresence>
      {!isFinished && (
        <motion.div
          key="preloader"
          className="fixed inset-0 z-[10000] flex flex-col items-center justify-between bg-[#0a0a0a] px-6 py-12 text-white bg-noise select-none"
          initial={{ opacity: 1 }}
          exit={{ 
            y: '-100%', 
            transition: { duration: 0.8, ease: [0.76, 0, 0.24, 1] } 
          }}
        >
          {/* Top brand indicator */}
          <motion.div 
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="flex items-center gap-2 text-xs font-semibold tracking-[0.3em] uppercase text-neutral-400"
          >
            <span className="w-2 h-2 rounded-full bg-[#c0392b] animate-ping" />
            <span>7 DAYS MEN'S WEAR • NELLIKUPPAM</span>
          </motion.div>

          {/* Center Logo Animation */}
          <div className="relative flex flex-col items-center">
            <motion.div
              initial={{ scale: 0.7, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 1, ease: 'easeOut' }}
              className="relative"
            >
              <CircularLogoBadge size={140} />
              
              {/* Giant watermarked numeral '7' behind */}
              <span className="absolute -top-12 left-1/2 -translate-x-1/2 text-[140px] font-anton text-white/5 pointer-events-none z-0">
                7
              </span>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.8 }}
              className="mt-6 text-center"
            >
              <h2 className="font-anton text-3xl tracking-widest text-white">7 DAYS MEN'S WEAR</h2>
              <p className="text-xs font-medium tracking-[0.25em] text-neutral-400 uppercase mt-1">
                Style For Every Day Of The Week
              </p>
            </motion.div>
          </div>

          {/* Bottom Progress Bar & Percentage */}
          <div className="w-full max-w-sm flex flex-col gap-3">
            <div className="flex items-center justify-between text-xs font-mono tracking-widest text-neutral-400">
              <span>LOADING CRAFTSMANSHIP</span>
              <span className="text-white font-bold">{progress}%</span>
            </div>

            {/* Thin Progress Track */}
            <div className="h-[2px] w-full bg-neutral-900 overflow-hidden relative rounded-full">
              <motion.div
                className="h-full bg-gradient-to-r from-red-600 via-white to-red-500"
                style={{ width: `${progress}%` }}
                transition={{ ease: 'linear' }}
              />
            </div>

            <div className="flex justify-between items-center text-[10px] text-neutral-500 font-mono tracking-widest uppercase">
              <span>EST. NELLIKUPPAM</span>
              <span>AUTUMN / WINTER 2026</span>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
