import { useState, useEffect, useRef } from 'react';

/**
 * Smooth intersection observer hook for editorial scroll animations.
 * Respects reduced-motion preferences and ensures sections already in or above
 * the viewport on fast scroll or anchor jumps reveal immediately.
 */
export function useInView(options = {}) {
  const { threshold = 0.06, rootMargin = '0px 0px -6% 0px' } = options;
  const ref = useRef(null);
  const [isVisible, setIsVisible] = useState(() => {
    if (typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
      return true;
    }
    return false;
  });

  useEffect(() => {
    if (isVisible) return;
    const node = ref.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting || entry.boundingClientRect.top < window.innerHeight) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold, rootMargin }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [isVisible, threshold, rootMargin]);

  return [ref, isVisible];
}
