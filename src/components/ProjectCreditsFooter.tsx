import React from 'react';
import { CREATOR_CONFIG } from '../data/creatorConfig';
import { ArrowUpRight, ArrowRight, Code2, Sparkles, Layers, Terminal } from 'lucide-react';

export const ProjectCreditsFooter: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer
      id="credits"
      className="relative w-full bg-[#141514] text-[#faf9f6] pt-24 pb-16 px-6 sm:px-8 lg:px-12 border-t border-[#2a2b27] overflow-hidden"
    >
      {/* Background Architectural Accent */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#5a5a40]/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto space-y-20">
        {/* Top Segment: Portfolio CTA & Project Inception */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start border-b border-[#2a2b27] pb-16">
          <div className="lg:col-span-6 space-y-6">
            <div className="flex items-center space-x-3">
              <span className="w-2 h-2 rounded-full bg-[#5a5a40]" />
              <span className="text-[10px] tracking-[0.35em] uppercase text-[#a6a297] font-mono">
                Creator Portfolio Showcase
              </span>
            </div>

            <h3 className="text-3xl sm:text-4xl lg:text-5xl font-serif tracking-[0.04em] uppercase text-[#faf9f6] leading-tight">
              DESIGNED & CRAFTED BY<br />
              <span className="text-[#c7beaf] italic font-light">{CREATOR_CONFIG.name}.</span>
            </h3>

            <p className="text-sm sm:text-base text-[#a6a297] font-light max-w-lg leading-relaxed">
              {CREATOR_CONFIG.project.note} Built to showcase modern frontend engineering, GSAP scroll choreographies, interactive CAD vector floor plans, and refined editorial art direction.
            </p>

            {/* Portfolio Exploration CTA */}
            <div className="pt-2 flex flex-wrap items-center gap-4 sm:gap-6">
              <a
                href={CREATOR_CONFIG.links.portfolio}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center space-x-3 px-6 py-3 bg-[#faf9f6] text-[#1a1a1a] rounded-full text-xs tracking-[0.25em] uppercase font-semibold hover:bg-[#5a5a40] hover:text-[#faf9f6] transition-all duration-300 shadow-lg"
              >
                <span>Explore The Portfolio</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </a>

              <div className="flex items-center space-x-4">
                <a
                  href={CREATOR_CONFIG.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center space-x-1.5 text-xs tracking-[0.2em] uppercase text-[#a6a297] hover:text-[#faf9f6] transition-colors py-2"
                >
                  <span>GitHub</span>
                  <ArrowUpRight className="w-3.5 h-3.5 opacity-70" />
                </a>

                <span className="text-[#3d3d37]">•</span>

                <a
                  href={CREATOR_CONFIG.links.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center space-x-1.5 text-xs tracking-[0.2em] uppercase text-[#a6a297] hover:text-[#faf9f6] transition-colors py-2"
                >
                  <span>LinkedIn</span>
                  <ArrowUpRight className="w-3.5 h-3.5 opacity-70" />
                </a>
              </div>
            </div>
          </div>

          {/* Project Technical Dossier / Credits Grid */}
          <div className="lg:col-span-6 grid grid-cols-2 sm:grid-cols-2 gap-x-8 gap-y-10 lg:pl-12 lg:border-l border-[#2a2b27]">
            {/* Project Title */}
            <div>
              <span className="text-[10px] tracking-[0.3em] uppercase text-[#737169] block mb-2 font-mono">
                Project
              </span>
              <span className="text-base sm:text-lg font-serif text-[#faf9f6] tracking-wider uppercase block font-medium">
                {CREATOR_CONFIG.project.title}
              </span>
              <span className="text-[11px] text-[#a6a297] tracking-wider font-light block mt-0.5">
                {CREATOR_CONFIG.project.subtitle}
              </span>
            </div>

            {/* Role */}
            <div>
              <span className="text-[10px] tracking-[0.3em] uppercase text-[#737169] block mb-2 font-mono">
                Role
              </span>
              <span className="text-xs sm:text-sm font-sans text-[#faf9f6] tracking-wider uppercase block font-medium leading-relaxed">
                {CREATOR_CONFIG.role}
              </span>
            </div>

            {/* Technology Stack */}
            <div>
              <span className="text-[10px] tracking-[0.3em] uppercase text-[#737169] block mb-2 font-mono">
                Technology
              </span>
              <div className="flex flex-wrap gap-1.5 pt-1">
                {CREATOR_CONFIG.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="text-[10px] tracking-wider uppercase text-[#c7beaf] bg-[#222421] px-2.5 py-1 rounded-sm border border-[#333630] font-mono"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* Year & Signature */}
            <div>
              <span className="text-[10px] tracking-[0.3em] uppercase text-[#737169] block mb-2 font-mono">
                Year
              </span>
              <span className="text-base sm:text-lg font-serif text-[#faf9f6] tracking-wider block font-medium">
                {CREATOR_CONFIG.year}
              </span>
              <span className="text-[10px] text-[#5a5a40] tracking-[0.25em] uppercase font-mono block mt-1">
                {CREATOR_CONFIG.signature}
              </span>
            </div>
          </div>
        </div>

        {/* Middle Segment: Project Disclosure Notice */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between py-6 px-6 sm:px-8 bg-[#1a1c1a] border border-[#2e302b] rounded-lg text-xs text-[#a6a297] gap-4">
          <div className="flex items-center space-x-3">
            <span className="text-[10px] tracking-[0.3em] uppercase px-2 py-0.5 bg-[#2a2c26] text-[#c7beaf] border border-[#3f4239] font-mono">
              Notice
            </span>
            <span className="tracking-wider uppercase font-medium text-[#faf9f6]">
              {CREATOR_CONFIG.project.type}
            </span>
          </div>
          <p className="text-[11px] font-light max-w-xl text-[#8e8a7f] leading-relaxed">
            {CREATOR_CONFIG.disclosureDetail}
          </p>
        </div>

        {/* Bottom Minimal Footer Strip */}
        <div className="pt-8 border-t border-[#2a2b27] flex flex-col sm:flex-row justify-between items-center text-[10px] tracking-[0.25em] uppercase text-[#737169] gap-4">
          <div className="flex items-center space-x-4">
            <span className="font-serif text-sm tracking-widest text-[#faf9f6]">
              {CREATOR_CONFIG.project.title}
            </span>
            <span>—</span>
            <span>{CREATOR_CONFIG.signature}</span>
          </div>

          <div className="flex items-center space-x-6">
            <a
              href={CREATOR_CONFIG.links.portfolio}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#faf9f6] transition-colors"
            >
              Portfolio
            </a>
            <a
              href={CREATOR_CONFIG.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#faf9f6] transition-colors"
            >
              GitHub
            </a>
            <a
              href={CREATOR_CONFIG.links.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#faf9f6] transition-colors"
            >
              LinkedIn
            </a>
            <span>© {currentYear} {CREATOR_CONFIG.name.toUpperCase()}</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
