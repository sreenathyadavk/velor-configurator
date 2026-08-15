import React, { useEffect, useRef } from 'react';
import { IMAGES } from '../data/propertyData';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export const ArrivalSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const imageWrapperRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLImageElement>(null);
  const textRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Scroll-triggered expansion of the architectural image
      if (imageWrapperRef.current && imageRef.current) {
        gsap.fromTo(
          imageWrapperRef.current,
          {
            scale: 0.88,
            borderRadius: '12px',
            opacity: 0.85
          },
          {
            scale: 1,
            borderRadius: '0px',
            opacity: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top bottom',
              end: 'center center',
              scrub: 1.2,
            }
          }
        );

        // Subtle inner image parallax
        gsap.fromTo(
          imageRef.current,
          { scale: 1.25, y: -40 },
          {
            scale: 1.05,
            y: 30,
            ease: 'none',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
            }
          }
        );
      }

      // Editorial text reveal on scroll
      if (textRef.current) {
        gsap.fromTo(
          textRef.current.querySelectorAll('.arrival-text-elem'),
          { y: 40, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            stagger: 0.2,
            duration: 1.2,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: textRef.current,
              start: 'top 80%',
              toggleActions: 'play none none reverse',
            }
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="arrival"
      ref={sectionRef}
      className="relative w-full min-h-screen py-24 lg:py-36 bg-[#faf9f6] text-[#1a1a1a] flex flex-col justify-center overflow-hidden border-t border-[#dedad0]"
    >
      {/* Top Section Header */}
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 w-full mb-16 lg:mb-20">
        <div ref={textRef} className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-start">
          {/* Section Number & Phase */}
          <div className="arrival-text-elem lg:col-span-3 flex flex-col">
            <span className="text-xs tracking-[0.3em] text-[#5a5a40] uppercase font-sans font-semibold mb-2">01 — Spatial Entry</span>
            <span className="text-[11px] tracking-[0.2em] text-[#737169] uppercase font-medium">Amalfi Promontory</span>
          </div>

          {/* Heading */}
          <div className="arrival-text-elem lg:col-span-5">
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-serif tracking-[0.05em] text-[#1a1a1a] uppercase leading-[1.08]">
              THE ART<br />
              <span className="italic font-light text-[#5c5b56]">OF ARRIVAL.</span>
            </h2>
          </div>

          {/* Editorial Narrative */}
          <div className="arrival-text-elem lg:col-span-4 space-y-4 text-[#5c5b56] text-base sm:text-lg font-light leading-relaxed">
            <p>
              Hidden above the coastline, Casa Aurelia is designed as a sequence of spaces rather than a single destination.
            </p>
            <p className="text-sm text-[#737169] leading-relaxed">
              Stone, glass and warm timber frame uninterrupted views of the sea, while the landscape becomes part of the architecture itself.
            </p>
          </div>
        </div>
      </div>

      {/* Expanding Architectural Image Container */}
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          ref={imageWrapperRef}
          className="relative w-full h-[55vh] sm:h-[65vh] lg:h-[75vh] overflow-hidden bg-[#e8e5dc] shadow-xl border border-black/5"
        >
          <img
            ref={imageRef}
            src={IMAGES.arrival}
            alt="Casa Aurelia arrival courtyard and stone gate"
            className="w-full h-full object-cover object-center will-change-transform brightness-95 photo-natural-tone"
            loading="lazy"
          />
          {/* Subtle gradient vignette */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/20 pointer-events-none" />

          {/* Minimalist Photo Caption */}
          <div className="absolute bottom-6 left-6 sm:bottom-8 sm:left-8 z-10 flex items-center space-x-3 text-[10px] tracking-[0.3em] uppercase text-[#faf9f6]/95">
            <span className="w-2 h-2 rounded-full bg-[#5a5a40]" />
            <span className="font-medium">Monolithic Stone Entrance & Olive Gate</span>
          </div>

          <div className="absolute bottom-6 right-6 sm:bottom-8 sm:right-8 z-10 hidden sm:block text-[10px] tracking-[0.25em] uppercase text-[#d8d4cb]">
            Elevation 210M • Tyrrhenian Coast
          </div>
        </div>
      </div>
    </section>
  );
};
