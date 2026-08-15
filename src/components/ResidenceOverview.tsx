import React, { useEffect, useRef } from 'react';
import { PROPERTY_INFO, IMAGES } from '../data/propertyData';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export const ResidenceOverview: React.FC = () => {
  const containerRef = useRef<HTMLElement>(null);
  const statsListRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const statBlocks = containerRef.current?.querySelectorAll('.stat-row');
      if (statBlocks) {
        statBlocks.forEach((block) => {
          gsap.fromTo(
            block,
            { opacity: 0.15, y: 30 },
            {
              opacity: 1,
              y: 0,
              duration: 1,
              ease: 'power2.out',
              scrollTrigger: {
                trigger: block,
                start: 'top 85%',
                end: 'center 50%',
                scrub: 0.8,
              }
            }
          );
        });
      }
    }, containerRef);

    return () => ctx.revert();
  }, []);

  const stats = [
    { number: '6,840', unit: 'SQ FT', label: 'CONDITIONED INTERIOR RESIDENCE', detail: 'Spanning two terraced architectural levels seamlessly integrated into the natural cliffside topography.' },
    { number: '05', unit: 'SUITES', label: 'PRIVATE OCEAN-FACING BEDROOMS', detail: 'Each configured with private solarium terraces, dressing galleries, and uninterrupted 270° marine vistas.' },
    { number: '07', unit: 'BATHS', label: 'MONOLITHIC SPA-INSPIRED EN-SUITES', detail: 'Carved from single blocks of Tivoli Navona travertine with radiant heated floors and open-air rain terraces.' },
    { number: '22', unit: 'METRES', label: 'CANTILEVERED HORIZON INFINITY POOL', detail: 'Heated saltwater mirror basin suspended over the Amalfi precipice with direct water-to-sky vanishing edge.' },
    { number: '3.5', unit: 'ACRES', label: 'PRIVATE LANDSCAPED CLIFFSIDE GROUNDS', detail: 'Centuries-old stone-walled olive groves, citrus orchards, private coastal funicular, and helipad readiness.' },
  ];

  return (
    <section
      id="residence"
      ref={containerRef}
      className="relative w-full py-28 lg:py-40 bg-[#f2f0eb] text-[#1a1a1a] overflow-hidden border-t border-[#dedad0]"
    >
      {/* Background Architectural Accent */}
      <div className="absolute right-0 top-1/4 w-1/3 h-2/3 opacity-10 pointer-events-none overflow-hidden blur-xs hidden lg:block">
        <img
          src={IMAGES.residenceExterior}
          alt="Architectural silhouette"
          className="w-full h-full object-cover grayscale"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-l from-[#f2f0eb] via-[#f2f0eb]/80 to-transparent" />
      </div>

      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 relative z-10">
        {/* Section Intro Eyebrow */}
        <div className="mb-16 lg:mb-24 flex flex-col md:flex-row md:items-end justify-between border-b border-[#dedad0] pb-8">
          <div>
            <span className="text-xs tracking-[0.35em] text-[#5a5a40] uppercase font-sans font-semibold mb-3 block">
              02 — Architectural Magnitude
            </span>
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-serif tracking-[0.05em] uppercase text-[#1a1a1a]">
              THE RESIDENCE<br />
              <span className="italic font-light text-[#737169]">IN MEASURE.</span>
            </h2>
          </div>
          <div className="mt-6 md:mt-0 text-left md:text-right">
            <span className="text-[11px] tracking-[0.25em] text-[#737169] uppercase block mb-1">Asking Price</span>
            <span className="text-2xl sm:text-3xl font-serif text-[#1a1a1a] font-medium">{PROPERTY_INFO.priceFormatted}</span>
          </div>
        </div>

        {/* Monumental Editorial Number Presentation (No Cards) */}
        <div ref={statsListRef} className="space-y-16 lg:space-y-24">
          {stats.map((item, index) => (
            <div
              key={index}
              className="stat-row grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-baseline border-b border-[#dedad0] pb-14 lg:pb-20 transition-all"
            >
              {/* Index Number */}
              <div className="lg:col-span-1 text-xs font-sans text-[#737169] tracking-widest font-semibold">
                /0{index + 1}
              </div>

              {/* Big Stat Number + Unit */}
              <div className="lg:col-span-6 flex items-baseline space-x-4 sm:space-x-6">
                <span className="text-6xl sm:text-7xl md:text-8xl lg:text-9xl font-serif tracking-tight text-[#1a1a1a] font-light">
                  {item.number}
                </span>
                <span className="text-xl sm:text-2xl lg:text-3xl font-serif italic text-[#5a5a40] tracking-widest uppercase">
                  {item.unit}
                </span>
              </div>

              {/* Title & Architectural Detail */}
              <div className="lg:col-span-5 space-y-2 lg:pl-6">
                <h3 className="text-xs sm:text-sm tracking-[0.25em] uppercase text-[#1a1a1a] font-semibold">
                  {item.label}
                </h3>
                <p className="text-sm sm:text-base text-[#5c5b56] font-light leading-relaxed">
                  {item.detail}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
