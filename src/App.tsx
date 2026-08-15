/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import { Navigation } from './components/Navigation';
import { HeroSection } from './components/HeroSection';
import { ArrivalSection } from './components/ArrivalSection';
import { ResidenceOverview } from './components/ResidenceOverview';
import { ArchitectureSection } from './components/ArchitectureSection';
import { InteriorWalkthrough } from './components/InteriorWalkthrough';
import { MaterialsSection } from './components/MaterialsSection';
import { OutdoorSection } from './components/OutdoorSection';
import { FloorPlanSection } from './components/FloorPlanSection';
import { CinematicWalkthrough } from './components/CinematicWalkthrough';
import { LocationSection } from './components/LocationSection';
import { PropertyDetailsSection } from './components/PropertyDetailsSection';
import { FinalCTA } from './components/FinalCTA';
import { ProjectCreditsFooter } from './components/ProjectCreditsFooter';
import { CreatorCornerMark } from './components/CreatorCornerMark';
import { PrivateViewingModal } from './components/PrivateViewingModal';
import { CustomCursor } from './components/CustomCursor';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const [viewingModalOpen, setViewingModalOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');

  useEffect(() => {
    // Refresh GSAP ScrollTrigger on load and resize
    const handleResize = () => {
      ScrollTrigger.refresh();
    };

    window.addEventListener('resize', handleResize);
    
    // Initial refresh after assets load
    const timer = setTimeout(() => {
      ScrollTrigger.refresh();
    }, 500);

    // Active section spy for navigation
    const sections = [
      'hero',
      'arrival',
      'residence',
      'architecture',
      'rooms',
      'materials',
      'outdoors',
      'floor-plan',
      'walkthrough',
      'location',
      'details',
      'inquire'
    ];
    
    const handleScrollSpy = () => {
      const scrollPosition = window.scrollY + window.innerHeight * 0.35;
      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i]);
        if (el && el.offsetTop <= scrollPosition) {
          setActiveSection(sections[i]);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScrollSpy, { passive: true });
    handleScrollSpy();

    return () => {
      clearTimeout(timer);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('scroll', handleScrollSpy);
    };
  }, []);

  return (
    <div className="relative min-h-screen bg-[#f2f0eb] text-[#1a1a1a] antialiased selection:bg-[#5a5a40] selection:text-[#faf9f6]">
      {/* Subtle Desktop Contextual Cursor */}
      <CustomCursor />

      {/* Luxury Estate Fixed Navigation */}
      <Navigation
        onOpenViewing={() => setViewingModalOpen(true)}
        activeSection={activeSection}
      />

      {/* 01 — OPENING / HERO */}
      <HeroSection />

      {/* 02 — ARRIVAL */}
      <ArrivalSection />

      {/* 03 — THE RESIDENCE */}
      <ResidenceOverview />

      {/* 04 — ARCHITECTURE */}
      <ArchitectureSection />

      {/* 05 & 06 — INTERIOR & HORIZONTAL ROOM GALLERY */}
      <InteriorWalkthrough />

      {/* 07 — MATERIALS */}
      <MaterialsSection />

      {/* 08 — OUTDOOR EXPERIENCE */}
      <OutdoorSection />

      {/* 09 — INTERACTIVE FLOOR PLAN */}
      <FloorPlanSection />

      {/* 10 — SPATIAL SEQUENCE WALKTHROUGH */}
      <CinematicWalkthrough />

      {/* 11 — LOCATION */}
      <LocationSection />

      {/* 12 & 13 — PROPERTY DETAILS & MONUMENTAL PRICE REVEAL */}
      <PropertyDetailsSection />

      {/* 14 — FINAL CTA */}
      <FinalCTA onOpenViewing={() => setViewingModalOpen(true)} />

      {/* 15 — CREATOR SIGNATURE, PROJECT CREDITS & MINIMAL FOOTER */}
      <ProjectCreditsFooter />

      {/* Subtle Creator Corner Mark */}
      <CreatorCornerMark />

      {/* Confidential Private Viewing Modal */}
      <PrivateViewingModal
        isOpen={viewingModalOpen}
        onClose={() => setViewingModalOpen(false)}
      />
    </div>
  );
}
