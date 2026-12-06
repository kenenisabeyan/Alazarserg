import React, { useState, useEffect } from 'react';
import { smoothScrollToTarget } from '../fx/SmoothScroll';

const HOME_SECTIONS = [
  { id: 'invitation', label: 'Invitation' },
  { id: 'blessing', label: 'Blessing' },
  { id: 'countdown', label: 'Countdown' },
  { id: 'the-day', label: 'The Day' },
  { id: 'gallery', label: 'Gallery' }
];

/**
 * Floating Desktop Section Wayfinder Rail
 * Tracks active scroll section via IntersectionObserver and enables one-click quartic section gliding.
 */
export function SectionWayfinder() {
  const [activeId, setActiveId] = useState('invitation');

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const observers = [];

    HOME_SECTIONS.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (!el) return;
      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setActiveId(id);
          }
        },
        { rootMargin: '-38% 0px -38% 0px', threshold: 0.01 }
      );
      observer.observe(el);
      observers.push(observer);
    });

    return () => observers.forEach((obs) => obs.disconnect());
  }, []);

  return (
    <nav
      aria-label="Section Quick Navigation"
      className="fixed right-4 top-1/2 z-30 hidden -translate-y-1/2 flex-col items-end gap-3.5 xl:flex"
    >
      <div className="relative flex flex-col items-end gap-3 rounded-full border border-[#B89B72]/30 bg-[#FAF8F5]/75 px-2.5 py-3.5 shadow-[0_12px_32px_rgba(31,29,27,0.08)] backdrop-blur-md">
        {HOME_SECTIONS.map((sec) => {
          const isActive = activeId === sec.id;
          return (
            <button
              key={sec.id}
              type="button"
              onClick={() => smoothScrollToTarget(`#${sec.id}`)}
              aria-label={`Scroll to ${sec.label}`}
              className="group relative flex items-center justify-end gap-2 focus:outline-none"
            >
              {/* Hover Tooltip Pill */}
              <span className="pointer-events-none translate-x-2 whitespace-nowrap rounded-full border border-[#D4B47C]/40 bg-[#181716]/90 px-2.5 py-1 font-sans text-[10px] font-medium uppercase tracking-[0.2em] text-[#F2DFC0] opacity-0 shadow-md transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100">
                {sec.label}
              </span>

              {/* Diamond Node */}
              <span
                className={`block h-2.5 w-2.5 rotate-45 border transition-all duration-500 ${
                  isActive
                    ? 'scale-125 border-[#8E744A] bg-[#B89B72] shadow-[0_0_10px_rgba(184,155,114,0.7)]'
                    : 'border-[#B89B72]/60 bg-white/80 group-hover:scale-110 group-hover:border-[#8E744A]'
                }`}
              />
            </button>
          );
        })}
      </div>
    </nav>
  );
}
