import React, { useEffect } from 'react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import { CrestFlourish } from '../art/RoyalOrnaments';
import { WEDDING_CONFIG } from '../../config/weddingConfig';

/**
 * Interactive Museum-Grade Photo Lightbox Modal
 * Supports keyboard navigation (Escape, Left/Right arrows), prev/next buttons, and dot indicators.
 */
export function PhotoLightbox({ photos = [], activeIndex = null, onClose, onSelectIndex }) {
  const isOpen = activeIndex !== null && activeIndex >= 0 && activeIndex < photos.length;
  const current = isOpen ? photos[activeIndex] : null;

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e) => {
      if (e.key === 'Escape') {
        onClose?.();
      } else if (e.key === 'ArrowRight') {
        onSelectIndex?.((activeIndex + 1) % photos.length);
      } else if (e.key === 'ArrowLeft') {
        onSelectIndex?.((activeIndex - 1 + photos.length) % photos.length);
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, activeIndex, photos.length, onClose, onSelectIndex]);

  if (!isOpen || !current) return null;

  const handlePrev = (e) => {
    e.stopPropagation();
    onSelectIndex?.((activeIndex - 1 + photos.length) % photos.length);
  };

  const handleNext = (e) => {
    e.stopPropagation();
    onSelectIndex?.((activeIndex + 1) % photos.length);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Gallery Photo Viewer"
      onClick={onClose}
      className="backdrop-fade-in fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#121110]/92 px-4 py-6 backdrop-blur-md"
    >
      {/* Top Bar */}
      <div className="relative z-20 mb-4 flex w-full max-w-4xl items-center justify-between text-[#E8D4AE]">
        <div className="flex items-center gap-2.5">
          <span className="h-1.5 w-1.5 rotate-45 bg-[#D4B47C]" />
          <span className="font-sans text-[11px] uppercase tracking-[0.28em]">
            {String(activeIndex + 1).padStart(2, '0')} / {String(photos.length).padStart(2, '0')}
          </span>
        </div>

        <CrestFlourish variant="dark" className="hidden sm:block h-6 w-28" />

        <button
          type="button"
          onClick={onClose}
          aria-label="Close Gallery Lightbox"
          className="flex h-10 w-10 items-center justify-center rounded-full border border-[#D4B47C]/40 bg-white/5 text-[#FAF8F5] transition hover:border-[#E8D4AE] hover:bg-white/15"
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      {/* Main Framed Photo Stage */}
      <div
        onClick={(e) => e.stopPropagation()}
        className="panel-reveal relative flex max-h-[75vh] w-full max-w-4xl items-center justify-center"
      >
        <button
          type="button"
          onClick={handlePrev}
          aria-label="Previous photo"
          className="absolute left-1 sm:left-3 z-20 flex h-10 w-10 sm:h-11 sm:w-11 items-center justify-center rounded-full border border-[#D4B47C]/45 bg-[#181716]/75 text-[#E8D4AE] backdrop-blur-md transition hover:scale-105 hover:border-[#FAF0D7] hover:bg-[#181716] hover:text-white"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>

        <div className="relative overflow-hidden border border-[#D4B47C]/45 bg-[#181716] p-2 sm:p-3 shadow-[0_30px_90px_rgba(0,0,0,0.65)]">
          <img
            key={current.id}
            src={current.src}
            alt={current.title}
            className="panel-reveal max-h-[68vh] w-auto max-w-[80vw] sm:max-w-[70vw] object-contain"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-1.5 border border-[#E8D4AE]/20"
          />
        </div>

        <button
          type="button"
          onClick={handleNext}
          aria-label="Next photo"
          className="absolute right-1 sm:right-3 z-20 flex h-10 w-10 sm:h-11 sm:w-11 items-center justify-center rounded-full border border-[#D4B47C]/45 bg-[#181716]/75 text-[#E8D4AE] backdrop-blur-md transition hover:scale-105 hover:border-[#FAF0D7] hover:bg-[#181716] hover:text-white"
        >
          <ChevronRight className="h-5 w-5" />
        </button>
      </div>

      {/* Bottom Dots & Couple Keepsake Caption */}
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative z-20 mt-4 flex flex-col items-center gap-3 text-center"
      >
        <div className="flex items-center gap-2">
          {photos.map((photo, idx) => (
            <button
              key={photo.id}
              type="button"
              onClick={() => onSelectIndex?.(idx)}
              aria-label={`View photo ${idx + 1}`}
              className={`h-2 transition-all duration-300 ${
                idx === activeIndex
                  ? 'w-6 bg-[#E8D4AE]'
                  : 'w-2 rounded-full bg-[#D4B47C]/35 hover:bg-[#D4B47C]/70'
              }`}
            />
          ))}
        </div>
        <p className="font-script text-xl text-[#D4B47C]">
          {WEDDING_CONFIG.couple.names} &bull; Hawassa Keepsake
        </p>
      </div>
    </div>
  );
}
