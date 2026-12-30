import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { COMPANY } from '../data/content.js';

const NAV_LINKS = [
  { id: 'about', label: 'About', type: 'section' },
  { id: 'services', label: 'Services', type: 'section' },
  { id: 'training', label: 'Training', type: 'section' },
  { id: 'clients', label: 'Clients', type: 'section' },
  { id: 'careers', label: 'Careers', type: 'page' },
];

export function Navbar({ currentView, onNavigateSection, onOpenCareers, onStartProject }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (link) => {
    setMobileOpen(false);
    if (link.type === 'page') {
      onOpenCareers();
    } else {
      onNavigateSection(link.id);
    }
  };

  return (
    <header
      className={`sticky top-0 z-40 transition-colors duration-200 ${
        scrolled
          ? 'bg-[#010225]/95 backdrop-blur-md border-b border-white/10'
          : 'bg-[#010225] border-b border-white/5'
      }`}
    >
      <div className="max-w-[1200px] mx-auto px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-line brand wordmark */}
        <button
          type="button"
          onClick={() => {
            setMobileOpen(false);
            onNavigateSection('top');
          }}
          className="font-display text-lg font-bold tracking-tight text-white whitespace-nowrap shrink-0 cursor-pointer"
        >
          {COMPANY.name}
        </button>

        {/* Zone 2: 5 concise single-line navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#CBD5E1]"
        >
          {NAV_LINKS.map((link) => {
            const isCareersActive = link.type === 'page' && currentView === 'careers';
            return (
              <button
                key={link.id}
                type="button"
                onClick={() => handleNavClick(link)}
                className={`transition-colors duration-150 whitespace-nowrap shrink-0 relative cursor-pointer after:content-[''] after:absolute after:left-0 after:-bottom-1 after:h-[1.5px] after:bg-[#2699A2] after:transition-all after:duration-200 ${
                  isCareersActive
                    ? 'text-white after:w-full'
                    : 'hover:text-white after:w-0 hover:after:w-full'
                }`}
              >
                {link.label}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Single primary gradient action */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onStartProject();
            }}
            className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 text-sm font-medium text-white bg-brand-gradient bg-brand-gradient-hover rounded-lg transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer"
          >
            Get Started
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((open) => !open)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg text-white hover:bg-white/10 transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="md:hidden border-t border-white/10 bg-[#010225] px-6 py-4">
          <nav aria-label="Mobile navigation" className="flex flex-col space-y-1">
            {NAV_LINKS.map((link) => {
              const isCareersActive = link.type === 'page' && currentView === 'careers';
              return (
                <button
                  key={link.id}
                  type="button"
                  onClick={() => handleNavClick(link)}
                  className={`py-3 text-left text-base font-medium border-b border-white/10 last:border-b-0 cursor-pointer ${
                    isCareersActive ? 'text-[#C0F037]' : 'text-[#E2E8F0]'
                  }`}
                >
                  {link.label}
                </button>
              );
            })}
            <div className="pt-3">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onStartProject();
                }}
                className="w-full py-3 px-5 text-sm font-medium text-white bg-brand-gradient rounded-lg transition-opacity cursor-pointer"
              >
                Get Started
              </button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
