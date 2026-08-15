import React from 'react';
import { PROPERTY_INFO, IMAGES } from '../data/propertyData';
import { CREATOR_CONFIG } from '../data/creatorConfig';
import { ArrowUpRight, ChevronDown } from 'lucide-react';

interface FinalCTAProps {
  onOpenViewing: () => void;
}

export const FinalCTA: React.FC<FinalCTAProps> = ({ onOpenViewing }) => {
  return (
    <section
      id="inquire"
      className="relative w-full min-h-[90vh] flex flex-col justify-between overflow-hidden bg-[#1a1a1a] pt-28 pb-12"
    >
      {/* Full-screen cinematic property backdrop */}
      <div className="absolute inset-0 w-full h-full overflow-hidden pointer-events-none">
        <img
          src={IMAGES.residenceExterior}
          alt="Casa Aurelia Amalfi Coast Residence Exterior"
          className="w-full h-full object-cover brightness-70 contrast-[1.05] photo-natural-tone"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#141514] via-black/40 to-black/60" />
      </div>

      {/* Top spacing */}
      <div className="relative z-10 w-full" />

      {/* Content Staging */}
      <div className="relative z-10 max-w-4xl mx-auto px-6 sm:px-8 text-center flex flex-col items-center justify-center my-auto">
        <span className="text-xs tracking-[0.4em] uppercase text-[#e8e5dc] font-sans font-semibold mb-4 block">
          The Final Threshold
        </span>

        <h2 className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-serif tracking-[0.1em] uppercase text-[#faf9f6] mb-4">
          A PRIVATE WORLD.
        </h2>

        <div className="text-base sm:text-xl font-serif italic text-[#e8e5dc] tracking-widest uppercase mb-10">
          {PROPERTY_INFO.name} — {PROPERTY_INFO.locationName}
        </div>

        {/* CTA Button */}
        <button
          id="final-cta-viewing-button"
          onClick={onOpenViewing}
          className="group relative overflow-hidden bg-[#faf9f6] text-[#1a1a1a] px-8 sm:px-12 py-4 sm:py-5 text-xs sm:text-sm tracking-[0.3em] uppercase font-semibold transition-all duration-300 hover:bg-[#5a5a40] hover:text-[#faf9f6] rounded-full shadow-2xl"
        >
          <span className="relative flex items-center space-x-3">
            <span>Request Private Dossier</span>
            <ArrowUpRight className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
          </span>
        </button>

        <div className="mt-8 text-[10px] tracking-[0.25em] text-[#dfdbd0] uppercase">
          Confidential Presentation • Interactive Showcase
        </div>
      </div>

      {/* Section Transition Indicator */}
      <div className="relative z-10 max-w-7xl mx-auto w-full px-6 sm:px-8 lg:px-12 flex justify-between items-center text-[10px] tracking-[0.25em] uppercase text-[#dfdbd0]/80 font-mono pt-12">
        <span>{CREATOR_CONFIG.signature}</span>
        <a
          href="#credits"
          className="inline-flex items-center space-x-2 text-[#e8e5dc] hover:text-white transition-colors"
        >
          <span>Project Credits & Developer Dossier</span>
          <ChevronDown className="w-3.5 h-3.5 animate-bounce" />
        </a>
      </div>
    </section>
  );
};

