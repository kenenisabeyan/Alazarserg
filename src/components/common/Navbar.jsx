import React, { useState, useEffect } from 'react';
import { X, Plus, Minus } from 'lucide-react';
import { CrestFlourish } from '../art/RoyalOrnaments';
import { smoothScrollToTarget } from '../fx/SmoothScroll';
import { WEDDING_CONFIG } from '../../config/weddingConfig';

/**
 * Editorial Minimalist Header & Right-Side Dark Slide-Out Drawer
 * Matches reference header layout while preserving full Alazar & Serg navigation & routes.
 */
export function Navbar({ activePage = 'Home', onNavigate, onOpenRsvp, onReplayIntro, onOpenShare }) {
  const [scrolled, setScrolled] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [expandedGroup, setExpandedGroup] = useState('invitation');
  const [scrollPct, setScrollPct] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 32);
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      setScrollPct(docHeight > 0 ? Math.min(100, (window.scrollY / docHeight) * 100) : 0);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!drawerOpen) return;
    const handleKey = (e) => {
      if (e.key === 'Escape') setDrawerOpen(false);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [drawerOpen]);

  const scrollToHomeAnchor = (selector) => {
    setDrawerOpen(false);
    const go = () => smoothScrollToTarget(selector);

    if (activePage !== 'Home' && onNavigate) {
      onNavigate('Home');
      setTimeout(go, 120);
    } else {
      go();
    }
  };

  const navigateToPage = (page) => {
    setDrawerOpen(false);
    if (onNavigate) onNavigate(page);
  };

  const toggleGroup = (key) => {
    setExpandedGroup((prev) => (prev === key ? null : key));
  };

  const navGroups = [
    {
      key: 'invitation',
      label: 'Invitation',
      children: [
        { label: 'Welcome Header', action: () => scrollToHomeAnchor('#invitation') },
        { label: 'Dear Friends & Family', action: () => scrollToHomeAnchor('#blessing') },
        { label: 'Celebration Countdown', action: () => scrollToHomeAnchor('#countdown') },
      ],
    },
    {
      key: 'the-day',
      label: 'The Day',
      children: [
        { label: 'Ceremony & Venue', action: () => scrollToHomeAnchor('#the-day') },
        { label: 'Full Schedule & Timeline', action: () => navigateToPage('The Day') },
        { label: 'Travel & Stay Guide', action: () => navigateToPage('Travel & Stay') },
      ],
    },
  ];

  const singleItems = [
    { label: 'Our Gallery', action: () => scrollToHomeAnchor('#gallery') },
    { label: 'Gallery & Gifts', action: () => navigateToPage('Gallery & Gifts') },
    { label: 'Q + A', action: () => navigateToPage('Q+A') },
    {
      label: 'RSVP',
      action: () => {
        setDrawerOpen(false);
        if (onOpenRsvp) onOpenRsvp();
      },
    },
    {
      label: 'Share Invitation',
      action: () => {
        setDrawerOpen(false);
        if (onOpenShare) onOpenShare();
      },
    },
    {
      label: 'Replay Envelope',
      action: () => {
        setDrawerOpen(false);
        if (onReplayIntro) onReplayIntro();
      },
    },
  ];

  const overDarkHero = !scrolled && activePage === 'Home';

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-40 transition-all duration-500 ${
          scrolled
            ? 'border-b border-[#1F1D1B]/10 bg-[#FAF8F5]/[0.94] py-2.5 sm:py-4 shadow-[0_6px_30px_rgba(31,29,27,0.06)] backdrop-blur-md'
            : overDarkHero
            ? 'bg-gradient-to-b from-[#1F1D1B]/45 via-[#1F1D1B]/10 to-transparent py-3 sm:py-6'
            : 'bg-transparent py-3 sm:py-6'
        }`}
      >
        {/* Subtle Gold Scroll Progress Hairline (GPU scaleX) */}
        <div
          className="pointer-events-none absolute bottom-0 left-0 h-[2px] w-full origin-left bg-gradient-to-r from-[#B89B72] via-[#F5E6CC] to-[#B89B72] transition-transform duration-150 ease-out"
          style={{ transform: `scaleX(${scrollPct / 100})` }}
        />

        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-10">
          {/* Left Monogram + Radial Gold Dot-Burst Emblem */}
          <a
            href="#invitation"
            onClick={(e) => {
              e.preventDefault();
              scrollToHomeAnchor('#invitation');
            }}
            className="group flex items-center gap-1.5 sm:gap-2 text-left focus:outline-none"
          >
            <span
              className={`relative flex h-8 w-8 sm:h-12 sm:w-12 items-center justify-center rounded-full border transition-all duration-300 group-hover:scale-105 ${
                overDarkHero
                  ? 'border-[#D4B47C]/70 bg-[#181716]/75 shadow-[0_0_20px_rgba(212,180,124,0.2)] backdrop-blur-sm'
                  : 'border-[#B89B72]/75 bg-[#181716] shadow-[0_6px_18px_rgba(31,29,27,0.18)]'
              }`}
              aria-label={WEDDING_CONFIG.couple.names}
            >
              <span className="pointer-events-none absolute inset-[2px] sm:inset-1 rounded-full border border-[#B89B72]/30" />
              <span className="-translate-x-[0.5px] font-script text-[10px] sm:text-sm leading-none text-[#D4B47C]">
                {WEDDING_CONFIG.couple.monogram}
              </span>
            </span>

            {/* Geometric Radial Star-Burst Mark (shown from sm+ so mobile center stays wide open) */}
            <svg
              viewBox="0 0 40 40"
              className={`hidden sm:block h-5 w-5 transition-all duration-500 group-hover:rotate-45 ${
                overDarkHero ? 'text-[#E8D4AE]' : 'text-[#B89B72]'
              }`}
              fill="currentColor"
              aria-hidden="true"
            >
              <circle cx="8" cy="20" r="2" />
              <circle cx="15" cy="20" r="1.6" />
              <circle cx="22" cy="20" r="1.4" />
              <circle cx="29" cy="20" r="1.8" />
              <circle cx="35" cy="20" r="1.4" />
              <circle cx="14" cy="13" r="1.8" />
              <circle cx="19" cy="8" r="1.5" />
              <circle cx="24" cy="13" r="1.5" />
              <circle cx="29" cy="9" r="1.3" />
              <circle cx="14" cy="27" r="1.8" />
              <circle cx="19" cy="32" r="1.5" />
              <circle cx="24" cy="27" r="1.5" />
              <circle cx="29" cy="31" r="1.3" />
            </svg>
          </a>

          {/* Right Minimal 3-Line Menu Trigger (Desktop & Mobile) */}
          <button
            type="button"
            onClick={() => setDrawerOpen(true)}
            aria-label="Open Navigation Menu"
            aria-expanded={drawerOpen}
            className="group flex flex-col items-end justify-center gap-[5px] p-2 transition hover:opacity-80 focus:outline-none"
          >
            <span className={`h-[1.5px] w-6 transition-all duration-300 group-hover:w-7 ${overDarkHero ? 'bg-[#E8D4AE]' : 'bg-[#B89B72]'}`} />
            <span className={`h-[1.5px] w-6 transition-all duration-300 ${overDarkHero ? 'bg-[#E8D4AE]' : 'bg-[#B89B72]'}`} />
            <span className={`h-[1.5px] w-6 transition-all duration-300 group-hover:w-5 ${overDarkHero ? 'bg-[#E8D4AE]' : 'bg-[#B89B72]'}`} />
          </button>
        </div>
      </header>

      {/* ================================================================
          RIGHT-SIDE FULL-HEIGHT DARK EDITORIAL SLIDE-OUT DRAWER
         ================================================================ */}
      {drawerOpen && (
        <div className="fixed inset-0 z-50 flex justify-end">
          {/* Dimmed Backdrop */}
          <div
            className="fixed inset-0 bg-black/45 backdrop-blur-[2px] backdrop-fade-in"
            onClick={() => setDrawerOpen(false)}
            aria-hidden="true"
          />

          {/* Dark Drawer Panel */}
          <aside
            role="dialog"
            aria-modal="true"
            aria-label="Site Navigation"
            className="drawer-slide-in relative z-10 flex h-full w-80 max-w-[85vw] flex-col overflow-y-auto border-l border-[#D4B47C]/25 bg-gradient-to-b from-[#1A1918] via-[#171615] to-[#131211] text-[#EDE6DB] shadow-2xl sm:w-96"
          >
            {/* Top Bar with Close X */}
            <div className="flex items-center justify-between border-b border-[#D4B47C]/20 px-7 pt-7 pb-5">
              <div className="flex items-center gap-2.5">
                <span className="h-1.5 w-1.5 rotate-45 bg-[#D4B47C]" />
                <span className="font-serif text-xs uppercase tracking-[0.3em] text-[#D4B47C]">
                  {WEDDING_CONFIG.couple.monogram} &bull; Menu
                </span>
              </div>
              <button
                type="button"
                onClick={() => setDrawerOpen(false)}
                aria-label="Close Navigation Menu"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 text-white/75 transition hover:border-[#D4B47C]/45 hover:bg-white/10 hover:text-white focus:outline-none"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Menu List */}
            <nav className="flex-1 px-7 pb-10 font-sans text-sm">
              {/* Expandable Accordion Groups (+ / -) */}
              {navGroups.map((group) => {
                const isOpen = expandedGroup === group.key;
                return (
                  <div key={group.key} className="border-b border-white/[0.08]">
                    <button
                      type="button"
                      onClick={() => toggleGroup(group.key)}
                      className="flex w-full items-center justify-between py-4 text-left font-normal tracking-wide text-[#F0EAE0] transition hover:text-[#D4B47C]"
                    >
                      <span>{group.label}</span>
                      {isOpen ? (
                        <Minus className="h-3.5 w-3.5 text-[#B89B72]" />
                      ) : (
                        <Plus className="h-3.5 w-3.5 text-white/50" />
                      )}
                    </button>

                    {isOpen && (
                      <div className="mb-3 ml-2 space-y-1 border-l border-[#B89B72]/35 pl-4">
                        {group.children.map((child) => (
                          <button
                            key={child.label}
                            type="button"
                            onClick={child.action}
                            className="block w-full py-2 text-left text-xs tracking-wider text-white/65 transition hover:text-[#E8D4AE]"
                          >
                            {child.label}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}

              {/* Single-Level Navigation Links */}
              {singleItems.map((item) => (
                <button
                  key={item.label}
                  type="button"
                  onClick={item.action}
                  className="flex w-full items-center justify-between border-b border-white/[0.08] py-4 text-left font-normal tracking-wide text-[#F0EAE0] transition hover:text-[#D4B47C]"
                >
                  <span>{item.label}</span>
                </button>
              ))}
            </nav>

            {/* Drawer Footer Signature */}
            <div className="border-t border-[#D4B47C]/20 px-7 py-6 text-center text-xs text-white/50">
              <CrestFlourish variant="dark" className="mx-auto mb-2 h-6 w-28" />
              <p className="font-serif text-base italic text-[#D4B47C]">
                {WEDDING_CONFIG.couple.groom} &amp; {WEDDING_CONFIG.couple.bride}
              </p>
              <p className="mt-1 font-sans text-[10px] uppercase tracking-[0.24em]">
                {WEDDING_CONFIG.date.display} &bull; {WEDDING_CONFIG.venue.city}
              </p>
            </div>
          </aside>
        </div>
      )}
    </>
  );
}
