import React, { useEffect, useRef } from 'react';
import { IMAGES } from '../data/propertyData';
import { Sun, Waves, Wind } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export const OutdoorSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const poolImageRef = useRef<HTMLImageElement>(null);
  const sunsetImageRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Parallax on the pool image
      if (poolImageRef.current) {
        gsap.fromTo(
          poolImageRef.current,
          { y: -30, scale: 1.1 },
          {
            y: 40,
            scale: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: poolImageRef.current.parentElement,
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
            }
          }
        );
      }

      // Parallax on the sunset image
      if (sunsetImageRef.current) {
        gsap.fromTo(
          sunsetImageRef.current,
          { y: -20, scale: 1.08 },
          {
            y: 35,
            scale: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: sunsetImageRef.current.parentElement,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 1.2,
            }
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const outdoorAmenities = [
    {
      icon: Waves,
      title: '22M HEATED INFINITY BASIN',
      desc: 'Zero-edge perimeter cantilevered directly into the sky with submerged acoustic audio transducers.'
    },
    {
      icon: Sun,
      title: 'TIERED CITRUS & OLIVE GARDENS',
      desc: '3.5 acres of historic Campanian stone terraces planted with scented Amalfi lemons and ancient olives.'
    },
    {
      icon: Wind,
      title: 'ALFRESCO LOGGIA & FIRESIDE PIT',
      desc: 'Deep timber-shaded dining gallery with wood-fired oven and sunken conversation ring over the coast.'
    }
  ];

  return (
    <section
      id="outdoors"
      ref={sectionRef}
      className="relative w-full py-28 lg:py-40 bg-[#f2f0eb] text-[#1a1a1a] overflow-hidden border-t border-[#dedad0]"
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        {/* Editorial Heading Block */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-start mb-16 lg:mb-24">
          <div className="lg:col-span-3">
            <span className="text-xs tracking-[0.35em] text-[#5a5a40] uppercase font-sans font-semibold mb-2 block">
              06 — Horizon Living
            </span>
            <span className="text-[11px] tracking-[0.2em] text-[#737169] uppercase font-medium">
              Alfresco Realm
            </span>
          </div>

          <div className="lg:col-span-5">
            <h2 className="text-4xl sm:text-5xl lg:text-7xl font-serif tracking-[0.05em] uppercase text-[#1a1a1a] leading-[1.05]">
              LIFE,<br />
              <span className="italic font-light text-[#737169]">OUTSIDE.</span>
            </h2>
          </div>

          <div className="lg:col-span-4 text-base sm:text-lg text-[#5c5b56] font-light leading-relaxed space-y-4">
            <p>
              The architecture opens gradually toward the landscape.
            </p>
            <p className="text-sm text-[#737169] leading-relaxed">
              Terraces follow the natural slope of the site, creating private spaces for morning light, long lunches and evenings overlooking the coast.
            </p>
          </div>
        </div>

        {/* Dual Parallax Large Visual Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 mb-16 lg:mb-20 items-stretch">
          {/* Infinity Pool Primary Photo */}
          <div className="lg:col-span-8 relative h-[50vh] sm:h-[65vh] overflow-hidden bg-[#e8e5dc] border border-black/5 shadow-xl">
            <img
              ref={poolImageRef}
              src={IMAGES.pool}
              alt="22m Cantilevered Infinity Pool overlooking Tyrrhenian Sea"
              className="w-full h-full object-cover will-change-transform brightness-95 photo-natural-tone"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/10 pointer-events-none" />
            <div className="absolute bottom-6 left-6 text-[10px] tracking-[0.3em] uppercase text-[#faf9f6] font-medium">
              The Horizon Pool • Heated Saltwater Basin
            </div>
          </div>

          {/* Sunset & Coastline Photo */}
          <div className="lg:col-span-4 relative h-[40vh] sm:h-[65vh] overflow-hidden bg-[#e8e5dc] border border-black/5 shadow-xl">
            <img
              ref={sunsetImageRef}
              src={IMAGES.sunsetAmalfi}
              alt="Amalfi Coast Sunset from Casa Aurelia"
              className="w-full h-full object-cover will-change-transform brightness-95 photo-natural-tone"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/10 pointer-events-none" />
            <div className="absolute bottom-6 left-6 text-[10px] tracking-[0.3em] uppercase text-[#faf9f6] font-medium">
              Western Sunset Aspect
            </div>
          </div>
        </div>

        {/* Three Pillars of Coastal Living */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-12 border-t border-[#dedad0]">
          {outdoorAmenities.map((item, index) => {
            const Icon = item.icon;
            return (
              <div key={index} className="space-y-3">
                <div className="flex items-center space-x-3">
                  <Icon className="w-4 h-4 text-[#5a5a40]" />
                  <h3 className="text-xs tracking-[0.25em] uppercase text-[#1a1a1a] font-semibold">
                    {item.title}
                  </h3>
                </div>
                <p className="text-xs sm:text-sm text-[#5c5b56] font-light leading-relaxed pl-7">
                  {item.desc}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
