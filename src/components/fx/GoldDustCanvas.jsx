import React, { useRef, useEffect } from 'react';

/**
 * Ambient Golden Dust Particles Canvas
 * Lightweight 60fps canvas particle field with twinkling champagne luminescence.
 */
export function GoldDustCanvas({ intensity = 1 }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animId = null;
    let isVisible = false;

    // Pre-render one glowing gold particle sprite instead of allocating radial gradients per frame
    const sprite = document.createElement('canvas');
    sprite.width = 32;
    sprite.height = 32;
    const sctx = sprite.getContext('2d');
    const grad = sctx.createRadialGradient(16, 16, 0, 16, 16, 16);
    grad.addColorStop(0, 'rgba(255, 245, 215, 1)');
    grad.addColorStop(0.45, 'rgba(212, 175, 108, 0.65)');
    grad.addColorStop(1, 'rgba(212, 175, 108, 0)');
    sctx.fillStyle = grad;
    sctx.fillRect(0, 0, 32, 32);

    const resize = () => {
      const dpr = 1;
      canvas.width = canvas.offsetWidth * dpr;
      canvas.height = canvas.offsetHeight * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener('resize', resize);

    const count = Math.floor(20 * intensity);
    const particles = Array.from({ length: count }, () => ({
      x: Math.random() * canvas.offsetWidth,
      y: Math.random() * canvas.offsetHeight,
      r: Math.random() * 2.2 + 0.6,
      vx: (Math.random() - 0.5) * 0.36,
      vy: -(Math.random() * 0.52 + 0.16),
      alpha: Math.random() * 0.6 + 0.15,
      phase: Math.random() * Math.PI * 2,
      speed: Math.random() * 0.036 + 0.014
    }));

    let lastFrameTime = 0;
    const render = (now = 0) => {
      if (!isVisible) {
        animId = null;
        return;
      }
      if (now - lastFrameTime < 32) {
        animId = requestAnimationFrame(render);
        return;
      }
      lastFrameTime = now;
      const w = canvas.offsetWidth;
      const h = canvas.offsetHeight;
      ctx.clearRect(0, 0, w, h);

      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;
        p.phase += p.speed;

        if (p.y < -10) {
          p.y = h + 10;
          p.x = Math.random() * w;
        }
        if (p.x < -10) p.x = w + 10;
        if (p.x > w + 10) p.x = -10;

        const size = p.r * 6.4;
        ctx.globalAlpha = p.alpha * (0.45 + 0.55 * Math.sin(p.phase));
        ctx.drawImage(sprite, p.x - size * 0.5, p.y - size * 0.5, size, size);
      }
      ctx.globalAlpha = 1;
      animId = requestAnimationFrame(render);
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
        if (isVisible && animId === null) {
          animId = requestAnimationFrame(render);
        } else if (!isVisible && animId !== null) {
          cancelAnimationFrame(animId);
          animId = null;
        }
      },
      { threshold: 0.01 }
    );
    observer.observe(canvas);

    return () => {
      observer.disconnect();
      if (animId !== null) cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
    };
  }, [intensity]);

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none absolute inset-0 h-full w-full"
      aria-hidden="true"
    />
  );
}
