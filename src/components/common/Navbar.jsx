import React, { useState, useEffect } from 'react';
import { X, Plus, Minus } from 'lucide-react';
import { WEDDING_CONFIG } from '../../config/weddingConfig';

/**
 * Editorial Minimalist Header & Right-Side Dark Slide-Out Drawer
 * Matches reference header layout while preserving full Alazar & Serg navigation & routes.
 */
export function Navbar({ activePage = 'Home', onNavigate, onOpenRsvp, onReplayIntro }) {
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
    const go = () => {
      const target = document.querySelector(selector);
      if (target) target.scrollIntoView({ behavior: 'smooth' });
    };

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
        { label: 'The Date (Scratch Card)', action: () => scrollToHomeAnchor('#reveal-date') },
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
    { label: 'Our Story', action: () => scrollToHomeAnchor('#our-story') },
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
            ? 'border-b border-[#1F1D1B]/10 bg-[#FAF8F5]/[0.94] py-4 shadow-[0_6px_30px_rgba(31,29,27,0.06)] backdrop-blur-md'
            : overDarkHero
            ? 'bg-gradient-to-b from-[#1F1D1B]/45 via-[#1F1D1B]/10 to-transparent py-6 sm:py-7'
            : 'bg-transparent py-6 sm:py-7'
        }`}
      >
        {/* Subtle Gold Scroll Progress Hairline */}
        <div
          className="absolute bottom-0 left-0 h-[2px] bg-gradient-to-r from-[#B89B72] via-[#F5E6CC] to-[#B89B72] transition-all duration-200"
          style={{ width: `${scrollPct}%` }}
        />

        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 sm:px-12">
          {/* Left Wordmark + Radial Gold Dot-Burst Emblem */}
          <a
            href="#invitation"
            onClick={(e) => {
              e.preventDefault();
              scrollToHomeAnchor('#invitation');
            }}
            className="group flex items-center gap-2 text-left focus:outline-none"
          >
            <span className="font-serif text-xl sm:text-2xl tracking-tight">
              <span className={`font-semibold transition-colors ${overDarkHero ? 'text-[#E8D4AE]' : 'text-[#B89B72]'}`}>
                {WEDDING_CONFIG.couple.groom}
              </span>
              <span className={`mx-1 font-script text-2xl sm:text-3xl transition-colors ${overDarkHero ? 'text-[#D4B47C]' : 'text-[#8E7042]'}`}>
                &amp;
              </span>
              <span className={`font-light transition-colors ${overDarkHero ? 'text-white' : 'text-[#1F1D1B]'}`}>
                {WEDDING_CONFIG.couple.bride}
              </span>
            </span>

            {/* Geometric Radial Star-Burst Mark (inspired by reference logo emblem) */}
            <svg
              viewBox="0 0 40 40"
              className={`h-6 w-6 transition-all duration-500 group-hover:rotate-45 ${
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
            className="fixed inset-0 bg-black/45 backdrop-blur-[2px] animate-fade-in"
            onClick={() => setDrawerOpen(false)}
            aria-hidden="true"
          />

          {/* Dark Drawer Panel */}
          <aside
            role="dialog"
            aria-modal="true"
            aria-label="Site Navigation"
            className="relative z-10 flex h-full w-80 max-w-[85vw] flex-col overflow-y-auto bg-[#1A1918] text-[#EDE6DB] shadow-2xl sm:w-96"
          >
            {/* Top Bar with Close X */}
            <div className="flex items-center justify-between px-7 pt-7 pb-5">
              <span className="font-serif text-xs uppercase tracking-[0.3em] text-[#B89B72]">
                {WEDDING_CONFIG.couple.monogram} &bull; Menu
              </span>
              <button
                type="button"
                onClick={() => setDrawerOpen(false)}
                aria-label="Close Navigation Menu"
                className="flex h-9 w-9 items-center justify-center rounded-full text-white/75 transition hover:bg-white/10 hover:text-white focus:outline-none"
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
            <div className="border-t border-white/[0.08] px-7 py-6 text-xs text-white/45">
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
