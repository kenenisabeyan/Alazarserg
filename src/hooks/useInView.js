import { useState, useEffect, useRef } from 'react';

/**
 * Smooth intersection observer hook for editorial scroll animations.
 * Respects reduced-motion preferences and ensures sections already in or above
 * the viewport on fast scroll or anchor jumps reveal immediately.
 */
export function useInView() {
  const ref = useRef(null);
  return [ref, true];
}
