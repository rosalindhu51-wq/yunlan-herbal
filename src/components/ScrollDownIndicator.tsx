import React from 'react';
import { motion } from 'motion/react';
import { ChevronDown } from 'lucide-react';

interface ScrollDownIndicatorProps {
  className?: string;
  onClick?: () => void;
  dark?: boolean;
}

export default function ScrollDownIndicator({ className = '', onClick, dark = false }: ScrollDownIndicatorProps) {
  const handleClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (onClick) {
      onClick();
    } else {
      // Find current section and scroll to next section
      const sections = Array.from(document.querySelectorAll<HTMLElement>('section, footer')).filter(
        (el) => el.offsetWidth > 0 && el.offsetHeight > 0
      );
      const currentScroll = window.scrollY;
      const nextSection = sections.find((sec) => sec.offsetTop > currentScroll + 50);
      if (nextSection) {
        window.scrollTo({ top: nextSection.offsetTop, behavior: 'smooth' });
      } else {
        window.scrollBy({ top: window.innerHeight, behavior: 'smooth' });
      }
    }
  };

  return (
    <div 
      onClick={handleClick}
      className={`absolute bottom-6 sm:bottom-8 left-1/2 -translate-x-1/2 z-20 cursor-pointer flex flex-col items-center hover:scale-110 transition-transform duration-300 ${className}`}
      aria-label="向下滚动"
      role="button"
      tabIndex={0}
    >
      <div className={`w-7 h-11 sm:w-8 sm:h-12 border-2 rounded-full flex items-start justify-center pt-2 shadow-md transition-colors duration-300 ${
        dark 
          ? 'border-black/60 hover:border-black bg-white/40 hover:bg-white/60' 
          : 'border-white/80 hover:border-white bg-black/20 hover:bg-black/40 backdrop-blur-[2px]'
      }`}>
        <motion.div
          animate={{ y: [0, 9, 0], opacity: [0.6, 1, 0.6] }}
          transition={{ repeat: Infinity, duration: 1.6, ease: "easeInOut" }}
        >
          <ChevronDown className={`w-4 h-4 stroke-[2.5] ${dark ? 'text-black' : 'text-white'}`} />
        </motion.div>
      </div>
    </div>
  );
}
