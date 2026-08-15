import React, { useState, useEffect } from 'react';
import { CREATOR_CONFIG } from '../data/creatorConfig';

export const CreatorCornerMark: React.FC = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // Show corner mark after scrolling past the initial hero
      setVisible(window.scrollY > 200);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div
      id="creator-corner-mark"
      className={`fixed bottom-5 right-5 z-40 transition-all duration-700 pointer-events-auto ${
        visible ? 'opacity-70 hover:opacity-100 translate-y-0' : 'opacity-0 translate-y-2 pointer-events-none'
      }`}
    >
      <a
        href="#credits"
        aria-label="Creator Information & Credits"
        className="group flex items-center space-x-2 px-3 py-1.5 rounded-full bg-[#141514]/80 hover:bg-[#141514] text-[#faf9f6] border border-[#2e302b] backdrop-blur-md shadow-lg transition-all duration-300"
      >
        <span className="w-1.5 h-1.5 rounded-full bg-[#5a5a40] group-hover:bg-[#8e8a7f] transition-colors" />
        <span className="text-[9px] font-mono tracking-[0.25em] uppercase text-[#c7beaf] group-hover:text-white transition-colors">
          {CREATOR_CONFIG.cornerMark}
        </span>
      </a>
    </div>
  );
};
