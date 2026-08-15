import React, { useState } from 'react';
import { MATERIALS_SPECIMENS } from '../data/propertyData';
import { Sparkles, Layers } from 'lucide-react';

export const MaterialsSection: React.FC = () => {
  const [activeMaterial, setActiveMaterial] = useState(MATERIALS_SPECIMENS[0]);

  return (
    <section
      id="materials"
      className="relative w-full py-28 lg:py-40 bg-[#faf9f6] text-[#1a1a1a] overflow-hidden border-t border-[#dedad0]"
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        {/* Section Heading & Statement */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-start mb-16 lg:mb-24 border-b border-[#dedad0] pb-12">
          <div className="lg:col-span-3">
            <span className="text-xs tracking-[0.35em] text-[#5a5a40] uppercase font-sans font-semibold mb-2 block">
              05 — Tactile Honesty
            </span>
            <span className="text-[11px] tracking-[0.2em] text-[#737169] uppercase font-medium">
              Enduring Palette
            </span>
          </div>

          <div className="lg:col-span-5">
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-serif tracking-[0.05em] uppercase text-[#1a1a1a] leading-[1.08]">
              MATERIAL<br />
              <span className="italic font-light text-[#737169]">MATTERS.</span>
            </h2>
          </div>

          <div className="lg:col-span-4 text-base text-[#5c5b56] font-light leading-relaxed space-y-3">
            <p>
              Travertine floors, warm walnut and hand-finished stone create a palette designed to age naturally with the house.
            </p>
            <p className="text-sm text-[#737169]">
              Every surface was selected not for surface novelty, but for how it captures the changing Mediterranean sunlight and weathers under the coastal salt air.
            </p>
          </div>
        </div>

        {/* Interactive Material Showcase (Editorial Presentation) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
          {/* Material Navigation Buttons */}
          <div className="lg:col-span-4 space-y-4">
            <span className="text-[10px] tracking-[0.3em] uppercase text-[#737169] block mb-2 font-semibold">
              Select Specimen
            </span>
            {MATERIALS_SPECIMENS.map((item, idx) => {
              const isSelected = activeMaterial.id === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveMaterial(item)}
                  className={`w-full text-left p-5 transition-all duration-300 border ${
                    isSelected
                      ? 'border-[#5a5a40] bg-[#faf9f6] text-[#1a1a1a] shadow-lg translate-x-1'
                      : 'border-[#dedad0] bg-[#f2f0eb] text-[#5c5b56] hover:border-[#5a5a40]/60 hover:text-[#1a1a1a]'
                  }`}
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-xs font-serif italic text-[#5a5a40] font-bold">
                      0{idx + 1}
                    </span>
                    <span className="text-[10px] tracking-[0.2em] uppercase text-[#737169] font-medium">
                      {item.origin.split(',')[0]}
                    </span>
                  </div>
                  <h3 className="text-base sm:text-lg font-serif tracking-wider uppercase font-medium">
                    {item.name}
                  </h3>
                </button>
              );
            })}
          </div>

          {/* Active Specimen Visual Display */}
          <div className="lg:col-span-8 flex flex-col md:flex-row gap-8 items-stretch bg-[#faf9f6] border border-[#dedad0] p-6 sm:p-10 shadow-xl">
            {/* Texture Close-up Frame */}
            <div className="w-full md:w-1/2 h-72 sm:h-96 md:h-auto overflow-hidden relative bg-[#e8e5dc] border border-black/5">
              <img
                key={activeMaterial.id}
                src={activeMaterial.textureImage}
                alt={activeMaterial.name}
                className="w-full h-full object-cover animate-fadeIn duration-700 brightness-95 photo-natural-tone"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent pointer-events-none" />
              <div className="absolute bottom-4 left-4 text-[9px] tracking-widest uppercase text-[#1a1a1a] bg-[#faf9f6]/95 px-2.5 py-1 backdrop-blur-xs font-semibold">
                Tactile Macro Specimen
              </div>
            </div>

            {/* Specimen Story & Provenance */}
            <div className="w-full md:w-1/2 flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <div className="border-b border-[#dedad0] pb-3">
                  <span className="text-[10px] tracking-[0.25em] text-[#5a5a40] uppercase block mb-1 font-semibold">
                    Provenance & Quarry
                  </span>
                  <p className="text-sm font-light text-[#1a1a1a]">
                    {activeMaterial.origin}
                  </p>
                </div>

                <div className="border-b border-[#dedad0] pb-3">
                  <span className="text-[10px] tracking-[0.25em] text-[#5a5a40] uppercase block mb-1 font-semibold">
                    Primary Architectural Application
                  </span>
                  <p className="text-sm font-light text-[#1a1a1a]">
                    {activeMaterial.application}
                  </p>
                </div>

                <div>
                  <span className="text-[10px] tracking-[0.25em] text-[#737169] uppercase block mb-2 font-semibold">
                    Behavior & Patina
                  </span>
                  <p className="text-sm text-[#5c5b56] font-light leading-relaxed">
                    {activeMaterial.description}
                  </p>
                </div>
              </div>

              {activeMaterial.accentQuote && (
                <div className="pt-4 border-t border-[#dedad0]">
                  <p className="text-xs font-serif italic text-[#5a5a40] leading-relaxed font-normal">
                    "{activeMaterial.accentQuote}"
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
