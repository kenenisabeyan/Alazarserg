import React, { useEffect, useRef, useState } from 'react';

const SECTION_THEMES = [
  {
    selector: '#invitation',
    thumb: 'linear-gradient(180deg, #F5E6CC 0%, #D4B47C 55%, #9E7C44 100%)',
    glow: '0 0 10px rgba(232, 212, 174, 0.48)',
    border: 'rgba(255, 250, 238, 0.35)'
  },
  {
    selector: '#blessing',
    thumb: 'linear-gradient(180deg, #C9A96E 0%, #9A7A49 60%, #7C6036 100%)',
    glow: '0 2px 8px rgba(90, 75, 46, 0.25)',
    border: 'rgba(255, 248, 232, 0.45)'
  },
  {
    selector: '#countdown',
    thumb: 'linear-gradient(180deg, #F7E8CC 0%, #D4B47C 55%, #A98649 100%)',
    glow: '0 0 12px rgba(229, 201, 142, 0.5)',
    border: 'rgba(255, 250, 238, 0.4)'
  },
  {
    selector: '#the-day',
    thumb: 'linear-gradient(180deg, #6E7B68 0%, #55624F 60%, #3F4B3B 100%)',
    glow: '0 2px 8px rgba(63, 75, 59, 0.28)',
    border: 'rgba(232, 224, 210, 0.45)'
  },
  {
    selector: '#gallery',
    thumb: 'linear-gradient(180deg, #C9A96E 0%, #9A7A49 60%, #7C6036 100%)',
    glow: '0 2px 8px rgba(90, 75, 46, 0.25)',
    border: 'rgba(255, 248, 232, 0.45)'
  },
  {
    selector: 'footer',
    thumb: 'linear-gradient(180deg, #F5E6CC 0%, #D4B47C 55%, #9E7C44 100%)',
    glow: '0 0 10px rgba(232, 212, 174, 0.45)',
    border: 'rgba(255, 250, 238, 0.35)'
  }
];

const DEFAULT_THEME = SECTION_THEMES[1];

/**
 * Floating Section-Aware Overlay Scrollbar ("Sticker Scroller")
 * Floats cleanly over the viewport right edge without carving a white gutter bar,
 * and adapts its color smoothly to match each section behind the thumb.
 */
export function AdaptiveScrollbar({ enabled = true }) {
  const trackRef = useRef(null);
  const thumbRef = useRef(null);
  const dragStateRef = useRef(null);
  const [hasOverflow, setHasOverflow] = useState(false);
  const [isActive, setIsActive] = useState(false);
  const [theme, setTheme] = useState(SECTION_THEMES[0]);
  const idleTimerRef = useRef(null);

  useEffect(() => {
    if (!enabled || typeof window === 'undefined') {
      setHasOverflow(false);
      return;
    }

    let rafId = null;

    const syncScrollGeometry = () => {
      rafId = null;
      const docEl = document.documentElement;
      const scrollHeight = docEl.scrollHeight;
      const clientHeight = window.innerHeight;
      const maxScroll = Math.max(0, scrollHeight - clientHeight);

      if (maxScroll <= 12) {
        setHasOverflow(false);
        return;
      }
      setHasOverflow(true);

      const trackEl = trackRef.current;
      const thumbEl = thumbRef.current;
      if (!trackEl || !thumbEl) return;

      const trackHeight = trackEl.clientHeight;
      const thumbHeight = Math.max(40, Math.round((clientHeight / scrollHeight) * trackHeight));
      const maxTop = Math.max(1, trackHeight - thumbHeight);
      const ratio = Math.min(1, Math.max(0, window.scrollY / maxScroll));
      const topPx = ratio * maxTop;

      thumbEl.style.height = `${thumbHeight}px`;
      thumbEl.style.transform = `translate3d(0, ${topPx.toFixed(1)}px, 0)`;

      // Detect whichever section sits behind the thumb center in viewport coordinates
      const trackRect = trackEl.getBoundingClientRect();
      const probeY = trackRect.top + topPx + thumbHeight * 0.5;

      let matchedTheme = DEFAULT_THEME;
      for (const candidate of SECTION_THEMES) {
        const el = document.querySelector(candidate.selector);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (probeY >= rect.top && probeY <= rect.bottom) {
          matchedTheme = candidate;
          break;
        }
      }
      setTheme((prev) => (prev.selector === matchedTheme.selector ? prev : matchedTheme));
    };

    const scheduleSync = () => {
      if (rafId === null) {
        rafId = requestAnimationFrame(syncScrollGeometry);
      }
    };

    const handleScroll = () => {
      setIsActive(true);
      clearTimeout(idleTimerRef.current);
      idleTimerRef.current = setTimeout(() => setIsActive(false), 1100);
      scheduleSync();
    };

    syncScrollGeometry();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', scheduleSync, { passive: true });

    const resizeObserver =
      typeof ResizeObserver !== 'undefined' ? new ResizeObserver(scheduleSync) : null;
    resizeObserver?.observe(document.body);

    return () => {
      if (rafId !== null) cancelAnimationFrame(rafId);
      clearTimeout(idleTimerRef.current);
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', scheduleSync);
      resizeObserver?.disconnect();
    };
  }, [enabled]);

  if (!enabled) return null;

  const scrollToTrackClientY = (clientY, thumbOffsetWithinThumb = null) => {
    const trackEl = trackRef.current;
    const thumbEl = thumbRef.current;
    if (!trackEl || !thumbEl) return;

    const trackRect = trackEl.getBoundingClientRect();
    const thumbHeight = thumbEl.clientHeight;
    const maxTop = Math.max(1, trackRect.height - thumbHeight);
    const offset = thumbOffsetWithinThumb !== null ? thumbOffsetWithinThumb : thumbHeight * 0.5;
    const desiredTop = Math.max(0, Math.min(maxTop, clientY - trackRect.top - offset));
    const maxScroll = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);

    window.scrollTo(0, (desiredTop / maxTop) * maxScroll);
  };

  const handleThumbPointerDown = (e) => {
    e.stopPropagation();
    const thumbEl = thumbRef.current;
    if (!thumbEl) return;
    const thumbRect = thumbEl.getBoundingClientRect();
    const offsetInsideThumb = e.clientY - thumbRect.top;

    dragStateRef.current = offsetInsideThumb;
    setIsActive(true);

    const handleMove = (ev) => {
      if (dragStateRef.current === null) return;
      scrollToTrackClientY(ev.clientY, dragStateRef.current);
    };

    const handleUp = () => {
      dragStateRef.current = null;
      window.removeEventListener('pointermove', handleMove);
      window.removeEventListener('pointerup', handleUp);
    };

    window.addEventListener('pointermove', handleMove);
    window.addEventListener('pointerup', handleUp);
  };

  const handleTrackPointerDown = (e) => {
    scrollToTrackClientY(e.clientY, null);
  };

  return (
    <div
      ref={trackRef}
      onPointerDown={handleTrackPointerDown}
      onMouseEnter={() => setIsActive(true)}
      onMouseLeave={() => setIsActive(false)}
      aria-hidden="true"
      className={`fixed right-1 sm:right-1.5 top-2.5 bottom-2.5 z-40 w-2.5 cursor-pointer select-none transition-opacity duration-500 ${
        hasOverflow ? (isActive ? 'opacity-100' : 'opacity-75') : 'pointer-events-none opacity-0'
      }`}
    >
      <div
        ref={thumbRef}
        onPointerDown={handleThumbPointerDown}
        className={`mx-auto rounded-full transition-[width,background,box-shadow] duration-300 ${
          isActive ? 'w-[6px]' : 'w-[4.5px]'
        }`}
        style={{
          background: theme.thumb,
          boxShadow: theme.glow,
          border: `1px solid ${theme.border}`
        }}
      />
    </div>
  );
}
