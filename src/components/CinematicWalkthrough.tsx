import React, { useState } from 'react';
import { SPATIAL_WALKTHROUGH } from '../data/propertyData';
import { ChevronRight, ChevronLeft, ArrowDown, MapPin } from 'lucide-react';

export const CinematicWalkthrough: React.FC = () => {
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const currentStep = SPATIAL_WALKTHROUGH[currentStepIndex];

  const handleNext = () => {
    setCurrentStepIndex((prev) => (prev + 1) % SPATIAL_WALKTHROUGH.length);
  };

  const handlePrev = () => {
    setCurrentStepIndex((prev) => (prev - 1 + SPATIAL_WALKTHROUGH.length) % SPATIAL_WALKTHROUGH.length);
  };

  return (
    <section
      id="walkthrough"
      className="relative w-full py-28 lg:py-40 bg-[#faf9f6] text-[#1a1a1a] overflow-hidden border-t border-[#dedad0]"
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        {/* Section Heading */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-start mb-16 lg:mb-20 border-b border-[#dedad0] pb-8">
          <div className="lg:col-span-3">
            <span className="text-xs tracking-[0.35em] text-[#5a5a40] uppercase font-sans font-semibold mb-2 block">
              08 — Spatial Choreography
            </span>
            <span className="text-[11px] tracking-[0.2em] text-[#737169] uppercase font-medium">
              Sequential Walkthrough
            </span>
          </div>

          <div className="lg:col-span-5">
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-serif tracking-[0.05em] uppercase text-[#1a1a1a] leading-[1.08]">
              THE PROGRESSION<br />
              <span className="italic font-light text-[#737169]">OF LIGHT & SPACE.</span>
            </h2>
          </div>

          <div className="lg:col-span-4 text-sm text-[#5c5b56] font-light leading-relaxed">
            Experience Casa Aurelia as an orchestrated sequence of sensory thresholds, from the mountain gate to the open horizon.
          </div>
        </div>

        {/* Spatial Stage Visual Box */}
        <div className="relative w-full bg-[#f2f0eb] border border-[#dedad0] shadow-xl overflow-hidden">
          {/* Main Full-Width Cinematic Viewport */}
          <div className="relative w-full h-[55vh] sm:h-[65vh] lg:h-[72vh] overflow-hidden bg-[#e8e5dc]">
            <img
              key={currentStep.step}
              src={currentStep.image}
              alt={currentStep.title}
              className="w-full h-full object-cover animate-fadeIn duration-1000 brightness-95 photo-natural-tone"
            />
            {/* Atmospheric Overlays */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-black/35 pointer-events-none" />

            {/* Top Stage Indicators */}
            <div className="absolute top-6 left-6 sm:top-8 sm:left-8 z-10 flex items-center space-x-3 text-[10px] tracking-[0.3em] uppercase bg-[#faf9f6]/95 px-3.5 py-1.5 backdrop-blur-md text-[#1a1a1a] font-semibold border border-black/5">
              <MapPin className="w-3.5 h-3.5 text-[#5a5a40]" />
              <span>{currentStep.elevation}</span>
            </div>

            {/* Bottom Caption Overlay */}
            <div className="absolute bottom-6 sm:bottom-10 left-6 sm:left-10 right-6 sm:right-10 z-10 flex flex-col md:flex-row md:items-end justify-between gap-6">
              <div className="max-w-2xl">
                <span className="text-xs font-mono tracking-widest text-[#e8e5dc] uppercase mb-1 block font-semibold">
                  Phase 0{currentStep.step} / 0{SPATIAL_WALKTHROUGH.length} — {currentStep.phase}
                </span>
                <h3 className="text-2xl sm:text-4xl font-serif uppercase tracking-wider text-white mb-2">
                  {currentStep.title}
                </h3>
                <p className="text-xs sm:text-sm text-[#f2f0eb] font-light leading-relaxed max-w-xl">
                  {currentStep.copy}
                </p>
              </div>

              {/* Step Navigation Controls */}
              <div className="flex items-center space-x-3">
                <button
                  id="walkthrough-prev-btn"
                  onClick={handlePrev}
                  className="p-3 bg-[#faf9f6]/90 hover:bg-[#1a1a1a] hover:text-[#faf9f6] text-[#1a1a1a] rounded-full transition-all duration-300 backdrop-blur-md shadow-md"
                  aria-label="Previous walkthrough step"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  id="walkthrough-next-btn"
                  onClick={handleNext}
                  className="p-3 bg-[#faf9f6]/90 hover:bg-[#1a1a1a] hover:text-[#faf9f6] text-[#1a1a1a] rounded-full transition-all duration-300 backdrop-blur-md shadow-md"
                  aria-label="Next walkthrough step"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>

          {/* Stepper Timeline Bar */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 border-t border-[#dedad0] bg-[#f2f0eb]">
            {SPATIAL_WALKTHROUGH.map((step, idx) => {
              const isCurrent = idx === currentStepIndex;
              return (
                <button
                  key={step.step}
                  onClick={() => setCurrentStepIndex(idx)}
                  className={`p-4 text-left transition-all border-r border-[#dedad0] last:border-r-0 ${
                    isCurrent
                      ? 'bg-[#faf9f6] text-[#1a1a1a] border-b-2 border-b-[#5a5a40]'
                      : 'text-[#737169] hover:text-[#1a1a1a] hover:bg-[#faf9f6]/60'
                  }`}
                >
                  <span className="text-[9px] tracking-widest uppercase block text-[#5a5a40] mb-1 font-mono font-semibold">
                    0{step.step} {step.phase}
                  </span>
                  <span className="text-xs font-serif truncate block font-medium">
                    {step.title.split(' ')[0]} {step.title.split(' ')[1] || ''}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
