import React from 'react';

export const CircularLogoBadge: React.FC<{ className?: string; size?: number | string }> = ({ 
  className = "", 
  size = 48 
}) => {
  return (
    <svg 
      viewBox="0 0 120 120" 
      width={size} 
      height={size} 
      className={`inline-block transition-transform duration-500 hover:rotate-6 ${className}`}
    >
      <defs>
        <linearGradient id="ringGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#c0392b" />
          <stop offset="100%" stopColor="#e74c3c" />
        </linearGradient>
      </defs>
      
      {/* Outer subtle guide ring */}
      <circle cx="60" cy="60" r="56" fill="none" stroke="#222222" strokeWidth="1" />
      
      {/* Broken red-orange ring with gap */}
      <circle 
        cx="60" 
        cy="60" 
        r="52" 
        fill="none" 
        stroke="url(#ringGrad)" 
        strokeWidth="3.5" 
        strokeDasharray="250 40" 
        strokeDashoffset="20"
        strokeLinecap="round" 
      />
      
      {/* Inner white accent ring */}
      <circle cx="60" cy="60" r="45" fill="none" stroke="#ffffff" strokeWidth="0.8" opacity="0.25" />

      {/* Red accent dot at top */}
      <circle cx="60" cy="22" r="3.5" fill="#c0392b" />
      
      {/* Main "7days" lockup */}
      <text 
        x="60" 
        y="65" 
        textAnchor="middle" 
        fontFamily="'Bebas Neue', 'Anton', sans-serif" 
        fontSize="44" 
        fontWeight="900" 
        fill="#ffffff" 
        letterSpacing="-1"
      >
        7DAYS
      </text>
      
      {/* Tracked out "MEN'S WEAR" in small caps */}
      <text 
        x="60" 
        y="88" 
        textAnchor="middle" 
        fontFamily="'Inter', sans-serif" 
        fontSize="9.5" 
        fontWeight="800" 
        fill="#c9c9c9" 
        letterSpacing="3.5"
      >
        MEN'S WEAR
      </text>
    </svg>
  );
};

export const SignboardLogo: React.FC<{ className?: string; size?: number | string }> = ({ 
  className = "", 
  size = 200 
}) => {
  return (
    <div className={`inline-block relative group ${className}`}>
      <svg 
        viewBox="0 0 280 120" 
        width={size} 
        height={typeof size === 'number' ? size * 0.428 : 'auto'} 
        className="drop-shadow-2xl transition-all duration-300 group-hover:scale-105"
      >
        <defs>
          <linearGradient id="boardBg" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#1a1a1a" />
            <stop offset="100%" stopColor="#0d0d0d" />
          </linearGradient>
          <filter id="subtleShadow" x="-10%" y="-10%" width="120%" height="120%">
            <feDropShadow dx="0" dy="4" stdDeviation="6" floodColor="#000" floodOpacity="0.8" />
          </filter>
        </defs>

        {/* Charcoal Signboard with thin double white border */}
        <rect x="4" y="4" width="272" height="112" rx="6" fill="url(#boardBg)" filter="url(#subtleShadow)" stroke="#2b2b2b" strokeWidth="2" />
        <rect x="10" y="10" width="260" height="100" rx="4" fill="none" stroke="#ffffff" strokeWidth="1.2" opacity="0.85" />
        <rect x="13" y="13" width="254" height="94" rx="3" fill="none" stroke="#ffffff" strokeWidth="0.5" opacity="0.3" />

        {/* Top corner rivets/screws */}
        <circle cx="20" cy="20" r="2.5" fill="#555" stroke="#111" strokeWidth="0.5" />
        <circle cx="260" cy="20" r="2.5" fill="#555" stroke="#111" strokeWidth="0.5" />
        <circle cx="20" cy="100" r="2.5" fill="#555" stroke="#111" strokeWidth="0.5" />
        <circle cx="260" cy="100" r="2.5" fill="#555" stroke="#111" strokeWidth="0.5" />

        {/* Arched main text "7 Days" */}
        <text 
          x="140" 
          y="62" 
          textAnchor="middle" 
          fontFamily="'Anton', 'Bebas Neue', sans-serif" 
          fontSize="48" 
          fontWeight="900" 
          fill="#ffffff" 
          letterSpacing="1"
        >
          7 DAYS
        </text>

        {/* Red accent line separator */}
        <line x1="60" y1="74" x2="220" y2="74" stroke="#c0392b" strokeWidth="2" strokeLinecap="round" />

        {/* Sub-text "MEN'S WEAR" in heavy caps */}
        <text 
          x="140" 
          y="95" 
          textAnchor="middle" 
          fontFamily="'Inter', sans-serif" 
          fontSize="13" 
          fontWeight="900" 
          fill="#e5e5e5" 
          letterSpacing="7"
        >
          MEN'S WEAR
        </text>
      </svg>
    </div>
  );
};

export const HeaderWordmark: React.FC<{ className?: string }> = ({ className = "" }) => {
  return (
    <div className={`flex items-center gap-3 select-none ${className}`}>
      <CircularLogoBadge size={44} />
      <div className="flex flex-col leading-none">
        <span className="font-anton text-2xl tracking-wider text-white">7 DAYS</span>
        <span className="text-[9px] font-extrabold tracking-[0.35em] text-neutral-400 uppercase -mt-0.5">
          MEN'S WEAR
        </span>
      </div>
    </div>
  );
};
