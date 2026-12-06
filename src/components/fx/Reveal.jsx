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
  duration = 920,
  threshold = 0.04,
  className = '',
  as: Component = 'div'
}) {
  const [ref, isVisible] = useInView({ threshold, rootMargin: '0px 0px -4% 0px' });

  return (
    <Component
      ref={ref}
      className={`editorial-reveal editorial-reveal--${variant} ${
        isVisible ? 'is-visible' : ''
      } ${className}`}
      style={{
        transitionDelay: `${delay}ms`,
        transitionDuration: `${duration}ms`,
      }}
    >
      {children}
    </Component>
  );
}
