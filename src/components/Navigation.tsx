import React, { useState, useEffect } from 'react';
import { PROPERTY_INFO } from '../data/propertyData';
import { CREATOR_CONFIG } from '../data/creatorConfig';
import { Compass, Menu, X, ArrowUpRight } from 'lucide-react';

interface NavigationProps {
  onOpenViewing: () => void;
  activeSection: string;
}

export const Navigation: React.FC<NavigationProps> = ({ onOpenViewing, activeSection }) => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? (scrollY / docHeight) * 100 : 0;
      setScrollProgress(progress);
      setScrolled(scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'Arrival', href: '#arrival' },
    { label: 'The Residence', href: '#residence' },
    { label: 'Architecture', href: '#architecture' },
    { label: 'Rooms', href: '#rooms' },
    { label: 'Materials', href: '#materials' },
    { label: 'Floor Plan', href: '#floor-plan' },
    { label: 'Location', href: '#location' },
    { label: 'Specifications', href: '#details' },
  ];

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMenuOpen(false);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <header
        id="main-navigation"
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
          scrolled
            ? 'bg-[#faf9f6]/90 backdrop-blur-md border-b border-[#dedad0]/80 shadow-xs py-4 text-[#1a1a1a]'
            : 'bg-gradient-to-b from-black/60 via-black/20 to-transparent py-6 text-white'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 flex items-center justify-between">
          {/* Brand Logo & Subtle Creator Mark */}
          <div className="flex items-center space-x-6 sm:space-x-8">
            <a
              id="brand-logo-link"
              href="#hero"
              onClick={(e) => handleLinkClick(e, '#hero')}
              className="group flex flex-col items-start focus:outline-none"
            >
              <span className={`text-[10px] tracking-[0.35em] uppercase font-sans transition-colors ${
                scrolled ? 'text-[#5a5a40] group-hover:text-[#1a1a1a]' : 'text-[#d8d4cb] group-hover:text-white'
              }`}>
                {PROPERTY_INFO.brand}
              </span>
              <span className={`text-xl sm:text-2xl font-serif tracking-[0.2em] uppercase transition-colors ${
                scrolled ? 'text-[#1a1a1a] group-hover:text-[#5a5a40]' : 'text-white group-hover:text-[#d8d4cb]'
              }`}>
                {PROPERTY_INFO.name}
              </span>
            </a>

            {/* Subtle Creator Signature Mark in Header */}
            <div className={`hidden md:flex items-center pl-6 border-l transition-colors duration-300 ${
              scrolled ? 'border-[#dedad0]' : 'border-white/20'
            }`}>
              <span className={`text-[9px] tracking-[0.3em] uppercase font-mono transition-colors duration-300 select-none ${
                scrolled ? 'text-[#737169]' : 'text-[#d8d4cb]/80'
              }`}>
                {CREATOR_CONFIG.headerMark}
              </span>
            </div>
          </div>

          {/* Desktop Nav Links */}
          <nav className={`hidden lg:flex items-center space-x-8 text-[11px] tracking-[0.2em] uppercase ${
            scrolled ? 'text-[#5c5b56]' : 'text-[#d8d4cb]'
          }`}>
            {navLinks.slice(0, 6).map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => handleLinkClick(e, link.href)}
                className={`transition-colors duration-300 relative py-1 ${
                  scrolled
                    ? activeSection === link.href.substring(1) ? 'text-[#1a1a1a] font-medium' : 'hover:text-[#1a1a1a]'
                    : activeSection === link.href.substring(1) ? 'text-white font-medium' : 'hover:text-white'
                }`}
              >
                {link.label}
                {activeSection === link.href.substring(1) && (
                  <span className={`absolute bottom-0 left-0 w-full h-[1.5px] ${scrolled ? 'bg-[#5a5a40]' : 'bg-white'}`} />
                )}
              </a>
            ))}
          </nav>

          {/* Action Area: Price Tag & Viewing Request */}
          <div className="flex items-center space-x-4 sm:space-x-6">
            <div className="hidden sm:flex flex-col items-end">
              <span className={`text-[9px] tracking-[0.25em] uppercase ${scrolled ? 'text-[#737169]' : 'text-[#c2beb4]'}`}>Asking Value</span>
              <span className={`text-sm font-serif tracking-widest ${scrolled ? 'text-[#1a1a1a]' : 'text-white'}`}>{PROPERTY_INFO.priceFormatted}</span>
            </div>

            <button
              id="nav-viewing-button"
              onClick={onOpenViewing}
              className={`relative group overflow-hidden px-5 py-2.5 rounded-full text-[11px] tracking-[0.25em] uppercase transition-all duration-300 font-medium ${
                scrolled
                  ? 'bg-[#1a1a1a] text-[#faf9f6] hover:bg-[#5a5a40]'
                  : 'bg-white/90 text-[#1a1a1a] hover:bg-white backdrop-blur-sm'
              }`}
            >
              <span className="relative flex items-center space-x-2">
                <span>Private Viewing</span>
                <ArrowUpRight className="w-3.5 h-3.5 opacity-80 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </span>
            </button>

            {/* Mobile Menu Toggle */}
            <button
              id="mobile-menu-toggle"
              onClick={() => setMenuOpen(!menuOpen)}
              className={`lg:hidden p-2 transition-colors ${scrolled ? 'text-[#1a1a1a] hover:text-[#5a5a40]' : 'text-white hover:text-[#d8d4cb]'}`}
              aria-label="Toggle navigation menu"
            >
              {menuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Global Scroll Progress Line */}
        <div className="absolute bottom-0 left-0 w-full h-[2px] bg-[#dedad0]/40">
          <div
            className="h-full bg-[#5a5a40] transition-all duration-100 ease-out"
            style={{ width: `${scrollProgress}%` }}
          />
        </div>
      </header>

      {/* Mobile Drawer Menu */}
      <div
        id="mobile-drawer"
        className={`fixed inset-0 bg-[#faf9f6]/98 backdrop-blur-2xl z-40 lg:hidden flex flex-col justify-between p-8 pt-28 transition-all duration-700 ${
          menuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      >
        <div className="space-y-6">
          <div className="text-[10px] tracking-[0.3em] text-[#5a5a40] uppercase border-b border-[#dedad0] pb-3 flex items-center justify-between font-semibold font-mono">
            <span>{CREATOR_CONFIG.headerMark}</span>
            <span>{PROPERTY_INFO.locationName}</span>
          </div>

          <div className="flex flex-col space-y-4">
            {navLinks.map((link, idx) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => handleLinkClick(e, link.href)}
                className="text-2xl sm:text-3xl font-serif text-[#1a1a1a] hover:text-[#5a5a40] transition-colors flex items-baseline justify-between"
              >
                <span>{link.label}</span>
                <span className="text-xs font-sans text-[#737169] tracking-widest">0{idx + 1}</span>
              </a>
            ))}
          </div>
        </div>

        <div className="pt-8 border-t border-[#dedad0] space-y-4">
          <div className="flex justify-between items-center text-xs text-[#5c5b56]">
            <span className="uppercase tracking-wider">Asking Price</span>
            <span className="text-lg font-serif text-[#1a1a1a] font-medium">{PROPERTY_INFO.priceFormatted}</span>
          </div>
          <button
            onClick={() => {
              setMenuOpen(false);
              onOpenViewing();
            }}
            className="w-full bg-[#1a1a1a] text-[#faf9f6] py-3.5 rounded-full text-xs tracking-[0.25em] uppercase font-medium hover:bg-[#5a5a40] transition-colors"
          >
            Inquire for Private Presentation
          </button>
        </div>
      </div>
    </>
  );
};
