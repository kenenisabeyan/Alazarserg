import { useState, useEffect, useRef } from 'react';

/**
 * Smooth intersection observer hook for editorial scroll animations.
 * Respects reduced-motion preferences and ensures sections already in or above
 * the viewport on fast scroll or anchor jumps reveal immediately.
 */
export function useInView(options = {}) {
  const { threshold = 0.01, rootMargin = '600px 0px 600px 0px' } = options;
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

    const checkVisible = () => {
      const rect = node.getBoundingClientRect();
      if (rect.top <= (window.innerHeight || 900) + 600) {
        setIsVisible(true);
        return true;
      }
      return false;
    };

    if (checkVisible()) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting || entry.boundingClientRect.top <= (window.innerHeight || 900) + 600) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold, rootMargin }
    );

    const onScroll = () => {
      if (checkVisible()) {
        observer.disconnect();
        window.removeEventListener('scroll', onScroll);
      }
    };

    observer.observe(node);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', onScroll);
    };
  }, [isVisible, threshold, rootMargin]);

  return [ref, isVisible];
}
