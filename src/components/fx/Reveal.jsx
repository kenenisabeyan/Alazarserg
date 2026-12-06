import React from 'react';
import { useInView } from '../../hooks/useInView';

/**
 * Editorial Scroll Reveal Primitive
 * Uses GPU-composited transform, opacity, clip-path, and subtle atmospheric un-blur with luxury silk curves.
 * Variants:
 * - 'fade-up' | 'slide-left' | 'slide-right' | 'scale-in' | 'curtain' | 'unveil'
 * - 'letterpress' | 'card-rise' | 'divider-expand' | 'photo-bloom'
 */
export function Reveal({
  children,
  variant = 'fade-up',
  delay = 0,
  duration = 480,
  threshold = 0.01,
  className = '',
  as: Component = 'div'
}) {
  const [ref, isVisible] = useInView({ threshold, rootMargin: '220px 0px 220px 0px' });
  const clampedDelay = Math.min(delay, 140);
  const clampedDuration = Math.min(duration, 560);

  return (
    <Component
      ref={ref}
      className={`editorial-reveal editorial-reveal--${variant} ${
        isVisible ? 'is-visible' : ''
      } ${className}`}
      style={{
        transitionDelay: `${clampedDelay}ms`,
        transitionDuration: `${clampedDuration}ms`,
      }}
    >
      {children}
    </Component>
  );
}
