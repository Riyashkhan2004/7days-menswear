import React from 'react';
import { ArrowUp, Phone, MapPin, MessageCircle, Globe, Share2 } from 'lucide-react';
import { HeaderWordmark } from './Logos';
import { STORE_INFO } from '../data/storeData';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#050505] text-white border-t border-neutral-900 pt-20 pb-12 relative overflow-hidden select-none">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top Row: Logo & Back-To-Top Button */}
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between pb-12 border-b border-neutral-900 gap-8">
          <div>
            <HeaderWordmark />
            <p className="text-xs font-light text-neutral-400 max-w-sm mt-3 leading-relaxed">
              {STORE_INFO.tagline}. High-end editorial menswear & bespoke tailoring in Nellikuppam, Tamil Nadu.
            </p>
          </div>

          <button
            onClick={scrollToTop}
            className="group flex items-center gap-3 px-5 py-3 rounded-none bg-neutral-900 border border-neutral-800 text-xs font-bold tracking-widest uppercase hover:bg-[#c0392b] hover:border-[#c0392b] transition-all cursor-pointer"
            data-cursor-text="TOP"
          >
            <span>BACK TO TOP</span>
            <ArrowUp className="w-4 h-4 transform group-hover:-translate-y-1 transition-transform" />
          </button>
        </div>

        {/* Middle Row: Links, Address & Socials */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 py-12 border-b border-neutral-900">
          
          {/* Col 1: Store Location & Phone */}
          <div>
            <h4 className="font-anton text-lg tracking-wider text-white uppercase mb-4">
              FLAGSHIP ATELIER
            </h4>
            <div className="space-y-3 text-xs text-neutral-400 font-light">
              <p className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-[#c0392b] flex-shrink-0 mt-0.5" />
                <span>{STORE_INFO.address}</span>
              </p>
              <p className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-[#c0392b] flex-shrink-0" />
                <a href={`tel:${STORE_INFO.phoneClean}`} className="hover:text-white transition-colors">
                  {STORE_INFO.phone}
                </a>
              </p>
              <p className="flex items-center gap-2">
                <MessageCircle className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                <a
                  href={STORE_INFO.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-emerald-400 hover:underline"
                >
                  WhatsApp Direct Chat
                </a>
              </p>
            </div>
          </div>

          {/* Col 2: Navigation Links */}
          <div>
            <h4 className="font-anton text-lg tracking-wider text-white uppercase mb-4">
              DEPARTMENTS
            </h4>
            <ul className="space-y-2 text-xs font-mono text-neutral-400">
              {['Shirts & Linen', 'Trousers & Chinos', 'Ethnic & Silk Kurtas', 'Selvedge Denim', 'Handcrafted Loafers', 'Leather Accessories'].map((item, i) => (
                <li key={i}>
                  <a href="#products" className="hover:text-white transition-colors flex items-center gap-2 group">
                    <span className="w-1 h-1 bg-[#c0392b] rounded-full opacity-0 group-hover:opacity-100 transition-opacity" />
                    <span>{item}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Brand Info */}
          <div>
            <h4 className="font-anton text-lg tracking-wider text-white uppercase mb-4">
              ATELIER HOURS
            </h4>
            <div className="space-y-2 text-xs font-mono text-neutral-400">
              <p>Mon – Sat: <span className="text-white font-bold">9:00 AM – 9:00 PM</span></p>
              <p>Sunday: <span className="text-white font-bold">9:30 AM – 9:00 PM</span></p>
              <p className="text-[10px] text-neutral-500 pt-2">(Fittings available by appointment)</p>
            </div>
          </div>

          {/* Col 4: Socials */}
          <div>
            <h4 className="font-anton text-lg tracking-wider text-white uppercase mb-4">
              CONNECT & FOLLOW
            </h4>
            <p className="text-xs text-neutral-400 font-light mb-4">
              Follow our daily lookbook updates, street style captures, and fabric releases.
            </p>
            <div className="flex items-center space-x-3">
              <a
                href="#"
                className="p-3 bg-neutral-900 border border-neutral-800 text-neutral-300 hover:text-white hover:bg-[#c0392b] hover:border-[#c0392b] transition-all rounded-none cursor-pointer"
                aria-label="Instagram"
                data-cursor-text="INSTAGRAM"
              >
                <Globe className="w-4 h-4" />
              </a>
              <a
                href={STORE_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 bg-neutral-900 border border-neutral-800 text-emerald-400 hover:text-white hover:bg-emerald-600 hover:border-emerald-600 transition-all rounded-none cursor-pointer"
                aria-label="WhatsApp"
                data-cursor-text="WHATSAPP"
              >
                <MessageCircle className="w-4 h-4" />
              </a>
              <a
                href="#"
                className="p-3 bg-neutral-900 border border-neutral-800 text-neutral-300 hover:text-white hover:bg-[#c0392b] hover:border-[#c0392b] transition-all rounded-none cursor-pointer"
                aria-label="Share"
                data-cursor-text="SHARE"
              >
                <Share2 className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Copyright & Branding */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-[11px] font-mono text-neutral-500 gap-4">
          <p>© {new Date().getFullYear()} {STORE_INFO.name}. All Rights Reserved. Nellikuppam, Tamil Nadu.</p>
          <p className="flex items-center gap-1">
            <span>DESIGNED FOR</span>
            <span className="text-white font-bold">MODERN GENTLEMEN</span>
            <span className="w-1.5 h-1.5 rounded-full bg-[#c0392b] ml-1" />
          </p>
        </div>
      </div>
    </footer>
  );
};
