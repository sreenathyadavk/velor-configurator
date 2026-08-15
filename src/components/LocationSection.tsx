import React, { useState } from 'react';
import { LOCATION_POINTS, PROPERTY_INFO, IMAGES } from '../data/propertyData';
import { Compass, Navigation as NavIcon, Anchor, Car, Plane, MapPin } from 'lucide-react';

export const LocationSection: React.FC = () => {
  const [activePoint, setActivePoint] = useState(LOCATION_POINTS[0]);

  return (
    <section
      id="location"
      className="relative w-full py-28 lg:py-40 bg-[#f2f0eb] text-[#1a1a1a] overflow-hidden border-t border-[#dedad0]"
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        {/* Section Heading */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-start mb-16 lg:mb-20 border-b border-[#dedad0] pb-8">
          <div className="lg:col-span-3">
            <span className="text-xs tracking-[0.35em] text-[#5a5a40] uppercase font-sans font-semibold mb-2 block">
              09 — Regional Geography
            </span>
            <span className="text-[11px] tracking-[0.2em] text-[#737169] uppercase font-medium">
              Amalfi Coastline
            </span>
          </div>

          <div className="lg:col-span-5">
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-serif tracking-[0.05em] uppercase text-[#1a1a1a] leading-[1.08]">
              THE COAST,<br />
              <span className="italic font-light text-[#737169]">AT YOUR DOOR.</span>
            </h2>
          </div>

          <div className="lg:col-span-4 text-sm text-[#5c5b56] font-light leading-relaxed space-y-2">
            <p>
              Perched in absolute privacy on a dramatic promontory between Positano and Amalfi, with direct access by private road, funicular, and yacht mooring.
            </p>
            <p className="text-xs text-[#737169] uppercase tracking-widest font-mono font-medium">
              Coordinates: {PROPERTY_INFO.coordinates}
            </p>
          </div>
        </div>

        {/* Custom Architectural Stylized Cartography + Destinations Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Custom Architectural Map Vector Graphic */}
          <div className="lg:col-span-7 bg-[#faf9f6] border border-[#dedad0] p-6 sm:p-8 flex flex-col justify-between shadow-xl relative overflow-hidden">
            {/* Map Header */}
            <div className="flex items-center justify-between text-[10px] tracking-[0.25em] text-[#737169] uppercase border-b border-[#dedad0] pb-3 mb-4 font-semibold">
              <span className="flex items-center space-x-2">
                <Compass className="w-3.5 h-3.5 text-[#5a5a40]" />
                <span>Tyrrhenian Sea Hydrographic Chart</span>
              </span>
              <span>Campania, Italy</span>
            </div>

            {/* Stylized Coastal Contour Vector Map */}
            <div className="relative w-full h-[360px] sm:h-[420px] flex items-center justify-center bg-[#dbe8ef] border border-[#dedad0] overflow-hidden">
              {/* Map grid lines */}
              <div
                className="absolute inset-0 opacity-20"
                style={{
                  backgroundImage: 'linear-gradient(to right, #5a5a40 1px, transparent 1px), linear-gradient(to bottom, #5a5a40 1px, transparent 1px)',
                  backgroundSize: '40px 40px'
                }}
              />

              {/* Contour SVG representation */}
              <svg viewBox="0 0 600 400" className="w-full h-full object-contain select-none">
                {/* Sea body */}
                <rect x="0" y="0" width="600" height="400" fill="#d9e9f2" />

                {/* Coastal Landmass Curve */}
                <path
                  d="M -20,-20 L 620,-20 L 620,180 C 520,190 480,240 400,200 C 330,160 280,210 220,190 C 150,170 90,260 0,220 Z"
                  fill="#e5e1d5"
                  stroke="#5a5a40"
                  strokeWidth="2"
                />

                {/* Topographic depth contours */}
                <path
                  d="M 0,260 C 90,290 180,220 250,230 C 340,240 420,290 600,230"
                  fill="none"
                  stroke="#98b8cb"
                  strokeWidth="1.2"
                  strokeDasharray="3 3"
                />
                <path
                  d="M 0,310 C 140,330 220,270 330,300 C 440,320 520,350 600,290"
                  fill="none"
                  stroke="#87a6b8"
                  strokeWidth="1.2"
                />

                {/* Capri Island */}
                <ellipse cx="70" cy="310" rx="35" ry="18" fill="#e0dcce" stroke="#5a5a40" strokeWidth="1.5" />
                <text x="50" y="315" fill="#5c5b56" fontSize="10" letterSpacing="1" fontWeight="bold">CAPRI</text>

                {/* Major Towns */}
                <circle cx="160" cy="205" r="4" fill="#5a5a40" />
                <text x="135" y="195" fill="#1a1a1a" fontSize="9" letterSpacing="1" fontWeight="600">POSITANO</text>

                <circle cx="340" cy="180" r="4" fill="#5a5a40" />
                <text x="325" y="170" fill="#1a1a1a" fontSize="9" letterSpacing="1" fontWeight="600">AMALFI</text>

                <circle cx="410" cy="150" r="4" fill="#5a5a40" />
                <text x="400" y="140" fill="#1a1a1a" fontSize="9" letterSpacing="1" fontWeight="600">RAVELLO</text>

                {/* Casa Aurelia Epicenter Marker */}
                <circle cx="250" cy="195" r="8" fill="#5a5a40" fillOpacity="0.35" className="animate-ping" />
                <circle cx="250" cy="195" r="5" fill="#5a5a40" />
                <circle cx="250" cy="195" r="1.5" fill="#faf9f6]" />
                <text x="215" y="225" fill="#1a1a1a" fontSize="11" fontWeight="bold" letterSpacing="1.5">
                  ★ CASA AURELIA
                </text>

                {/* Water text */}
                <text x="380" y="340" fill="#688a9e" fontSize="11" letterSpacing="3" fontWeight="600">GULF OF SALERNO</text>
              </svg>

              {/* Pin indicator for active point */}
              <div className="absolute top-4 right-4 bg-[#faf9f6]/95 px-3 py-1.5 backdrop-blur-md border border-[#dedad0] text-[10px] tracking-widest text-[#1a1a1a] uppercase font-semibold shadow-sm">
                Selected: {activePoint.name}
              </div>
            </div>

            {/* Bottom note */}
            <div className="text-[10px] tracking-[0.2em] text-[#737169] uppercase pt-3 border-t border-[#dedad0] flex justify-between font-medium">
              <span>Private Helipad Readiness</span>
              <span>Deep-Draft Yacht Anchorage</span>
            </div>
          </div>

          {/* Location Transit Cards & Key Distances */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-4">
            <span className="text-[10px] tracking-[0.3em] uppercase text-[#737169] block font-semibold">
              Key Transit Destinations
            </span>

            <div className="space-y-3">
              {LOCATION_POINTS.map((loc) => {
                const isSelected = activePoint.id === loc.id;
                return (
                  <button
                    key={loc.id}
                    onClick={() => setActivePoint(loc)}
                    className={`w-full text-left p-4 sm:p-5 border transition-all duration-300 ${
                      isSelected
                        ? 'border-[#5a5a40] bg-[#e8e5dc] text-[#1a1a1a] shadow-md'
                        : 'border-[#dedad0] bg-[#faf9f6] text-[#5c5b56] hover:border-[#5a5a40] hover:text-[#1a1a1a]'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-xs tracking-[0.2em] text-[#5a5a40] uppercase font-mono font-semibold">
                        {loc.travelTime}
                      </span>
                      <span className="text-[10px] tracking-wider uppercase text-[#737169] font-medium">
                        {loc.distance}
                      </span>
                    </div>

                    <h3 className="text-base sm:text-lg font-serif tracking-wider uppercase text-[#1a1a1a]">
                      {loc.name}
                    </h3>

                    <p className="text-xs text-[#737169] mt-1 font-light">
                      {loc.mode}
                    </p>

                    {isSelected && (
                      <p className="text-xs text-[#5c5b56] mt-3 pt-3 border-t border-[#dedad0] font-light leading-relaxed animate-fadeIn">
                        {loc.description}
                      </p>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
