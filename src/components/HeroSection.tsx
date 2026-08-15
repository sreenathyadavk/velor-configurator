import React, { useEffect, useRef } from 'react';
import { PROPERTY_INFO, IMAGES } from '../data/propertyData';
import { ChevronDown, MapPin } from 'lucide-react';
import gsap from 'gsap';

export const HeroSection: React.FC = () => {
  const heroRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLImageElement>(null);
  const textContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Initial calm cinematic entrance
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power2.out', duration: 1.8 } });

      // Image subtle scale down from 1.15 to 1.05 and fade in
      tl.fromTo(
        imageRef.current,
        { scale: 1.14, opacity: 0.7 },
        { scale: 1.04, opacity: 1, duration: 2.8, ease: 'sine.out' }
      );

      // Staggered luxury text reveal
      tl.fromTo(
        '.hero-fade',
        { y: 24, opacity: 0 },
        { y: 0, opacity: 1, stagger: 0.25, duration: 1.6 },
        '-=2.2'
      );
    }, heroRef);

    // Scroll parallax effect on hero image
    const handleScroll = () => {
      if (!imageRef.current || !heroRef.current) return;
      const scrollY = window.scrollY;
      const heroHeight = heroRef.current.offsetHeight;
      if (scrollY <= heroHeight) {
        const translateY = scrollY * 0.35;
        imageRef.current.style.transform = `scale(${1.04 + scrollY * 0.00015}) translateY(${translateY}px)`;
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });

    return () => {
      ctx.revert();
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const handleScrollClick = () => {
    const nextSection = document.getElementById('arrival');
    if (nextSection) {
      nextSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="hero"
      ref={heroRef}
      className="relative w-full h-screen min-h-[700px] flex items-center justify-center overflow-hidden bg-[#0c0e10]"
    >
      {/* Background Architectural Imagery with Parallax & Slow Drift */}
      <div className="absolute inset-0 w-full h-full overflow-hidden pointer-events-none">
        <img
          ref={imageRef}
          src={IMAGES.hero}
          alt="Casa Aurelia Amalfi Coast Mediterranean Residence"
          className="w-full h-full object-cover object-center will-change-transform brightness-90 contrast-[1.05] photo-natural-tone"
          loading="eager"
        />
        {/* Architectural atmospheric Natural Tones gradient overlays */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#1a1a1a]/90 via-black/30 to-black/40" />
        <div className="absolute inset-0 bg-[#3a3a30] mix-blend-overlay opacity-30 pointer-events-none" />
      </div>

      {/* Hero Content Staging */}
      <div
        ref={textContainerRef}
        className="relative z-10 max-w-5xl mx-auto px-6 sm:px-8 text-center flex flex-col items-center justify-center mt-12 sm:mt-8"
      >
        {/* Brand Eyebrow in Natural Tones Olive */}
        <div className="hero-fade mb-4 sm:mb-6 flex items-center space-x-3 text-xs tracking-[0.4em] uppercase text-[#e2dfd7] font-sans">
          <span className="w-8 h-[1px] bg-[#5a5a40]" />
          <span className="text-[#f2f0eb] font-medium tracking-[0.3em]">{PROPERTY_INFO.brand}</span>
          <span className="w-8 h-[1px] bg-[#5a5a40]" />
        </div>

        {/* Property Name */}
        <h1 className="hero-fade text-5xl sm:text-7xl md:text-8xl lg:text-9xl font-serif tracking-[0.1em] uppercase text-[#faf9f6] mb-4 sm:mb-6 drop-shadow-2xl">
          {PROPERTY_INFO.name}
        </h1>

        {/* Subtitle Statement */}
        <p className="hero-fade text-lg sm:text-2xl md:text-3xl font-serif italic font-light tracking-wide text-[#f2f0eb] max-w-2xl leading-relaxed mb-6 sm:mb-8 opacity-95">
          A private contemporary residence overlooking the Mediterranean.
        </p>

        {/* Coordinates & Location Pill */}
        <div className="hero-fade inline-flex items-center space-x-3 px-5 py-2 border border-white/20 bg-black/40 backdrop-blur-md rounded-full text-[11px] tracking-[0.25em] text-[#e8e5dc] uppercase">
          <MapPin className="w-3.5 h-3.5 text-[#e8e5dc]" />
          <span className="font-medium">AMALFI COAST / ITALY</span>
          <span className="text-white/40">•</span>
          <span className="text-[#c7c3b9]">{PROPERTY_INFO.coordinates}</span>
        </div>
      </div>

      {/* Bottom Scroll Indicator */}
      <div className="absolute bottom-8 sm:bottom-10 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center cursor-pointer group">
        <button
          id="hero-scroll-prompt"
          onClick={handleScrollClick}
          className="flex flex-col items-center space-y-2 text-[10px] tracking-[0.35em] text-[#d8d4cb] uppercase group-hover:text-white transition-colors focus:outline-none"
        >
          <span>Scroll to Discover</span>
          <div className="w-5 h-8 border border-white/40 rounded-full flex justify-center p-1 group-hover:border-white transition-colors">
            <div className="w-1 h-2 bg-white rounded-full animate-bounce mt-0.5" />
          </div>
        </button>
      </div>
    </section>
  );
};
