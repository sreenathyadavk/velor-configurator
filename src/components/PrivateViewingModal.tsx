import React, { useState } from 'react';
import { PROPERTY_INFO } from '../data/propertyData';
import { CREATOR_CONFIG } from '../data/creatorConfig';
import { X, Check, ShieldCheck, Mail, Phone, Calendar, Download, Building } from 'lucide-react';

interface PrivateViewingModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const PrivateViewingModal: React.FC<PrivateViewingModalProps> = ({ isOpen, onClose }) => {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    preferredDate: '',
    viewingType: 'In-Person (Private Chauffeur/Boat)',
    notes: '',
  });

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const handleDownloadBrochure = () => {
    const textContent = `
=====================================================
AURELIA ESTATE — ARCHITECTURAL CONCEPT DOSSIER
=====================================================
Subject: ${PROPERTY_INFO.name}
Location: ${PROPERTY_INFO.locationName} (${PROPERTY_INFO.coordinates})
Valuation: ${PROPERTY_INFO.priceFormatted}
Interior Living: ${PROPERTY_INFO.totalAreaSqFt} SQ FT (${PROPERTY_INFO.totalAreaSqm} m²)
Bedrooms: ${PROPERTY_INFO.bedrooms} En-Suite Suites
Bathrooms: ${PROPERTY_INFO.bathrooms} Bathrooms
Grounds: ${PROPERTY_INFO.siteArea}
=====================================================
Technical Specifications:
- 22m Cantilevered heated saltwater infinity pool
- Tivoli Roman Travertine Navona monolithic finishes
- 4.2m motorized guillotine glass wall panels
- Climate-calibrated 1,400-bottle subterranean stone wine cellar
- Private cliff funicular & vehicle elevator access
- Dual helipad readiness and private deep-water anchorage
=====================================================
Creative Development & Portfolio Concept:
Designed & Engineered by Sreenath Yadav (${CREATOR_CONFIG.year})
Notice: Concept Project • Fictional Architectural Property
=====================================================
    `.trim();

    const blob = new Blob([textContent], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `CASA-AURELIA-OFFICIAL-DOSSIER.txt`;
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div
      id="viewing-modal-overlay"
      className="fixed inset-0 z-50 bg-black/60 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 lg:p-12 overflow-y-auto animate-fadeIn"
    >
      <div className="relative w-full max-w-2xl bg-[#faf9f6] border border-[#dedad0] p-6 sm:p-10 shadow-2xl my-8 text-[#1a1a1a]">
        {/* Close Button */}
        <button
          id="close-viewing-modal-btn"
          onClick={onClose}
          className="absolute top-6 right-6 text-[#737169] hover:text-[#1a1a1a] p-2 transition-colors cursor-pointer"
          aria-label="Close modal"
        >
          <X className="w-5 h-5" />
        </button>

        {submitted ? (
          <div className="text-center py-10 space-y-6">
            <div className="w-14 h-14 bg-[#e8ebe4] border border-[#5a5a40] rounded-full flex items-center justify-center mx-auto text-[#5a5a40]">
              <Check className="w-7 h-7" />
            </div>

            <span className="text-xs tracking-[0.3em] uppercase text-[#5a5a40] block font-mono font-semibold">
              Inquiry Registered
            </span>

            <h3 className="text-3xl sm:text-4xl font-serif text-[#1a1a1a] uppercase tracking-wider">
              Private Dossier Dispatched
            </h3>

            <p className="text-sm text-[#5c5b56] font-light max-w-md mx-auto leading-relaxed">
              Thank you, {formData.fullName || 'esteemed guest'}. The presentation request for <strong className="text-[#1a1a1a]">Casa Aurelia</strong> has been registered. The interactive architectural dossier and concept documentation will be sent to {formData.email || 'your email'}.
            </p>

            <div className="pt-6 border-t border-[#dedad0] flex flex-col sm:flex-row gap-4 justify-center">
              <button
                onClick={handleDownloadBrochure}
                className="inline-flex items-center justify-center space-x-2 px-6 py-3 bg-[#f2f0eb] text-[#1a1a1a] border border-[#dedad0] text-xs tracking-[0.2em] uppercase hover:bg-[#e8e5dc] rounded-full font-medium transition-colors cursor-pointer"
              >
                <Download className="w-4 h-4 text-[#5a5a40]" />
                <span>Download Concept Dossier</span>
              </button>

              <button
                onClick={() => {
                  setSubmitted(false);
                  onClose();
                }}
                className="px-6 py-3 bg-[#1a1a1a] text-[#faf9f6] text-xs tracking-[0.2em] uppercase font-medium hover:bg-[#5a5a40] rounded-full transition-colors cursor-pointer"
              >
                Return to Showcase
              </button>
            </div>
          </div>
        ) : (
          <div>
            <div className="mb-8 border-b border-[#dedad0] pb-6">
              <span className="text-[10px] tracking-[0.35em] uppercase text-[#5a5a40] block mb-2 font-mono font-semibold">
                Casa Aurelia • Architectural Concept Presentation
              </span>
              <h3 className="text-2xl sm:text-3xl font-serif tracking-wider uppercase text-[#1a1a1a]">
                Request Concept Dossier & Viewing
              </h3>
              <p className="text-xs sm:text-sm text-[#5c5b56] font-light mt-1">
                Explore the complete technical prospectus, 3D spatial elevations, and material register.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-[10px] tracking-[0.2em] uppercase text-[#5a5a40] block mb-1.5 font-semibold">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.fullName}
                    onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                    placeholder="e.g. Lord Alexander Sinclair"
                    className="w-full bg-[#f2f0eb] border border-[#dedad0] px-4 py-3 text-xs text-[#1a1a1a] placeholder:text-[#8e897e] focus:border-[#5a5a40] focus:outline-none transition-colors"
                  />
                </div>

                <div>
                  <label className="text-[10px] tracking-[0.2em] uppercase text-[#5a5a40] block mb-1.5 font-semibold">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="alexander@sinclair.com"
                    className="w-full bg-[#f2f0eb] border border-[#dedad0] px-4 py-3 text-xs text-[#1a1a1a] placeholder:text-[#8e897e] focus:border-[#5a5a40] focus:outline-none transition-colors"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-[10px] tracking-[0.2em] uppercase text-[#5a5a40] block mb-1.5 font-semibold">
                    Direct Telephone
                  </label>
                  <input
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    placeholder="+44 20 7946 0912"
                    className="w-full bg-[#f2f0eb] border border-[#dedad0] px-4 py-3 text-xs text-[#1a1a1a] placeholder:text-[#8e897e] focus:border-[#5a5a40] focus:outline-none transition-colors"
                  />
                </div>

                <div>
                  <label className="text-[10px] tracking-[0.2em] uppercase text-[#5a5a40] block mb-1.5 font-semibold">
                    Preferred Date
                  </label>
                  <input
                    type="date"
                    value={formData.preferredDate}
                    onChange={(e) => setFormData({ ...formData, preferredDate: e.target.value })}
                    className="w-full bg-[#f2f0eb] border border-[#dedad0] px-4 py-3 text-xs text-[#1a1a1a] focus:border-[#5a5a40] focus:outline-none transition-colors"
                  />
                </div>
              </div>

              <div>
                <label className="text-[10px] tracking-[0.2em] uppercase text-[#5a5a40] block mb-1.5 font-semibold">
                  Presentation Format
                </label>
                <select
                  value={formData.viewingType}
                  onChange={(e) => setFormData({ ...formData, viewingType: e.target.value })}
                  className="w-full bg-[#f2f0eb] border border-[#dedad0] px-4 py-3 text-xs text-[#1a1a1a] focus:border-[#5a5a40] focus:outline-none transition-colors"
                >
                  <option>In-Person On-Site (Private Riva Tender / Chauffeur)</option>
                  <option>Helicopter Transfer Arrival (Private Promontory)</option>
                  <option>Confidential Architectural Video Presentation</option>
                  <option>Private Office Meeting (Milan / London / New York)</option>
                </select>
              </div>

              <div>
                <label className="text-[10px] tracking-[0.2em] uppercase text-[#5a5a40] block mb-1.5 font-semibold">
                  Special Inquiries or Representation
                </label>
                <textarea
                  rows={2}
                  value={formData.notes}
                  onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                  placeholder="Representation details, confidentiality requirements..."
                  className="w-full bg-[#f2f0eb] border border-[#dedad0] px-4 py-3 text-xs text-[#1a1a1a] placeholder:text-[#8e897e] focus:border-[#5a5a40] focus:outline-none transition-colors resize-none"
                />
              </div>

              <div className="pt-4 flex flex-col sm:flex-row items-center justify-between gap-4">
                <button
                  type="button"
                  onClick={handleDownloadBrochure}
                  className="w-full sm:w-auto inline-flex items-center justify-center space-x-2 text-[10px] tracking-[0.2em] uppercase text-[#5c5b56] hover:text-[#1a1a1a] transition-colors py-2 font-medium cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5 text-[#5a5a40]" />
                  <span>Download Concept Dossier</span>
                </button>

                <button
                  type="submit"
                  className="w-full sm:w-auto bg-[#1a1a1a] text-[#faf9f6] px-8 py-3.5 text-xs tracking-[0.25em] uppercase font-medium hover:bg-[#5a5a40] rounded-full transition-colors cursor-pointer"
                >
                  Submit Inquiry
                </button>
              </div>
            </form>
          </div>
        )}
      </div>
    </div>
  );
};
