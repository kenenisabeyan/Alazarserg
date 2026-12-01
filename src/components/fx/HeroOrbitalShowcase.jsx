import React, { useState } from 'react';
import { Sparkles, Heart } from 'lucide-react';
import heroPhoto from '../../assets/keno.jpg';
import bridePhoto from '../../assets/kenoo.jpg';
import sunsetPhoto from '../../assets/kenooo.jpg';
import heritagePhoto from '../../assets/about.png';

/**
 * 3D Isometric Architectural Orbital Showcase for Alazar & Serg
 * Inspired by the floating hub-and-satellite architectural geometry,
 * crafted in alabaster marble, champagne gold, and the couple's portrait moments.
 */
export function HeroOrbitalShowcase({ mouseOffset = { x: 0, y: 0 } }) {
  const [activePod, setActivePod] = useState(null);

  const satellites = [
    {
      id: 'groom',
      title: 'Alazar',
      subtitle: 'The Groom',
      image: heroPhoto,
      posClass: 'left-0 sm:left-4 top-[14%] sm:top-[16%]',
      floatClass: 'side-portrait-left-float',
    },
    {
      id: 'bride',
      title: 'Serg',
      subtitle: 'The Bride',
      image: bridePhoto,
      posClass: 'right-0 sm:right-4 top-[12%] sm:top-[15%]',
      floatClass: 'side-portrait-right-float',
    },
    {
      id: 'kuriftu',
      title: 'Bishoftu',
      subtitle: 'April 24, 2027',
      image: sunsetPhoto,
      posClass: 'left-2 sm:left-2 bottom-[6%] sm:bottom-[10%]',
      floatClass: 'side-portrait-right-float',
    },
    {
      id: 'heritage',
      title: 'Forever',
      subtitle: 'Heritage & Joy',
      image: heritagePhoto,
      posClass: 'right-2 sm:right-2 bottom-[8%] sm:bottom-[12%]',
      floatClass: 'side-portrait-left-float',
    },
  ];

  const activePhoto = activePod
    ? satellites.find((s) => s.id === activePod)?.image || heroPhoto
    : heroPhoto;

  const activeCaption = activePod
    ? satellites.find((s) => s.id === activePod)
    : { title: 'Alazar & Serg', subtitle: '24 . 04 . 2027' };

  return (
    <div
      className="relative mx-auto flex h-[380px] w-full max-w-[640px] items-center justify-center select-none sm:h-[480px] lg:h-[540px]"
      style={{ perspective: '1400px' }}
    >
      {/* Ambient Radial Soft Aura Behind 3D Hub */}
      <div
        className="pointer-events-none absolute inset-6 rounded-full opacity-75 blur-3xl"
        style={{
          background:
            'radial-gradient(circle at 50% 48%, rgba(229, 201, 142, 0.34) 0%, rgba(184, 155, 114, 0.14) 48%, transparent 75%)'
        }}
      />

      {/* ================================================================
          ISOMETRIC ARCHITECTURAL RING & CONDUIT BASE (3D PARALLAX STAGE)
         ================================================================ */}
      <div
        className="relative flex h-full w-full items-center justify-center transition-transform duration-500 ease-out"
        style={{
          transformStyle: 'preserve-3d',
          transform: `rotateX(${mouseOffset.y * -4}deg) rotateY(${mouseOffset.x * 5}deg)`
        }}
      >
        {/* Tilted Sculpted Pedestal Rings + Wings SVG */}
        <svg
          viewBox="0 0 600 440"
          fill="none"
          className="pointer-events-none absolute inset-0 h-full w-full drop-shadow-[0_28px_45px_rgba(31,29,27,0.12)]"
        >
          <defs>
            <linearGradient id="stageGold" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#F5E4BE" />
              <stop offset="50%" stopColor="#B89B72" />
              <stop offset="100%" stopColor="#8B6D41" />
            </linearGradient>
            <linearGradient id="stageIvory" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="65%" stopColor="#F4EFE6" />
              <stop offset="100%" stopColor="#E3D7C3" />
            </linearGradient>
            <radialGradient id="coreLuminance" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#FFFDF8" stopOpacity="1" />
              <stop offset="55%" stopColor="#F5E2B8" stopOpacity="0.65" />
              <stop offset="100%" stopColor="#B89B72" stopOpacity="0" />
            </radialGradient>
          </defs>

          {/* Left & Right Architectural Conduit Wings */}
          <path
            d="M180 230 L68 178 L46 218 L175 275 Z"
            fill="url(#stageIvory)"
            stroke="#D6C7B2"
            strokeWidth="1.2"
          />
          <path
            d="M420 230 L532 178 L554 218 L425 275 Z"
            fill="url(#stageIvory)"
            stroke="#D6C7B2"
            strokeWidth="1.2"
          />
          <path
            d="M175 268 L52 325 L75 358 L195 296 Z"
            fill="url(#stageIvory)"
            stroke="#D6C7B2"
            strokeWidth="1.2"
          />
          <path
            d="M425 268 L548 325 L525 358 L405 296 Z"
            fill="url(#stageIvory)"
            stroke="#D6C7B2"
            strokeWidth="1.2"
          />

          {/* Glowing Gold Conduit Filaments to Satellites */}
          <path d="M210 232 L92 188" stroke="url(#stageGold)" strokeWidth="1.8" strokeDasharray="4 4" />
          <path d="M390 232 L508 188" stroke="url(#stageGold)" strokeWidth="1.8" strokeDasharray="4 4" />
          <path d="M212 276 L96 328" stroke="url(#stageGold)" strokeWidth="1.8" strokeDasharray="4 4" />
          <path d="M388 276 L504 328" stroke="url(#stageGold)" strokeWidth="1.8" strokeDasharray="4 4" />

          {/* Lower Pedestal Skirt Depth */}
          <path
            d="M168 258 C168 352, 432 352, 432 258 L414 325 C414 398, 186 398, 186 325 Z"
            fill="url(#stageIvory)"
            stroke="#CFC0AA"
            strokeWidth="1.2"
          />

          {/* Outer Isometric Ring Rim */}
          <ellipse
            cx="300"
            cy="245"
            rx="156"
            ry="88"
            fill="url(#stageIvory)"
            stroke="url(#stageGold)"
            strokeWidth="2.5"
          />

          {/* Inner Architectural Ring Track */}
          <ellipse
            cx="300"
            cy="245"
            rx="124"
            ry="68"
            fill="#1F1D1B"
            fillOpacity="0.92"
            stroke="#D4B47C"
            strokeWidth="2"
          />

          {/* Inner Luminous Core Aperture */}
          <ellipse cx="300" cy="245" rx="95" ry="50" fill="url(#coreLuminance)" />

          {/* 10 Faceted Architectural Pillars Around the Ring (matching the 10-block ring silhouette) */}
          {[
            [300, 152],
            [368, 162],
            [422, 190],
            [446, 232],
            [426, 276],
            [372, 304],
            [300, 314],
            [228, 304],
            [174, 276],
            [154, 232],
            [178, 190],
            [232, 162],
          ].map(([cx, cy], idx) => (
            <g key={idx} transform={`translate(${cx - 12}, ${cy - 10})`}>
              <rect
                width="24"
                height="16"
                rx="4"
                fill="#2D2926"
                stroke="#D4B47C"
                strokeWidth="1.1"
              />
              <rect x="4" y="4" width="16" height="8" rx="2" fill="#F8E9CA" fillOpacity="0.75" />
            </g>
          ))}
        </svg>

        {/* ================================================================
            CENTRAL FLOATING LUXURY MEDALLION ORB (COUPLE PORTRAIT)
           ================================================================ */}
        <div
          className="relative z-20 -mt-14 sm:-mt-16 flex flex-col items-center animate-float-gentle"
          style={{
            transform: `translate3d(${mouseOffset.x * 10}px, ${mouseOffset.y * 8}px, 30px)`
          }}
        >
          {/* Floating Gold Halo Ring */}
          <div className="relative flex h-44 w-44 sm:h-56 sm:w-56 items-center justify-center rounded-full p-2 shadow-[0_26px_55px_rgba(31,29,27,0.28)]"
            style={{
              background: 'linear-gradient(135deg, #FFFDF9 0%, #F3E2C0 45%, #B89B72 100%)'
            }}
          >
            {/* Outer delicate filigree border */}
            <div className="pointer-events-none absolute inset-1.5 rounded-full border border-white/80" />

            {/* Circular Photo Canvas */}
            <div className="relative h-full w-full overflow-hidden rounded-full border-2 border-[#B89B72]/70 bg-[#1F1D1B]">
              <img
                src={activePhoto}
                alt={activeCaption.title}
                className="h-full w-full object-cover object-center transition-all duration-500"
              />
              <div
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    'radial-gradient(circle at 30% 25%, rgba(255,255,255,0.22) 0%, transparent 45%, rgba(31,29,27,0.45) 100%)'
                }}
              />
            </div>

            {/* Subtle Floating Caption Tag */}
            <div className="absolute -bottom-3 rounded-full border border-[#B89B72]/60 bg-[#FAF8F5]/95 px-4 py-1 text-center shadow-md backdrop-blur-sm">
              <span className="block font-serif text-xs font-medium tracking-wider text-[#1F1D1B]">
                {activeCaption.title}
              </span>
              <span className="block font-sans text-[8px] uppercase tracking-[0.22em] text-[#9A7A49]">
                {activeCaption.subtitle}
              </span>
            </div>
          </div>
        </div>

        {/* ================================================================
            4 ORBITING SATELLITE PHOTO PODS AROUND CENTER HUB
           ================================================================ */}
        {satellites.map((pod) => {
          const isActive = activePod === pod.id;
          return (
            <button
              key={pod.id}
              type="button"
              onMouseEnter={() => setActivePod(pod.id)}
              onMouseLeave={() => setActivePod(null)}
              onFocus={() => setActivePod(pod.id)}
              onBlur={() => setActivePod(null)}
              onClick={() => setActivePod((prev) => (prev === pod.id ? null : pod.id))}
              aria-label={`Preview ${pod.title} — ${pod.subtitle}`}
              className={`group absolute ${pod.posClass} ${pod.floatClass} z-30 flex flex-col items-center focus:outline-none`}
            >
              {/* Satellite Dish Outer Ivory & Gold Rim */}
              <div
                className={`relative flex h-20 w-20 sm:h-24 sm:w-24 items-center justify-center rounded-full border-2 p-1.5 transition-all duration-300 ${
                  isActive
                    ? 'scale-110 border-[#B89B72] shadow-[0_18px_36px_rgba(184,155,114,0.38)]'
                    : 'border-[#D4B47C]/70 shadow-[0_14px_28px_rgba(31,29,27,0.16)] group-hover:scale-[1.08]'
                }`}
                style={{
                  background: 'linear-gradient(145deg, #FFFFFF 0%, #EFE7DA 60%, #D9C39F 100%)'
                }}
              >
                <div className="relative h-full w-full overflow-hidden rounded-full border border-[#B89B72]/50 bg-[#1F1D1B]">
                  <img
                    src={pod.image}
                    alt={`${pod.title} — ${pod.subtitle}`}
                    className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-white/10" />
                </div>

                {/* Micro Badge Icon */}
                <span className="absolute -right-0.5 -top-0.5 flex h-5 w-5 items-center justify-center rounded-full border border-white bg-[#FAF8F5] text-[#B89B72] shadow-sm">
                  {pod.id === 'bride' ? (
                    <Heart className="h-2.5 w-2.5 fill-[#B89B72]" />
                  ) : (
                    <Sparkles className="h-2.5 w-2.5" />
                  )}
                </span>
              </div>

              {/* Pod Micro Label */}
              <span className="mt-1.5 rounded-full border border-[#B89B72]/35 bg-[#FAF8F5]/[0.92] px-2.5 py-0.5 font-sans text-[9px] font-medium uppercase tracking-[0.18em] text-[#5C554E] shadow-sm transition group-hover:border-[#B89B72] group-hover:text-[#1F1D1B]">
                {pod.title}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
