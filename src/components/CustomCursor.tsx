import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

export const CustomCursor: React.FC = () => {
  const [position, setPosition] = useState({ x: -100, y: -100 });
  const [isHovered, setIsHovered] = useState(false);
  const [isClicking, setIsClicking] = useState(false);
  const [hoverText, setHoverText] = useState('');
  const [isVisible, setIsVisible] = useState(false);
  const [isTouchDevice, setIsTouchDevice] = useState(false);

  useEffect(() => {
    // Check if touch device
    if ('ontouchstart' in window || navigator.maxTouchPoints > 0) {
      setIsTouchDevice(true);
      return;
    }

    const onMouseMove = (e: MouseEvent) => {
      setPosition({ x: e.clientX, y: e.clientY });
      if (!isVisible) setIsVisible(true);

      const target = e.target as HTMLElement | null;
      if (!target) return;

      const interactiveEl = target.closest('a, button, [role="button"], input, select, textarea, .interactive-hover');
      if (interactiveEl) {
        setIsHovered(true);
        const dataHover = interactiveEl.getAttribute('data-cursor-text');
        setHoverText(dataHover || '');
      } else {
        setIsHovered(false);
        setHoverText('');
      }
    };

    const onMouseDown = () => setIsClicking(true);
    const onMouseUp = () => setIsClicking(false);
    const onMouseLeave = () => setIsVisible(false);
    const onMouseEnter = () => setIsVisible(true);

    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('mousedown', onMouseDown);
    window.addEventListener('mouseup', onMouseUp);
    document.addEventListener('mouseleave', onMouseLeave);
    document.addEventListener('mouseenter', onMouseEnter);

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mousedown', onMouseDown);
      window.removeEventListener('mouseup', onMouseUp);
      document.removeEventListener('mouseleave', onMouseLeave);
      document.removeEventListener('mouseenter', onMouseEnter);
    };
  }, [isVisible]);

  if (isTouchDevice || !isVisible) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-[9999] overflow-hidden">
      {/* Center dot */}
      <motion.div
        className="fixed top-0 left-0 w-2 h-2 bg-white rounded-full mix-blend-difference"
        animate={{
          x: position.x - 4,
          y: position.y - 4,
          scale: isClicking ? 0.5 : isHovered ? 0.2 : 1,
        }}
        transition={{ type: 'spring', damping: 30, stiffness: 450, mass: 0.1 }}
      />

      {/* Outer scaling ring */}
      <motion.div
        className="fixed top-0 left-0 flex items-center justify-center rounded-full border border-white/80 mix-blend-difference bg-white/5 backdrop-blur-[1px]"
        animate={{
          x: position.x - (isHovered ? (hoverText ? 40 : 28) : 18),
          y: position.y - (isHovered ? (hoverText ? 40 : 28) : 18),
          width: isHovered ? (hoverText ? 80 : 56) : 36,
          height: isHovered ? (hoverText ? 80 : 56) : 36,
          borderColor: isHovered ? '#c0392b' : 'rgba(255, 255, 255, 0.8)',
          scale: isClicking ? 0.85 : 1,
        }}
        transition={{ type: 'spring', damping: 25, stiffness: 350, mass: 0.2 }}
      >
        {hoverText && (
          <span className="text-[10px] font-black tracking-wider uppercase text-white mix-blend-difference select-none px-1 text-center">
            {hoverText}
          </span>
        )}
      </motion.div>
    </div>
  );
};
