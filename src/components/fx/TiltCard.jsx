import React, { useRef } from 'react';

/**
 * 3D Perspective Tilt Wrapper with Cursor Specular Glare
 * Updates transforms and radial champagne light reflection directly on DOM refs for 60/120fps performance.
 */
export function TiltCard({ children, className = '', glare = true }) {
  const cardRef = useRef(null);
  const glareRef = useRef(null);

  const handleMove = (e) => {
    const el = cardRef.current;
    if (!el) return;
    if (
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ||
      window.matchMedia?.('(pointer: coarse)').matches
    ) {
      return;
    }

    const rect = el.getBoundingClientRect();
    const xPct = (e.clientX - rect.left) / rect.width;
    const yPct = (e.clientY - rect.top) / rect.height;
    const rotateX = (yPct - 0.5) * -7;
    const rotateY = (xPct - 0.5) * 7;

    el.style.transform = `perspective(1100px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(
      2
    )}deg) scale3d(1.015,1.015,1.015)`;

    if (glare && glareRef.current) {
      glareRef.current.style.opacity = '1';
      glareRef.current.style.background = `radial-gradient(circle 280px at ${(xPct * 100).toFixed(
        1
      )}% ${(yPct * 100).toFixed(1)}%, rgba(255, 244, 214, 0.2), rgba(212, 180, 124, 0.06) 45%, transparent 72%)`;
    }
  };

  const handleLeave = () => {
    if (cardRef.current) {
      cardRef.current.style.transform =
        'perspective(1100px) rotateX(0deg) rotateY(0deg) scale3d(1,1,1)';
    }
    if (glareRef.current) {
      glareRef.current.style.opacity = '0';
    }
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      className={`relative transition-transform duration-500 ease-[cubic-bezier(0.19,1,0.22,1)] will-change-transform ${className}`}
      style={{
        transform: 'perspective(1100px) rotateX(0deg) rotateY(0deg) scale3d(1,1,1)'
      }}
    >
      {children}
      {glare && (
        <div
          ref={glareRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-20 rounded-[inherit] opacity-0 transition-opacity duration-500"
        />
      )}
    </div>
  );
}
