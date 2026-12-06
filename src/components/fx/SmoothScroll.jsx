import { useEffect } from 'react';

const easeInOutQuart = (t) =>
  t < 0.5 ? 8 * t * t * t * t : 1 - Math.pow(-2 * t + 2, 4) / 2;

let activeProgrammaticRaf = null;

/**
 * Programmatic luxury quartic scroll to a DOM node or CSS selector.
 */
export function smoothScrollToTarget(targetOrSelector, offset = 0) {
  if (typeof window === 'undefined') return;
  const el =
    typeof targetOrSelector === 'string'
      ? document.querySelector(targetOrSelector)
      : targetOrSelector;
  if (!el) return;

  const prefersReduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
  const maxScroll = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
  const startY = window.scrollY;
  const destY = Math.max(0, Math.min(maxScroll, el.getBoundingClientRect().top + startY + offset));

  if (prefersReduced) {
    window.scrollTo(0, destY);
    return;
  }

  if (activeProgrammaticRaf !== null) {
    cancelAnimationFrame(activeProgrammaticRaf);
  }

  const distance = destY - startY;
  const duration = Math.min(1150, Math.max(620, Math.abs(distance) * 0.55));
  const startTime = performance.now();

  const step = (now) => {
    const progress = Math.min(1, (now - startTime) / duration);
    window.scrollTo(0, startY + distance * easeInOutQuart(progress));
    if (progress < 1) {
      activeProgrammaticRaf = requestAnimationFrame(step);
    } else {
      activeProgrammaticRaf = null;
    }
  };

  activeProgrammaticRaf = requestAnimationFrame(step);
}

/**
 * Luxury Inertia Wheel & Anchor Smooth Scroll Controller
 * - Enhances desktop mouse-wheel ticks with buttery 60/120fps exponential-decay glide
 * - Automatically yields to touch devices, reduced-motion settings, iframes, dialogs, and inner scrollables
 * - Intercepts local `#anchor` clicks for cinematic quartic eased scrolling
 */
export function SmoothScroll({ enabled = true }) {
  useEffect(() => {
    if (!enabled || typeof window === 'undefined') return;

    const prefersReduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    const isCoarsePointer = window.matchMedia?.('(pointer: coarse)').matches;
    if (prefersReduced) return;

    let currentY = window.scrollY;
    let targetY = window.scrollY;
    let rafId = null;
    let isAnimating = false;
    let isWheelDriven = false;

    const getMaxScroll = () =>
      Math.max(0, document.documentElement.scrollHeight - window.innerHeight);

    const clamp = (val) => Math.max(0, Math.min(getMaxScroll(), val));

    const cancelAnimation = () => {
      if (rafId !== null) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
      isAnimating = false;
      isWheelDriven = false;
    };

    const tick = () => {
      const diff = targetY - currentY;
      if (Math.abs(diff) < 0.6) {
        window.scrollTo(0, targetY);
        currentY = targetY;
        cancelAnimation();
        return;
      }
      currentY += diff * 0.095;
      window.scrollTo(0, currentY);
      rafId = requestAnimationFrame(tick);
    };

    const startWheelLoop = () => {
      if (!isAnimating) {
        isAnimating = true;
        isWheelDriven = true;
        rafId = requestAnimationFrame(tick);
      }
    };

    const handleWheel = (e) => {
      // Preserve native trackpad pinch-zoom, horizontal scroll, coarse touch devices, modals, and iframes
      if (isCoarsePointer || e.ctrlKey || Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;

      const target = e.target;
      if (
        target instanceof Element &&
        target.closest('iframe, [role="dialog"], [data-no-smooth-scroll]')
      ) {
        return;
      }

      // Yield if inside a nested scrollable container that can scroll further in this direction
      let node = target instanceof Element ? target : null;
      while (node && node !== document.documentElement && node !== document.body) {
        const style = window.getComputedStyle(node);
        const overflowY = style.overflowY;
        if ((overflowY === 'auto' || overflowY === 'scroll') && node.scrollHeight > node.clientHeight + 2) {
          const atTop = node.scrollTop <= 0 && e.deltaY < 0;
          const atBottom = node.scrollTop + node.clientHeight >= node.scrollHeight - 1 && e.deltaY > 0;
          if (!atTop && !atBottom) return;
        }
        node = node.parentElement;
      }

      e.preventDefault();

      // Normalize wheel delta across line/page/pixel modes
      let delta = e.deltaY;
      if (e.deltaMode === 1) delta *= 32;
      else if (e.deltaMode === 2) delta *= window.innerHeight * 0.85;

      if (!isWheelDriven) {
        currentY = window.scrollY;
        targetY = currentY;
      }

      targetY = clamp(targetY + delta * 0.92);
      startWheelLoop();
    };

    // Sync targets when user drags scrollbar, uses keyboard navigation, or touches screen
    const handleNativeScroll = () => {
      if (!isWheelDriven) {
        currentY = window.scrollY;
        targetY = window.scrollY;
      }
    };

    const handleUserInterrupt = () => {
      if (isWheelDriven) cancelAnimation();
    };

    // Cinematic quartic ease for `#anchor` links (e.g., Hero chevron, footer/header anchors)
    const handleAnchorClick = (e) => {
      const link = e.target instanceof Element ? e.target.closest('a[href^="#"]') : null;
      if (!link) return;
      const hash = link.getAttribute('href');
      if (!hash || hash.length < 2) return;
      const dest = document.querySelector(hash);
      if (!dest) return;

      e.preventDefault();
      cancelAnimation();
      smoothScrollToTarget(dest);
    };

    window.addEventListener('wheel', handleWheel, { passive: false });
    window.addEventListener('scroll', handleNativeScroll, { passive: true });
    window.addEventListener('pointerdown', handleUserInterrupt, { passive: true });
    window.addEventListener('keydown', handleUserInterrupt, { passive: true });
    document.addEventListener('click', handleAnchorClick);

    return () => {
      cancelAnimation();
      if (activeProgrammaticRaf !== null) {
        cancelAnimationFrame(activeProgrammaticRaf);
        activeProgrammaticRaf = null;
      }
      window.removeEventListener('wheel', handleWheel);
      window.removeEventListener('scroll', handleNativeScroll);
      window.removeEventListener('pointerdown', handleUserInterrupt);
      window.removeEventListener('keydown', handleUserInterrupt);
      document.removeEventListener('click', handleAnchorClick);
    };
  }, [enabled]);

  return null;
}
