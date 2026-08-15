import React, { useEffect, useRef, useState } from 'react';
import { ROOMS_GALLERY } from '../data/propertyData';
import { RoomItem } from '../types';
import { ArrowRight, ArrowLeft, Maximize2, Sparkles, Compass } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export const InteriorWalkthrough: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [selectedRoom, setSelectedRoom] = useState<RoomItem | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const isMobile = window.innerWidth < 1024;
    const ctx = gsap.context(() => {
      if (!isMobile && scrollContainerRef.current && containerRef.current) {
        const sections = gsap.utils.toArray<HTMLElement>('.horizontal-room-card');
        const totalWidth = scrollContainerRef.current.scrollWidth - window.innerWidth;

        const pinAnim = gsap.to(scrollContainerRef.current, {
          x: () => -totalWidth,
          ease: 'none',
          scrollTrigger: {
            trigger: containerRef.current,
            pin: true,
            scrub: 1.1,
            start: 'top top',
            end: () => `+=${totalWidth * 1.25}`,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              const currentIdx = Math.min(
                sections.length - 1,
                Math.floor(self.progress * sections.length)
              );
              setActiveIndex(currentIdx);
            },
          },
        });

        return () => {
          pinAnim.scrollTrigger?.kill();
        };
      }
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="rooms"
      ref={containerRef}
      className="relative w-full bg-[#f2f0eb] text-[#1a1a1a] overflow-hidden border-t border-[#dedad0]"
    >
      {/* Intro Header */}
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 pt-24 lg:pt-32 pb-12 flex flex-col md:flex-row md:items-end justify-between border-b border-[#dedad0]">
        <div>
          <span className="text-xs tracking-[0.35em] text-[#5a5a40] uppercase font-sans font-semibold mb-3 block">
            04 — Interior Sequence
          </span>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-serif tracking-[0.05em] uppercase text-[#1a1a1a]">
            THE PRIVATE<br />
            <span className="italic font-light text-[#737169]">SANCTUARIES.</span>
          </h2>
        </div>
        <div className="mt-4 md:mt-0 flex items-center space-x-6 text-xs tracking-[0.2em] text-[#737169] uppercase">
          <span className="hidden lg:inline-flex items-center space-x-2">
            <span>Scroll vertically to traverse interior sequence</span>
            <ArrowRight className="w-4 h-4 text-[#5a5a40] animate-pulse" />
          </span>
          <div className="flex items-center space-x-2 text-[#5a5a40] font-mono font-semibold">
            <span>0{activeIndex + 1}</span>
            <span className="text-[#a5a095]">/</span>
            <span className="text-[#737169]">0{ROOMS_GALLERY.length}</span>
          </div>
        </div>
      </div>

      {/* Horizontal Scroll Track (Desktop) / Vertical Stack (Mobile) */}
      <div className="relative w-full overflow-hidden">
        <div
          ref={scrollContainerRef}
          className="flex flex-col lg:flex-row lg:h-[82vh] items-stretch px-6 sm:px-8 lg:px-12 py-8 lg:py-12 space-y-16 lg:space-y-0 lg:space-x-12 w-full lg:w-max will-change-transform"
        >
          {ROOMS_GALLERY.map((room, index) => (
            <div
              key={room.id}
              className="horizontal-room-card flex-shrink-0 w-full lg:w-[78vw] xl:w-[70vw] max-w-5xl h-auto lg:h-full flex flex-col lg:flex-row bg-[#faf9f6] border border-[#dedad0] overflow-hidden group shadow-xl transition-all duration-500 hover:border-[#5a5a40]"
            >
              {/* Room Large Photography Frame */}
              <div className="relative w-full lg:w-3/5 h-[42vh] sm:h-[50vh] lg:h-full overflow-hidden bg-[#e8e5dc]">
                <img
                  src={room.image}
                  alt={room.title}
                  className="w-full h-full object-cover object-center brightness-95 group-hover:scale-105 transition-transform duration-1000 ease-out photo-natural-tone"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent pointer-events-none" />

                {/* Aspect Badge */}
                <div className="absolute top-4 left-4 z-10 flex items-center space-x-2 px-3 py-1 bg-[#faf9f6]/95 backdrop-blur-md text-[10px] tracking-[0.25em] uppercase text-[#1a1a1a] font-semibold border border-black/5">
                  <Compass className="w-3 h-3 text-[#5a5a40]" />
                  <span>{room.aspect}</span>
                </div>

                {/* Inspect Button */}
                <button
                  onClick={() => setSelectedRoom(room)}
                  className="absolute bottom-4 right-4 z-10 p-2.5 bg-[#faf9f6]/90 backdrop-blur-md text-[#1a1a1a] hover:bg-[#1a1a1a] hover:text-[#faf9f6] transition-all rounded-full"
                  title="Expand room architectural details"
                >
                  <Maximize2 className="w-4 h-4" />
                </button>
              </div>

              {/* Room Editorial Info & Specifications */}
              <div className="w-full lg:w-2/5 p-6 sm:p-8 lg:p-10 flex flex-col justify-between space-y-6">
                <div>
                  {/* Number & Subtitle */}
                  <div className="flex items-baseline justify-between border-b border-[#dedad0] pb-4 mb-6">
                    <span className="text-3xl sm:text-4xl font-serif text-[#1a1a1a] font-light">
                      {room.number}
                    </span>
                    <span className="text-[10px] tracking-[0.25em] text-[#737169] uppercase font-sans font-semibold">
                      {room.dimensions}
                    </span>
                  </div>

                  {/* Room Title */}
                  <h3 className="text-2xl sm:text-3xl font-serif tracking-[0.05em] uppercase text-[#1a1a1a] mb-1">
                    {room.title}
                  </h3>
                  <p className="text-xs tracking-[0.2em] text-[#5a5a40] uppercase font-semibold mb-4">
                    {room.subtitle}
                  </p>

                  {/* Narrative Description */}
                  <p className="text-sm sm:text-base text-[#5c5b56] font-light leading-relaxed mb-6">
                    {room.description}
                  </p>

                  {/* Key Highlights */}
                  <div className="space-y-2 mb-6">
                    <span className="text-[10px] tracking-[0.3em] uppercase text-[#737169] block font-semibold">
                      Architectural Highlights
                    </span>
                    <ul className="space-y-1.5 text-xs text-[#5c5b56] font-light">
                      {room.highlights.map((h, i) => (
                        <li key={i} className="flex items-start space-x-2">
                          <span className="text-[#5a5a40] mt-0.5">•</span>
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Materials Footer */}
                <div className="pt-4 border-t border-[#dedad0] flex flex-wrap gap-2">
                  {room.materials.map((mat, i) => (
                    <span
                      key={i}
                      className="px-2.5 py-1 bg-[#f2f0eb] text-[10px] tracking-wider uppercase text-[#5c5b56] border border-[#dedad0] font-medium"
                    >
                      {mat}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Room Detail Modal (if user clicks Expand) */}
      {selectedRoom && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 lg:p-12">
          <div className="relative w-full max-w-4xl bg-[#faf9f6] text-[#1a1a1a] border border-[#dedad0] p-6 sm:p-10 shadow-2xl overflow-y-auto max-h-[90vh]">
            <button
              onClick={() => setSelectedRoom(null)}
              className="absolute top-6 right-6 text-[#737169] hover:text-[#1a1a1a] text-xs tracking-[0.2em] uppercase font-semibold"
            >
              [ Close ✕ ]
            </button>

            <div className="mb-6">
              <span className="text-xs text-[#5a5a40] tracking-[0.3em] uppercase font-sans font-semibold">
                Room {selectedRoom.number} Architectural Spec
              </span>
              <h3 className="text-3xl sm:text-4xl font-serif uppercase tracking-wider text-[#1a1a1a] mt-1">
                {selectedRoom.title}
              </h3>
              <p className="text-xs tracking-[0.2em] text-[#737169] uppercase mt-1 font-medium">
                {selectedRoom.dimensions} • {selectedRoom.aspect}
              </p>
            </div>

            <div className="h-72 sm:h-96 w-full overflow-hidden mb-6 border border-[#dedad0]">
              <img
                src={selectedRoom.image}
                alt={selectedRoom.title}
                className="w-full h-full object-cover photo-natural-tone"
              />
            </div>

            <p className="text-base text-[#5c5b56] font-light leading-relaxed mb-6">
              {selectedRoom.description}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4 border-t border-[#dedad0]">
              <div>
                <h4 className="text-xs tracking-[0.25em] uppercase text-[#5a5a40] mb-2 font-semibold">
                  Custom Engineering
                </h4>
                <ul className="space-y-1.5 text-xs text-[#5c5b56]">
                  {selectedRoom.highlights.map((h, i) => (
                    <li key={i}>— {h}</li>
                  ))}
                </ul>
              </div>
              <div>
                <h4 className="text-xs tracking-[0.25em] uppercase text-[#5a5a40] mb-2 font-semibold">
                  Material Palette
                </h4>
                <ul className="space-y-1.5 text-xs text-[#5c5b56]">
                  {selectedRoom.materials.map((m, i) => (
                    <li key={i}>— {m}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
