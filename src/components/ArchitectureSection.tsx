import React, { useEffect, useRef } from 'react';
import { IMAGES } from '../data/propertyData';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export const ArchitectureSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const heroImageRef = useRef<HTMLImageElement>(null);
  const detailImageRef = useRef<HTMLImageElement>(null);
  const textColumnRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Main architecture image parallax and slow zoom
      if (heroImageRef.current) {
        gsap.fromTo(
          heroImageRef.current,
          { scale: 1.15, y: -30 },
          {
            scale: 1,
            y: 40,
            ease: 'none',
            scrollTrigger: {
              trigger: heroImageRef.current.parentElement,
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
            }
          }
        );
      }

      // Secondary floating detail image reveal
      if (detailImageRef.current) {
        gsap.fromTo(
          detailImageRef.current,
          { y: 60, opacity: 0.8 },
          {
            y: -40,
            opacity: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: detailImageRef.current.parentElement,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 1.2,
            }
          }
        );
      }

      // Architectural callout pins
      gsap.fromTo(
        '.arch-feature-item',
        { opacity: 0, x: 20 },
        {
          opacity: 1,
          x: 0,
          stagger: 0.2,
          duration: 1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: textColumnRef.current,
            start: 'top 75%',
            toggleActions: 'play none none reverse',
          }
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const architecturalPillars = [
    {
      label: 'CANTILEVERED STRUCTURE',
      desc: 'Post-tensioned architectural concrete slabs project 6.5 meters over the cliff edge without visible vertical columns, opening the living volume directly to the open sea.',
    },
    {
      label: 'SOLAR CALIBRATION',
      desc: 'Deep overhanging eaves engineered for the 40°N latitude block high summer solar gain while welcoming warming winter rays deep into the living spaces.',
    },
    {
      label: 'DRY-STACKED GEOLOGY',
      desc: 'Lower perimeter retention is constructed from limestone excavated directly from the site foundations, honoring centuries of traditional Amalfi terrace masonry.',
    }
  ];

  return (
    <section
      id="architecture"
      ref={sectionRef}
      className="relative w-full py-28 lg:py-40 bg-[#faf9f6] text-[#1a1a1a] overflow-hidden border-t border-[#dedad0]"
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        {/* Section Heading */}
        <div className="mb-16 lg:mb-24 max-w-4xl">
          <span className="text-xs tracking-[0.35em] text-[#5a5a40] uppercase font-sans font-semibold mb-3 block">
            03 — Spatial Philosophy
          </span>
          <h2 className="text-4xl sm:text-5xl lg:text-7xl font-serif tracking-[0.05em] uppercase text-[#1a1a1a] leading-[1.06]">
            ARCHITECTURE<br />
            <span className="italic font-light text-[#737169]">IN DIALOGUE</span><br />
            WITH THE LANDSCAPE.
          </h2>
        </div>

        {/* Major Architectural Visual Showcase */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Main Large Visual Frame */}
          <div className="lg:col-span-7 relative">
            <div className="relative w-full h-[55vh] sm:h-[70vh] overflow-hidden bg-[#e8e5dc] border border-black/5 shadow-xl">
              <img
                ref={heroImageRef}
                src={IMAGES.architectureCantilever}
                alt="Cantilevered concrete and glass architecture over Amalfi sea"
                className="w-full h-full object-cover will-change-transform brightness-95 photo-natural-tone"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent pointer-events-none" />

              {/* Minimal Coordinate Marker */}
              <div className="absolute bottom-6 left-6 z-10 text-[10px] tracking-[0.3em] uppercase text-[#faf9f6]/95 font-sans font-medium">
                Plate 03A • Structural Cantilever Over Tyrrhenian Precipice
              </div>
            </div>

            {/* Floating Overlapping Material Detail Image */}
            <div className="hidden sm:block absolute -bottom-12 -right-8 w-1/2 h-[30vh] overflow-hidden border-2 border-[#faf9f6] shadow-2xl z-20 bg-[#e8e5dc]">
              <img
                ref={detailImageRef}
                src={IMAGES.residenceExterior}
                alt="Architectural stone and glass intersection"
                className="w-full h-full object-cover brightness-95 photo-natural-tone"
                loading="lazy"
              />
              <div className="absolute bottom-3 left-4 text-[9px] tracking-widest uppercase text-[#1a1a1a] bg-[#faf9f6]/90 px-2.5 py-1 backdrop-blur-xs font-semibold">
                Limestone Bedrock Anchor
              </div>
            </div>
          </div>

          {/* Text Commentary & Architectural Pillars */}
          <div ref={textColumnRef} className="lg:col-span-5 space-y-10 lg:pl-6">
            <div className="space-y-4 text-base sm:text-lg font-light text-[#5c5b56] leading-relaxed">
              <p>
                Casa Aurelia does not impose itself upon the cliffside; rather, it carves a calm horizontal sanctuary out of the vertical Campanian topography.
              </p>
              <p className="text-sm text-[#737169] leading-relaxed font-light">
                By cantilevering the primary living zones outward into the coastal sky, the architecture creates an illusion of weightlessness, where the Mediterranean sea horizon becomes the defining fourth wall.
              </p>
            </div>

            {/* Architectural Pillars List */}
            <div className="space-y-8 pt-6 border-t border-[#dedad0]">
              {architecturalPillars.map((pillar, idx) => (
                <div key={idx} className="arch-feature-item space-y-2">
                  <div className="flex items-center space-x-3 text-xs tracking-[0.25em] text-[#5a5a40] uppercase font-semibold">
                    <span className="w-1.5 h-1.5 bg-[#5a5a40] rounded-full" />
                    <span>{pillar.label}</span>
                  </div>
                  <p className="text-xs sm:text-sm text-[#5c5b56] font-light leading-relaxed pl-4">
                    {pillar.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
