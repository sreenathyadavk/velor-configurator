import React from 'react';
import { PROPERTY_INFO, PROPERTY_SPECS } from '../data/propertyData';
import { ShieldCheck, Sparkles, Key } from 'lucide-react';

export const PropertyDetailsSection: React.FC = () => {
  return (
    <section
      id="details"
      className="relative w-full py-28 lg:py-40 bg-[#faf9f6] text-[#1a1a1a] overflow-hidden border-t border-[#dedad0]"
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        {/* Section 12: Editorial Specification List */}
        <div className="mb-32 lg:mb-44">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-start mb-16 border-b border-[#dedad0] pb-8">
            <div className="lg:col-span-3">
              <span className="text-xs tracking-[0.35em] text-[#5a5a40] uppercase font-sans font-semibold mb-2 block">
                10 — Specifications
              </span>
              <span className="text-[11px] tracking-[0.2em] text-[#737169] uppercase font-medium">
                Technical Dossier
              </span>
            </div>

            <div className="lg:col-span-5">
              <h2 className="text-4xl sm:text-5xl lg:text-6xl font-serif tracking-[0.05em] uppercase text-[#1a1a1a] leading-[1.08]">
                ARCHITECTURAL<br />
                <span className="italic font-light text-[#737169]">REGISTER.</span>
              </h2>
            </div>

            <div className="lg:col-span-4 text-sm text-[#5c5b56] font-light leading-relaxed">
              Quietly specified to museum-grade standards, incorporating autonomous geothermal climate systems, bespoke seismic foundations, and integrated automation.
            </div>
          </div>

          {/* Clean Editorial Typography Specifications (No Cards) */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-16 gap-y-10 border-b border-[#dedad0] pb-16">
            {PROPERTY_SPECS.map((spec, index) => (
              <div
                key={index}
                className="flex items-baseline justify-between border-b border-[#dedad0] pb-4 group"
              >
                <div>
                  <span className="text-xs tracking-[0.2em] uppercase text-[#737169] group-hover:text-[#1a1a1a] transition-colors block font-medium">
                    {spec.label}
                  </span>
                  {spec.detail && (
                    <span className="text-[11px] text-[#8e897e] font-light">
                      {spec.detail}
                    </span>
                  )}
                </div>
                <span className="text-lg sm:text-xl font-serif tracking-wider text-[#1a1a1a] text-right pl-4 font-medium">
                  {spec.value}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Section 13: Price Reveal (Commanding & Calm) */}
        <div className="py-20 lg:py-28 border border-[#dedad0] bg-[#f2f0eb] text-center flex flex-col items-center justify-center relative overflow-hidden shadow-xl">
          <span className="text-xs tracking-[0.4em] uppercase text-[#5a5a40] font-sans font-semibold mb-4 block">
            Official Offering Price
          </span>

          <div className="text-6xl sm:text-8xl lg:text-9xl font-serif font-light text-[#1a1a1a] tracking-tight mb-4">
            €7.8M
          </div>

          <h3 className="text-xl sm:text-2xl font-serif tracking-[0.25em] uppercase text-[#5a5a40] mb-4 font-medium">
            {PROPERTY_INFO.name}
          </h3>

          <p className="text-sm sm:text-base font-light text-[#5c5b56] max-w-md mx-auto leading-relaxed px-4">
            A private contemporary residence on the Amalfi Coast.
          </p>

          <div className="mt-8 flex items-center space-x-6 text-[10px] tracking-[0.25em] text-[#737169] uppercase font-medium">
            <span>Freehold Title</span>
            <span>•</span>
            <span>Direct Representation</span>
            <span>•</span>
            <span>Confidential Dossier</span>
          </div>
        </div>
      </div>
    </section>
  );
};
