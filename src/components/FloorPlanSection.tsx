import React, { useState } from 'react';
import { FLOOR_PLAN_AREAS } from '../data/propertyData';
import { FloorPlanArea } from '../types';
import { Layers, Maximize, Eye, Compass } from 'lucide-react';

export const FloorPlanSection: React.FC = () => {
  const [activeArea, setActiveArea] = useState<FloorPlanArea>(FLOOR_PLAN_AREAS[3]); // Default to Great Salon
  const [selectedLevel, setSelectedLevel] = useState<'All' | 'Upper Belvedere' | 'Lower Horizon Deck'>('All');

  const filteredAreas = selectedLevel === 'All'
    ? FLOOR_PLAN_AREAS
    : FLOOR_PLAN_AREAS.filter((a) => a.level === selectedLevel);

  return (
    <section
      id="floor-plan"
      className="relative w-full py-28 lg:py-40 bg-[#faf9f6] text-[#1a1a1a] overflow-hidden border-t border-[#dedad0]"
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        {/* Section Heading */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-start mb-16 lg:mb-20 border-b border-[#dedad0] pb-10">
          <div className="lg:col-span-3">
            <span className="text-xs tracking-[0.35em] text-[#5a5a40] uppercase font-sans font-semibold mb-2 block">
              07 — Spatial Anatomy
            </span>
            <span className="text-[11px] tracking-[0.2em] text-[#737169] uppercase font-medium">
              Architectural Blueprints
            </span>
          </div>

          <div className="lg:col-span-5">
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-serif tracking-[0.05em] uppercase text-[#1a1a1a] leading-[1.08]">
              THE RESIDENCE,<br />
              <span className="italic font-light text-[#737169]">BY DESIGN.</span>
            </h2>
          </div>

          <div className="lg:col-span-4 flex flex-col justify-between space-y-4">
            <p className="text-sm text-[#5c5b56] font-light leading-relaxed">
              Explore the architectural circulation and relationship between interior shelter and outdoor Mediterranean cantilever terraces.
            </p>
            {/* Level Selector Tabs */}
            <div className="flex items-center space-x-2 pt-2">
              {(['All', 'Upper Belvedere', 'Lower Horizon Deck'] as const).map((lvl) => (
                <button
                  key={lvl}
                  onClick={() => setSelectedLevel(lvl)}
                  className={`px-3 py-1.5 text-[10px] tracking-[0.2em] uppercase transition-all rounded-full font-medium ${
                    selectedLevel === lvl
                      ? 'bg-[#1a1a1a] text-[#faf9f6]'
                      : 'bg-[#f2f0eb] text-[#5c5b56] hover:text-[#1a1a1a] border border-[#dedad0]'
                  }`}
                >
                  {lvl}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Interactive Floor Plan Board */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          {/* Stylized Architectural CAD Canvas with Hotspots */}
          <div className="lg:col-span-7 bg-[#f2f0eb] border border-[#dedad0] p-6 sm:p-8 relative min-h-[440px] sm:min-h-[520px] flex flex-col justify-between shadow-xl">
            {/* Blueprint Header info */}
            <div className="flex items-center justify-between text-[10px] tracking-[0.25em] text-[#737169] uppercase border-b border-[#dedad0] pb-3 mb-4 font-semibold">
              <span className="flex items-center space-x-2">
                <Layers className="w-3.5 h-3.5 text-[#5a5a40]" />
                <span>Plan Scale: 1:100 Metric</span>
              </span>
              <span className="flex items-center space-x-1">
                <Compass className="w-3.5 h-3.5 text-[#5a5a40]" />
                <span>South Axis — Mediterranean Sea</span>
              </span>
            </div>

            {/* Stylized Architectural Vector Blueprint */}
            <div className="relative w-full flex-1 flex items-center justify-center my-4 overflow-hidden border border-[#dedad0] bg-[#faf9f6] p-4 shadow-inner">
              {/* Architectural Grid Lines */}
              <div
                className="absolute inset-0 opacity-20 pointer-events-none"
                style={{
                  backgroundImage: 'radial-gradient(#5a5a40 1px, transparent 1px)',
                  backgroundSize: '24px 24px'
                }}
              />

              {/* Architectural SVG Floor Layout */}
              <svg
                viewBox="0 0 500 360"
                className="w-full h-auto max-h-[360px] select-none"
                fill="none"
                stroke="currentColor"
              >
                {/* Outer Cliff Boundary */}
                <path
                  d="M 30,330 C 120,320 280,340 470,310"
                  stroke="#8e897e"
                  strokeWidth="1.5"
                  strokeDasharray="4 4"
                />
                <text x="350" y="340" fill="#737169" fontSize="9" letterSpacing="2" fontWeight="600">CLIFF EDGE TO SEA</text>

                {/* Lower Level Slab Outline */}
                <rect
                  x="80"
                  y="150"
                  width="340"
                  height="130"
                  stroke="#5a5a40"
                  strokeWidth="1.5"
                  fill="#e8e5dc"
                  fillOpacity="0.5"
                />

                {/* Upper Belvedere Cantilever Slab */}
                <rect
                  x="60"
                  y="50"
                  width="360"
                  height="90"
                  stroke="#1a1a1a"
                  strokeWidth="1.8"
                  fill="#dfdbd0"
                  fillOpacity="0.7"
                />

                {/* Room Internal Partitions */}
                <line x1="170" y1="50" x2="170" y2="140" stroke="#737169" strokeWidth="1.2" />
                <line x1="310" y1="50" x2="310" y2="140" stroke="#737169" strokeWidth="1.2" />
                <line x1="200" y1="150" x2="200" y2="280" stroke="#737169" strokeWidth="1.2" />
                <line x1="340" y1="150" x2="340" y2="280" stroke="#737169" strokeWidth="1.2" />

                {/* Pool Basin Projection */}
                <rect
                  x="150"
                  y="285"
                  width="200"
                  height="30"
                  stroke="#4e7080"
                  strokeWidth="1.5"
                  fill="#c8dce6"
                  fillOpacity="0.8"
                />
                <text x="210" y="304" fill="#3a5a6a" fontSize="8" letterSpacing="2" fontWeight="bold">22M INFINITY POOL</text>

                {/* Room Labels Inside Vector */}
                <text x="80" y="95" fill="#5c5b56" fontSize="8" letterSpacing="1" fontWeight="600">01 ARRIVAL</text>
                <text x="200" y="95" fill="#5c5b56" fontSize="8" letterSpacing="1" fontWeight="600">03 GUEST SUITES</text>
                <text x="330" y="95" fill="#5c5b56" fontSize="8" letterSpacing="1" fontWeight="600">02 MASTER SUITE</text>
                <text x="100" y="215" fill="#5c5b56" fontSize="8" letterSpacing="1" fontWeight="600">05 KITCHEN</text>
                <text x="230" y="215" fill="#5c5b56" fontSize="8" letterSpacing="1" fontWeight="600">04 SALONE</text>
                <text x="360" y="215" fill="#5c5b56" fontSize="8" letterSpacing="1" fontWeight="600">06 LOGGIA</text>
              </svg>

              {/* Interactive Dynamic Hotspot Markers */}
              {filteredAreas.map((area) => {
                const isActive = activeArea.id === area.id;
                return (
                  <button
                    key={area.id}
                    onClick={() => setActiveArea(area)}
                    style={{ left: `${area.coords.x}%`, top: `${area.coords.y}%` }}
                    className="absolute -translate-x-1/2 -translate-y-1/2 group focus:outline-none z-20 cursor-pointer"
                    title={area.name}
                  >
                    <div
                      className={`relative flex items-center justify-center transition-all duration-300 rounded-full ${
                        isActive
                          ? 'w-8 h-8 bg-[#5a5a40] text-[#faf9f6] shadow-lg scale-110'
                          : 'w-6 h-6 bg-[#faf9f6] text-[#5a5a40] border border-[#5a5a40] hover:scale-125'
                      }`}
                    >
                      <span className="text-[10px] font-bold font-mono">
                        {area.number}
                      </span>
                      {isActive && (
                        <span className="absolute -inset-1 rounded-full border border-[#5a5a40] animate-ping opacity-60 pointer-events-none" />
                      )}
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Hotspot Quick Selector Pills */}
            <div className="flex flex-wrap gap-2 pt-3 border-t border-[#dedad0]">
              {FLOOR_PLAN_AREAS.map((a) => (
                <button
                  key={a.id}
                  onClick={() => setActiveArea(a)}
                  className={`text-[10px] tracking-wider uppercase px-2.5 py-1 transition-colors rounded-xs font-medium ${
                    activeArea.id === a.id
                      ? 'bg-[#1a1a1a] text-[#faf9f6]'
                      : 'text-[#5c5b56] bg-[#faf9f6] hover:text-[#1a1a1a] border border-[#dedad0]'
                  }`}
                >
                  {a.number} {a.name.split(' ')[0]}
                </button>
              ))}
            </div>
          </div>

          {/* Active Hotspot Detailed Architectural Spec Panel */}
          <div className="lg:col-span-5 bg-[#f2f0eb] border border-[#dedad0] p-6 sm:p-8 flex flex-col justify-between shadow-xl">
            <div>
              {/* Header Number & Area */}
              <div className="flex items-baseline justify-between border-b border-[#dedad0] pb-4 mb-6">
                <div>
                  <span className="text-[10px] tracking-[0.3em] uppercase text-[#5a5a40] block mb-1 font-semibold">
                    Zone {activeArea.number} • {activeArea.level}
                  </span>
                  <h3 className="text-2xl sm:text-3xl font-serif tracking-[0.05em] uppercase text-[#1a1a1a]">
                    {activeArea.name}
                  </h3>
                </div>
                <span className="text-lg font-serif text-[#1a1a1a] tracking-widest font-medium">
                  {activeArea.area}
                </span>
              </div>

              {/* Area Visual Preview */}
              <div className="relative h-48 sm:h-56 w-full overflow-hidden mb-6 border border-black/5 bg-[#e8e5dc]">
                <img
                  key={activeArea.id}
                  src={activeArea.image}
                  alt={activeArea.name}
                  className="w-full h-full object-cover animate-fadeIn duration-500 brightness-95 photo-natural-tone"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent pointer-events-none" />
                <div className="absolute bottom-3 left-3 text-[9px] tracking-widest uppercase text-[#1a1a1a] bg-[#faf9f6]/95 px-2 py-0.5 backdrop-blur-xs font-semibold">
                  Active Spatial Visual
                </div>
              </div>

              {/* Description */}
              <p className="text-sm text-[#5c5b56] font-light leading-relaxed mb-6">
                {activeArea.description}
              </p>

              {/* Spatial Features List */}
              <div className="space-y-2">
                <span className="text-[10px] tracking-[0.25em] uppercase text-[#737169] block font-semibold">
                  Configured Amenities
                </span>
                <ul className="space-y-1.5 text-xs text-[#5c5b56]">
                  {activeArea.features.map((feat, idx) => (
                    <li key={idx} className="flex items-center space-x-2">
                      <span className="w-1.5 h-1.5 bg-[#5a5a40] rounded-full" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Bottom Inquire Context Note */}
            <div className="pt-6 border-t border-[#dedad0] mt-6 text-[10px] tracking-[0.2em] text-[#737169] uppercase flex justify-between items-center">
              <span>Full CAD Drawings available on request</span>
              <span className="text-[#5a5a40] font-semibold">Confidential</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
