import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ShoppingBag, Menu, X, Phone, MessageCircle, ArrowRight } from 'lucide-react';
import { HeaderWordmark } from './Logos';
import { STORE_INFO } from '../data/storeData';

interface NavbarProps {
  cartCount: number;
  onOpenCart: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ cartCount, onOpenCart }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#hero' },
    { name: 'Collections', href: '#categories' },
    { name: 'New Arrivals', href: '#products' },
    { name: 'About', href: '#about' },
    { name: 'Lookbook', href: '#lookbook' },
    { name: 'Contact', href: '#contact' },
  ];

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    const targetEl = document.querySelector(href);
    if (targetEl) {
      targetEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          isScrolled
            ? 'bg-[#0a0a0a]/90 backdrop-blur-md border-b border-neutral-800/80 py-3 shadow-2xl'
            : 'bg-gradient-to-b from-black/80 via-black/40 to-transparent py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Logo Left */}
          <a
            href="#hero"
            onClick={(e) => handleNavClick(e, '#hero')}
            className="flex items-center gap-2 group cursor-pointer"
            data-cursor-text="HOME"
          >
            <HeaderWordmark />
          </a>

          {/* Desktop Nav Center/Right */}
          <nav className="hidden lg:flex items-center space-x-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className="relative text-xs font-bold tracking-[0.2em] uppercase text-neutral-300 hover:text-white transition-colors py-1 group"
                data-cursor-text="GO"
              >
                {link.name}
                <span className="absolute bottom-0 left-0 w-0 h-[2px] bg-[#c0392b] transition-all duration-300 group-hover:w-full" />
              </a>
            ))}
          </nav>

          {/* Right Action Icons: Phone, WhatsApp, Cart, Mobile Menu */}
          <div className="flex items-center space-x-4 sm:space-x-6">
            <a
              href={`tel:${STORE_INFO.phoneClean}`}
              className="hidden sm:flex items-center text-xs font-semibold tracking-wider text-neutral-300 hover:text-white transition-colors"
              title="Call Store"
            >
              <Phone className="w-4 h-4 mr-1.5 text-[#c0392b]" />
              <span className="hidden xl:inline">{STORE_INFO.phone}</span>
            </a>

            <a
              href={STORE_INFO.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-full bg-emerald-950/40 border border-emerald-700/50 text-emerald-300 hover:bg-emerald-900/60 transition-all"
              data-cursor-text="CHAT"
            >
              <MessageCircle className="w-3.5 h-3.5 fill-emerald-400/20" />
              <span>WhatsApp</span>
            </a>

            {/* Cart Button */}
            <button
              onClick={onOpenCart}
              className="relative p-2.5 rounded-full bg-neutral-900/80 border border-neutral-700 text-white hover:border-[#c0392b] transition-all cursor-pointer"
              data-cursor-text="BAG"
              aria-label="Open Shopping Bag"
            >
              <ShoppingBag className="w-4 h-4 sm:w-5 sm:h-5" />
              {cartCount > 0 && (
                <motion.span
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="absolute -top-1.5 -right-1.5 flex items-center justify-center min-w-[20px] h-[20px] px-1 text-[10px] font-black bg-[#c0392b] text-white rounded-full border border-black"
                >
                  {cartCount}
                </motion.span>
              )}
            </button>

            {/* Mobile Hamburger Toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2.5 rounded-full bg-neutral-900 border border-neutral-800 text-white hover:border-neutral-600 transition-colors cursor-pointer"
              aria-label="Toggle Mobile Menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </header>

      {/* Fullscreen Mobile Takeover Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: '-100%' }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: '-100%' }}
            transition={{ duration: 0.5, ease: [0.77, 0, 0.175, 1] }}
            className="fixed inset-0 z-40 bg-[#0a0a0a] bg-noise flex flex-col justify-between p-8 pt-28 lg:hidden"
          >
            {/* Nav Links */}
            <div className="flex flex-col space-y-6">
              <span className="text-[10px] font-mono tracking-[0.3em] uppercase text-neutral-500">
                NAVIGATION • NELLIKUPPAM
              </span>

              {navLinks.map((link, idx) => (
                <motion.a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  initial={{ opacity: 0, x: -30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.1 + idx * 0.08, duration: 0.4 }}
                  className="group flex items-center justify-between font-anton text-4xl sm:text-5xl text-neutral-300 hover:text-white hover:pl-2 transition-all"
                >
                  <span>{link.name}</span>
                  <ArrowRight className="w-6 h-6 opacity-0 group-hover:opacity-100 text-[#c0392b] transition-all -translate-x-4 group-hover:translate-x-0" />
                </motion.a>
              ))}
            </div>

            {/* Mobile Footer Info */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="border-t border-neutral-800 pt-6 flex flex-col space-y-4"
            >
              <div>
                <p className="text-xs font-bold text-white uppercase tracking-wider">{STORE_INFO.name}</p>
                <p className="text-xs text-neutral-400 mt-0.5">{STORE_INFO.address}</p>
              </div>

              <div className="flex items-center justify-between text-xs font-mono text-neutral-400">
                <a href={`tel:${STORE_INFO.phoneClean}`} className="hover:text-white transition-colors">
                  {STORE_INFO.phone}
                </a>
                <a
                  href={STORE_INFO.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-emerald-400 hover:underline flex items-center gap-1"
                >
                  <MessageCircle className="w-3.5 h-3.5" />
                  <span>WhatsApp Store</span>
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
