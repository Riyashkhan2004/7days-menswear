import React, { useState } from 'react';

import { Mail, MessageCircle, ArrowRight, CheckCircle2, Sparkles } from 'lucide-react';
import confetti from 'canvas-confetti';
import { STORE_INFO } from '../data/storeData';

export const NewsletterWhatsApp: React.FC = () => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;

    confetti({
      particleCount: 70,
      spread: 60,
      origin: { y: 0.7 }
    });

    setSubscribed(true);
    setTimeout(() => {
      setEmail('');
      setSubscribed(false);
    }, 4000);
  };

  return (
    <section className="w-full bg-[#111111] border-y border-neutral-800 py-20 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      <div className="absolute inset-0 bg-noise pointer-events-none opacity-30" />
      
      {/* Radial subtle red accent glow */}
      <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-96 h-96 bg-[#c0392b]/10 blur-[120px] pointer-events-none" />

      <div className="max-w-5xl mx-auto relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        
        {/* Left Column Text */}
        <div className="lg:col-span-6">
          <div className="flex items-center gap-2 text-xs font-mono tracking-[0.3em] uppercase text-[#c0392b] mb-2">
            <Sparkles className="w-3.5 h-3.5" />
            <span>JOIN THE 7 DAYS CLUB</span>
          </div>
          <h2 className="font-anton text-4xl sm:text-5xl text-white tracking-wider uppercase mb-3">
            GET EXCLUSIVE STYLE UPDATES
          </h2>
          <p className="text-xs sm:text-sm text-neutral-300 font-light leading-relaxed">
            Subscribe for private lookbook previews, seasonal festive drops, and personal tailor recommendations in Nellikuppam.
          </p>
        </div>

        {/* Right Column Form & WhatsApp CTA */}
        <div className="lg:col-span-6 flex flex-col gap-6">
          
          {/* Email Subscription Form */}
          <form onSubmit={handleSubmit} className="relative flex flex-col sm:flex-row gap-3">
            <div className="relative flex-1">
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-400" />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email address..."
                required
                className="w-full pl-11 pr-4 py-4 bg-neutral-900 border border-neutral-700 text-sm text-white placeholder-neutral-500 focus:outline-none focus:border-[#c0392b] transition-all rounded-none font-light"
              />
            </div>

            <button
              type="submit"
              className="px-8 py-4 bg-white text-black font-bold text-xs tracking-[0.2em] uppercase hover:bg-[#c0392b] hover:text-white transition-colors duration-300 flex items-center justify-center gap-2 cursor-pointer shadow-xl"
              data-cursor-text="JOIN"
            >
              {subscribed ? (
                <>
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  <span>SUBSCRIBED</span>
                </>
              ) : (
                <>
                  <span>SUBSCRIBE</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </form>

          {/* WhatsApp Direct Chat Banner */}
          <div className="p-4 bg-emerald-950/40 border border-emerald-800/60 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3 text-left">
              <div className="p-2.5 rounded-full bg-emerald-900/60 text-emerald-400">
                <MessageCircle className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs font-bold text-white uppercase tracking-wider">PREFER DIRECT WHATSAPP CHAT?</p>
                <p className="text-[11px] text-emerald-300 font-mono">Chat live with our store stylists • +91 99943 08637</p>
              </div>
            </div>

            <a
              href={STORE_INFO.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs tracking-widest uppercase flex items-center gap-2 transition-colors cursor-pointer whitespace-nowrap"
              data-cursor-text="CHAT"
            >
              <span>CHAT ON WHATSAPP</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
