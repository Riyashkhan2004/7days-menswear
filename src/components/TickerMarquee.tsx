import React from 'react';

export const TickerMarquee: React.FC = () => {
  const items = [
    "NEW ARRIVALS 2026",
    "7 DAYS MEN'S WEAR",
    "NELLIKUPPAM",
    "STYLE FOR EVERY DAY OF THE WEEK",
    "PREMIUM ATELIER",
    "FREE STORE FITTING",
    "CURATED MENSWEAR",
    "TEL: +91 99943 08637"
  ];

  return (
    <div id="marquee" className="w-full bg-[#111111] border-y border-neutral-800 py-3.5 overflow-hidden select-none relative z-20">
      <div className="animate-marquee whitespace-nowrap flex items-center">
        {[...items, ...items, ...items, ...items].map((text, idx) => (
          <div key={idx} className="flex items-center mx-6">
            <span className="font-anton text-lg sm:text-xl tracking-widest text-white uppercase">
              {text}
            </span>
            <span className="ml-12 w-2 h-2 rounded-full bg-[#c0392b] inline-block" />
          </div>
        ))}
      </div>
    </div>
  );
};
