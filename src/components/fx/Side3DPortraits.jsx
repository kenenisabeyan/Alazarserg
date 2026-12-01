import React, { useState } from 'react';
import { Sparkles, Heart } from 'lucide-react';
import groomPhoto from '../../assets/keno.jpg';
import bridePhoto from '../../assets/kenoo.jpg';

/**
 * 3D Animated Flanking Celebrity Loved Portraits
 * Enhanced clarity, radiant gold illumination, and elevated visibility
 */
export function Side3DPortraits({ mouseOffset = { x: 0, y: 0 } }) {
  const [hoveredSide, setHoveredSide] = useState(null);

  const portraits = {
    groom: {
      title: 'Alazar',
      subtitle: 'The Groom',
      quote: 'My greatest journey began the moment I saw you.',
      image: groomPhoto,
      accent: '#B89B72'
    },
    bride: {
      title: 'Serg',
      subtitle: 'The Bride',
      quote: 'With you, every day feels like poetry and home.',
      image: bridePhoto,
      accent: '#D4B47C'
    }
  };

  return (
    <div className="pointer-events-none absolute inset-0 z-10 flex items-center justify-between px-3 sm:px-8 lg:px-14 xl:px-16 overflow-hidden select-none">
      {/* ================================================================
          LEFT 3D PORTRAIT: THE GROOM (ALAZAR)
         ================================================================ */}
      <div
        className="pointer-events-auto block side-portrait-left-float transition-transform duration-700 ease-out"
        style={{
          perspective: '1200px',
          transform: `translate3d(${mouseOffset.x * -14}px, ${mouseOffset.y * -10}px, 0)`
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
                ? 'rotateY(6deg) rotateX(2deg) scale(1.06) translateY(-6px)'
                : `rotateY(${14 + mouseOffset.x * 6}deg) rotateX(${-4 + mouseOffset.y * -4}deg)`
          }}
        >
          {/* Radiant Warm Golden Aura Bloom */}
          <div
            className="absolute -inset-4 sm:-inset-6 rounded-t-[80px] sm:rounded-t-[150px] rounded-b-3xl opacity-85 blur-xl sm:blur-2xl transition-opacity duration-700 group-hover:opacity-100"
            style={{
              background:
                'radial-gradient(circle at 50% 40%, rgba(248, 217, 148, 0.85) 0%, rgba(212, 180, 124, 0.45) 50%, transparent 75%)'
            }}
          />

          {/* Main Arched 3D Luxury Bezel Frame */}
          <div
            className="relative h-[180px] w-[105px] xs:h-[210px] xs:w-[120px] sm:h-[290px] sm:w-[175px] md:h-[360px] md:w-[215px] lg:h-[420px] lg:w-[250px] xl:h-[460px] xl:w-[275px] overflow-hidden rounded-t-[60px] xs:rounded-t-[72px] sm:rounded-t-[105px] md:rounded-t-[136px] rounded-b-xl md:rounded-b-2xl border sm:border-2 border-[#D4B47C] p-1 sm:p-1.5 md:p-2 transition-all duration-500"
            style={{
              background:
                'linear-gradient(145deg, #FFFDF9 0%, #F8EFE0 35%, #EADBBE 70%, #CCA86E 100%)',
              boxShadow:
                '0 20px 50px -10px rgba(0, 0, 0, 0.45), 0 0 28px rgba(212, 180, 124, 0.42), 0 0 0 1px rgba(255, 255, 255, 0.95) inset'
            }}
          >
            {/* Inner Fine Gold Inlay Molding */}
            <div className="pointer-events-none absolute inset-1 sm:inset-1.5 md:inset-2 rounded-t-[52px] xs:rounded-t-[64px] sm:rounded-t-[96px] md:rounded-t-[128px] rounded-b-lg md:rounded-b-xl border border-[#B89B72]/60 z-20" />

            {/* Portrait Image Canvas Container — Highly Visible & Crisp */}
            <div className="relative h-full w-full overflow-hidden rounded-t-[50px] xs:rounded-t-[62px] sm:rounded-t-[94px] md:rounded-t-[126px] rounded-b-lg md:rounded-b-xl bg-[#FAF8F5]">
              <img
                src={portraits.groom.image}
                alt={`${portraits.groom.title} - ${portraits.groom.subtitle}`}
                className="h-full w-full object-cover object-center filter contrast-[1.06] brightness-[1.08] saturate-[1.05] transition-transform duration-1000 ease-out group-hover:scale-108"
                loading="eager"
              />

              {/* Luminous Soft Warm Glaze (Gentle bottom shadow only so face stays crystal clear) */}
              <div
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    'linear-gradient(180deg, rgba(255, 255, 255, 0.08) 0%, transparent 60%, rgba(31, 29, 27, 0.32) 100%)'
                }}
              />

              {/* Diagonal Light Sheen Sweep Animation */}
              <div
                className="pointer-events-none absolute -inset-full opacity-0 transition-opacity duration-1000 group-hover:opacity-100 animate-pulse-slow"
                style={{
                  background:
                    'linear-gradient(120deg, transparent 38%, rgba(255, 255, 255, 0.45) 50%, transparent 62%)'
                }}
              />

              {/* Bottom Caption Pill */}
              <div className="absolute inset-x-1 bottom-1 sm:inset-x-2.5 sm:bottom-2.5 md:inset-x-3 md:bottom-3 z-20 rounded-lg sm:rounded-xl border border-white/60 bg-[#FAF8F5]/92 p-1 sm:p-1.5 md:p-2.5 text-center backdrop-blur-md shadow-md transition-transform duration-500 group-hover:translate-y-[-2px]">
                <span className="block font-sans text-[7px] sm:text-[9px] font-semibold uppercase tracking-[0.16em] sm:tracking-[0.24em] text-[#9E7D49]">
                  {portraits.groom.subtitle}
                </span>
                <h3 className="font-serif text-[11px] sm:text-base md:text-lg font-medium text-[#1F1D1B] leading-tight">
                  {portraits.groom.title}
                </h3>
                <p className="hidden md:block mt-0.5 font-serif text-[11px] italic text-[#5C554E] line-clamp-1">
                  "{portraits.groom.quote}"
                </p>
              </div>

              {/* Top Luxury Sparkle Badge */}
              <div className="absolute left-1.5 top-1.5 sm:left-3 sm:top-3.5 z-20 flex h-4 w-4 sm:h-6 sm:w-6 md:h-7 md:w-7 items-center justify-center rounded-full border border-white/70 bg-[#FAF8F5]/90 text-[#9E7D49] shadow-sm backdrop-blur-sm">
                <Sparkles className="h-2 w-2 sm:h-3 sm:w-3 md:h-3.5 md:w-3.5" />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ================================================================
          RIGHT 3D PORTRAIT: THE BRIDE (SERG)
         ================================================================ */}
      <div
        className="pointer-events-auto block side-portrait-right-float transition-transform duration-700 ease-out"
        style={{
          perspective: '1200px',
          transform: `translate3d(${mouseOffset.x * 14}px, ${mouseOffset.y * 10}px, 0)`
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
                ? 'rotateY(-6deg) rotateX(2deg) scale(1.06) translateY(-6px)'
                : `rotateY(${-14 + mouseOffset.x * 6}deg) rotateX(${-4 + mouseOffset.y * -4}deg)`
          }}
        >
          {/* Radiant Warm Golden Aura Bloom */}
          <div
            className="absolute -inset-4 sm:-inset-6 rounded-t-[80px] sm:rounded-t-[150px] rounded-b-3xl opacity-85 blur-xl sm:blur-2xl transition-opacity duration-700 group-hover:opacity-100"
            style={{
              background:
                'radial-gradient(circle at 50% 40%, rgba(248, 217, 148, 0.85) 0%, rgba(212, 180, 124, 0.45) 50%, transparent 75%)'
            }}
          />

          {/* Main Arched 3D Luxury Bezel Frame */}
          <div
            className="relative h-[180px] w-[105px] xs:h-[210px] xs:w-[120px] sm:h-[290px] sm:w-[175px] md:h-[360px] md:w-[215px] lg:h-[420px] lg:w-[250px] xl:h-[460px] xl:w-[275px] overflow-hidden rounded-t-[60px] xs:rounded-t-[72px] sm:rounded-t-[105px] md:rounded-t-[136px] rounded-b-xl md:rounded-b-2xl border sm:border-2 border-[#D4B47C] p-1 sm:p-1.5 md:p-2 transition-all duration-500"
            style={{
              background:
                'linear-gradient(215deg, #FFFDF9 0%, #F8EFE0 35%, #EADBBE 70%, #CCA86E 100%)',
              boxShadow:
                '0 20px 50px -10px rgba(0, 0, 0, 0.45), 0 0 28px rgba(212, 180, 124, 0.42), 0 0 0 1px rgba(255, 255, 255, 0.95) inset'
            }}
          >
            {/* Inner Fine Gold Inlay Molding */}
            <div className="pointer-events-none absolute inset-1 sm:inset-1.5 md:inset-2 rounded-t-[52px] xs:rounded-t-[64px] sm:rounded-t-[96px] md:rounded-t-[128px] rounded-b-lg md:rounded-b-xl border border-[#B89B72]/60 z-20" />

            {/* Portrait Image Canvas Container — Highly Visible & Crisp */}
            <div className="relative h-full w-full overflow-hidden rounded-t-[50px] xs:rounded-t-[62px] sm:rounded-t-[94px] md:rounded-t-[126px] rounded-b-lg md:rounded-b-xl bg-[#FAF8F5]">
              <img
                src={portraits.bride.image}
                alt={`${portraits.bride.title} - ${portraits.bride.subtitle}`}
                className="h-full w-full object-cover object-center filter contrast-[1.06] brightness-[1.08] saturate-[1.05] transition-transform duration-1000 ease-out group-hover:scale-108"
                loading="eager"
              />

              {/* Luminous Soft Warm Glaze */}
              <div
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    'linear-gradient(180deg, rgba(255, 255, 255, 0.08) 0%, transparent 60%, rgba(31, 29, 27, 0.32) 100%)'
                }}
              />

              {/* Diagonal Light Sheen Sweep Animation */}
              <div
                className="pointer-events-none absolute -inset-full opacity-0 transition-opacity duration-1000 group-hover:opacity-100 animate-pulse-slow"
                style={{
                  background:
                    'linear-gradient(120deg, transparent 38%, rgba(255, 255, 255, 0.45) 50%, transparent 62%)'
                }}
              />

              {/* Bottom Caption Pill */}
              <div className="absolute inset-x-1 bottom-1 sm:inset-x-2.5 sm:bottom-2.5 md:inset-x-3 md:bottom-3 z-20 rounded-lg sm:rounded-xl border border-white/60 bg-[#FAF8F5]/92 p-1 sm:p-1.5 md:p-2.5 text-center backdrop-blur-md shadow-md transition-transform duration-500 group-hover:translate-y-[-2px]">
                <span className="block font-sans text-[7px] sm:text-[9px] font-semibold uppercase tracking-[0.16em] sm:tracking-[0.24em] text-[#9E7D49]">
                  {portraits.bride.subtitle}
                </span>
                <h3 className="font-serif text-[11px] sm:text-base md:text-lg font-medium text-[#1F1D1B] leading-tight">
                  {portraits.bride.title}
                </h3>
                <p className="hidden md:block mt-0.5 font-serif text-[11px] italic text-[#5C554E] line-clamp-1">
                  "{portraits.bride.quote}"
                </p>
              </div>

              {/* Top Luxury Heart Badge */}
              <div className="absolute right-1.5 top-1.5 sm:right-3 sm:top-3.5 z-20 flex h-4 w-4 sm:h-6 sm:w-6 md:h-7 md:w-7 items-center justify-center rounded-full border border-white/70 bg-[#FAF8F5]/90 text-[#9E7D49] shadow-sm backdrop-blur-sm">
                <Heart className="h-2 w-2 sm:h-3 sm:w-3 md:h-3.5 md:w-3.5 fill-[#B89B72] text-[#B89B72]" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
