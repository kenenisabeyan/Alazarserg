import React, { useState } from 'react';
import { Sparkles, Heart } from 'lucide-react';
import groomPhoto from '../../assets/keno.jpg';
import bridePhoto from '../../assets/kenoo.jpg';

/**
 * 3D Animated Flanking Portraits
 * Subtly blended at rest so the central couple title & panoramic arch remain primary,
 * gently illuminating when hovered or tapped.
 */
export function Side3DPortraits({ mouseOffset = { x: 0, y: 0 } }) {
  const [hoveredSide, setHoveredSide] = useState(null);

  const portraits = {
    groom: {
      title: 'Alazar',
      subtitle: 'The Groom',
      quote: 'My greatest journey began the moment I saw you.',
      image: groomPhoto,
    },
    bride: {
      title: 'Hirut',
      subtitle: 'The Bride',
      quote: 'With you, every day feels like poetry and home.',
      image: bridePhoto,
    }
  };

  return (
    <div className="pointer-events-none absolute inset-0 z-10 flex items-center justify-between px-2 sm:px-5 lg:px-10 xl:px-14 overflow-hidden select-none">
      {/* ================================================================
          LEFT 3D PORTRAIT: THE GROOM (ALAZAR)
         ================================================================ */}
      <div
        className="pointer-events-auto block side-portrait-left-float opacity-40 sm:opacity-55 hover:opacity-95 transition-all duration-700 ease-out"
        style={{
          perspective: '1200px',
          transform: `translate3d(${mouseOffset.x * -12}px, ${mouseOffset.y * -8}px, 0)`
        }}
        onMouseEnter={() => setHoveredSide('left')}
        onMouseLeave={() => setHoveredSide(null)}
        onTouchStart={() => setHoveredSide('left')}
        onTouchEnd={() => setHoveredSide(null)}
      >
        <div
          className="group relative cursor-pointer transition-all duration-700 ease-out"
          style={{
            transformStyle: 'preserve-3d',
            transform:
              hoveredSide === 'left'
                ? 'rotateY(6deg) rotateX(2deg) scale(1.05) translateY(-6px)'
                : `rotateY(${16 + mouseOffset.x * 5}deg) rotateX(${-4 + mouseOffset.y * -4}deg)`
          }}
        >
          {/* Soft Ambient Golden Aura Bloom */}
          <div
            className="absolute -inset-3 sm:-inset-4 rounded-t-[70px] sm:rounded-t-[130px] rounded-b-2xl opacity-35 blur-xl sm:blur-2xl transition-opacity duration-700 group-hover:opacity-80"
            style={{
              background:
                'radial-gradient(circle at 50% 40%, rgba(248, 217, 148, 0.55) 0%, rgba(184, 155, 114, 0.22) 55%, transparent 78%)'
            }}
          />

          {/* Main Arched 3D Bezel Frame */}
          <div
            className="relative h-[135px] w-[78px] sm:h-[235px] sm:w-[140px] md:h-[300px] md:w-[178px] lg:h-[355px] lg:w-[210px] xl:h-[390px] xl:w-[230px] overflow-hidden rounded-t-[44px] sm:rounded-t-[82px] md:rounded-t-[110px] rounded-b-xl md:rounded-b-2xl border border-[#D4B47C]/60 p-1 sm:p-1.5 transition-all duration-500"
            style={{
              background:
                'linear-gradient(145deg, rgba(255,253,249,0.75) 0%, rgba(245,234,215,0.65) 45%, rgba(201,169,119,0.55) 100%)',
              boxShadow:
                '0 16px 38px -12px rgba(0, 0, 0, 0.45), 0 0 18px rgba(212, 180, 124, 0.22), 0 0 0 1px rgba(255, 255, 255, 0.45) inset'
            }}
          >
            {/* Inner Fine Gold Inlay Molding */}
            <div className="pointer-events-none absolute inset-1 sm:inset-1.5 rounded-t-[38px] sm:rounded-t-[74px] md:rounded-t-[102px] rounded-b-lg md:rounded-b-xl border border-[#B89B72]/40 z-20" />

            {/* Portrait Image Canvas Container */}
            <div className="relative h-full w-full overflow-hidden rounded-t-[36px] sm:rounded-t-[72px] md:rounded-t-[100px] rounded-b-lg md:rounded-b-xl bg-[#1F1D1B]">
              <img
                src={portraits.groom.image}
                alt={`${portraits.groom.title} - ${portraits.groom.subtitle}`}
                className="h-full w-full object-cover object-center filter contrast-[1.03] brightness-[0.88] group-hover:brightness-[1.02] transition-all duration-700 ease-out group-hover:scale-[1.06]"
                loading="eager"
              />

              {/* Moody Hero Blend Vignette Overlay */}
              <div
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    'linear-gradient(180deg, rgba(31, 29, 27, 0.28) 0%, rgba(31, 29, 27, 0.16) 50%, rgba(18, 16, 14, 0.65) 100%)'
                }}
              />

              {/* Diagonal Light Sheen Sweep Animation */}
              <div
                className="pointer-events-none absolute -inset-full opacity-0 transition-opacity duration-1000 group-hover:opacity-100 animate-pulse-slow"
                style={{
                  background:
                    'linear-gradient(120deg, transparent 38%, rgba(255, 255, 255, 0.35) 50%, transparent 62%)'
                }}
              />

              {/* Bottom Caption Pill */}
              <div className="absolute inset-x-1 bottom-1 sm:inset-x-2 sm:bottom-2 md:inset-x-2.5 md:bottom-2.5 z-20 rounded-lg sm:rounded-xl border border-white/40 bg-[#FAF8F5]/85 p-1 sm:p-1.5 md:p-2 text-center backdrop-blur-md shadow-sm transition-transform duration-500 group-hover:translate-y-[-2px]">
                <span className="block font-sans text-[6px] sm:text-[8px] font-semibold uppercase tracking-[0.16em] sm:tracking-[0.22em] text-[#8E7042]">
                  {portraits.groom.subtitle}
                </span>
                <h3 className="font-serif text-[10px] sm:text-sm md:text-base font-medium text-[#1F1D1B] leading-tight">
                  {portraits.groom.title}
                </h3>
                <p className="hidden lg:block mt-0.5 font-serif text-[10px] italic text-[#5C554E] line-clamp-1">
                  "{portraits.groom.quote}"
                </p>
              </div>

              {/* Top Luxury Sparkle Badge */}
              <div className="absolute left-1.5 top-1.5 sm:left-2.5 sm:top-3 z-20 flex h-3.5 w-3.5 sm:h-5 sm:w-5 md:h-6 md:w-6 items-center justify-center rounded-full border border-white/50 bg-[#FAF8F5]/80 text-[#9E7D49] shadow-sm backdrop-blur-sm">
                <Sparkles className="h-2 w-2 sm:h-2.5 sm:w-2.5 md:h-3 md:w-3" />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ================================================================
          RIGHT 3D PORTRAIT: THE BRIDE (HIRUT)
         ================================================================ */}
      <div
        className="pointer-events-auto block side-portrait-right-float opacity-40 sm:opacity-55 hover:opacity-95 transition-all duration-700 ease-out"
        style={{
          perspective: '1200px',
          transform: `translate3d(${mouseOffset.x * 12}px, ${mouseOffset.y * 8}px, 0)`
        }}
        onMouseEnter={() => setHoveredSide('right')}
        onMouseLeave={() => setHoveredSide(null)}
        onTouchStart={() => setHoveredSide('right')}
        onTouchEnd={() => setHoveredSide(null)}
      >
        <div
          className="group relative cursor-pointer transition-all duration-700 ease-out"
          style={{
            transformStyle: 'preserve-3d',
            transform:
              hoveredSide === 'right'
                ? 'rotateY(-6deg) rotateX(2deg) scale(1.05) translateY(-6px)'
                : `rotateY(${-16 + mouseOffset.x * 5}deg) rotateX(${-4 + mouseOffset.y * -4}deg)`
          }}
        >
          {/* Soft Ambient Golden Aura Bloom */}
          <div
            className="absolute -inset-3 sm:-inset-4 rounded-t-[70px] sm:rounded-t-[130px] rounded-b-2xl opacity-35 blur-xl sm:blur-2xl transition-opacity duration-700 group-hover:opacity-80"
            style={{
              background:
                'radial-gradient(circle at 50% 40%, rgba(248, 217, 148, 0.55) 0%, rgba(184, 155, 114, 0.22) 55%, transparent 78%)'
            }}
          />

          {/* Main Arched 3D Bezel Frame */}
          <div
            className="relative h-[135px] w-[78px] sm:h-[235px] sm:w-[140px] md:h-[300px] md:w-[178px] lg:h-[355px] lg:w-[210px] xl:h-[390px] xl:w-[230px] overflow-hidden rounded-t-[44px] sm:rounded-t-[82px] md:rounded-t-[110px] rounded-b-xl md:rounded-b-2xl border border-[#D4B47C]/60 p-1 sm:p-1.5 transition-all duration-500"
            style={{
              background:
                'linear-gradient(215deg, rgba(255,253,249,0.75) 0%, rgba(245,234,215,0.65) 45%, rgba(201,169,119,0.55) 100%)',
              boxShadow:
                '0 16px 38px -12px rgba(0, 0, 0, 0.45), 0 0 18px rgba(212, 180, 124, 0.22), 0 0 0 1px rgba(255, 255, 255, 0.45) inset'
            }}
          >
            {/* Inner Fine Gold Inlay Molding */}
            <div className="pointer-events-none absolute inset-1 sm:inset-1.5 rounded-t-[38px] sm:rounded-t-[74px] md:rounded-t-[102px] rounded-b-lg md:rounded-b-xl border border-[#B89B72]/40 z-20" />

            {/* Portrait Image Canvas Container */}
            <div className="relative h-full w-full overflow-hidden rounded-t-[36px] sm:rounded-t-[72px] md:rounded-t-[100px] rounded-b-lg md:rounded-b-xl bg-[#1F1D1B]">
              <img
                src={portraits.bride.image}
                alt={`${portraits.bride.title} - ${portraits.bride.subtitle}`}
                className="h-full w-full object-cover object-center filter contrast-[1.03] brightness-[0.88] group-hover:brightness-[1.02] transition-all duration-700 ease-out group-hover:scale-[1.06]"
                loading="eager"
              />

              {/* Moody Hero Blend Vignette Overlay */}
              <div
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    'linear-gradient(180deg, rgba(31, 29, 27, 0.28) 0%, rgba(31, 29, 27, 0.16) 50%, rgba(18, 16, 14, 0.65) 100%)'
                }}
              />

              {/* Diagonal Light Sheen Sweep Animation */}
              <div
                className="pointer-events-none absolute -inset-full opacity-0 transition-opacity duration-1000 group-hover:opacity-100 animate-pulse-slow"
                style={{
                  background:
                    'linear-gradient(120deg, transparent 38%, rgba(255, 255, 255, 0.35) 50%, transparent 62%)'
                }}
              />

              {/* Bottom Caption Pill */}
              <div className="absolute inset-x-1 bottom-1 sm:inset-x-2 sm:bottom-2 md:inset-x-2.5 md:bottom-2.5 z-20 rounded-lg sm:rounded-xl border border-white/40 bg-[#FAF8F5]/85 p-1 sm:p-1.5 md:p-2 text-center backdrop-blur-md shadow-sm transition-transform duration-500 group-hover:translate-y-[-2px]">
                <span className="block font-sans text-[6px] sm:text-[8px] font-semibold uppercase tracking-[0.16em] sm:tracking-[0.22em] text-[#8E7042]">
                  {portraits.bride.subtitle}
                </span>
                <h3 className="font-serif text-[10px] sm:text-sm md:text-base font-medium text-[#1F1D1B] leading-tight">
                  {portraits.bride.title}
                </h3>
                <p className="hidden lg:block mt-0.5 font-serif text-[10px] italic text-[#5C554E] line-clamp-1">
                  "{portraits.bride.quote}"
                </p>
              </div>

              {/* Top Luxury Heart Badge */}
              <div className="absolute right-1.5 top-1.5 sm:right-2.5 sm:top-3 z-20 flex h-3.5 w-3.5 sm:h-5 sm:w-5 md:h-6 md:w-6 items-center justify-center rounded-full border border-white/50 bg-[#FAF8F5]/80 text-[#9E7D49] shadow-sm backdrop-blur-sm">
                <Heart className="h-2 w-2 sm:h-2.5 sm:w-2.5 md:h-3 md:w-3 fill-[#B89B72] text-[#B89B72]" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
