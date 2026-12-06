import React, { useState } from 'react';
import { Sparkles, Heart } from 'lucide-react';
import groomPhoto from '../../assets/web/alazar.jpg';
import bridePhoto from '../../assets/web/img06.jpg';

/**
 * Single Sculpted Arched 3D Portrait Medallion
 */
function PortraitFrame({
  side,
  portrait,
  isHovered,
  onHover,
  mouseOffset,
  icon
}) {
  const isLeft = side === 'left';
  const tiltTransform = isHovered
    ? `rotateY(${isLeft ? 5 : -5}deg) rotateX(2deg) scale(1.06) translateY(-6px)`
    : `rotateY(${(isLeft ? 14 : -14) + mouseOffset.x * 5}deg) rotateX(${-3 + mouseOffset.y * -4}deg)`;

  return (
    <div
      className={`pointer-events-auto block ${
        isLeft ? 'side-portrait-left-float' : 'side-portrait-right-float'
      } opacity-75 sm:opacity-85 hover:opacity-100 transition-all duration-700 ease-out`}
      style={{
        perspective: '1200px',
        transform: `translate3d(${mouseOffset.x * (isLeft ? -10 : 10)}px, ${
          mouseOffset.y * (isLeft ? -6 : 6)
        }px, 0)`
      }}
      onMouseEnter={() => onHover(side)}
      onMouseLeave={() => onHover(null)}
      onTouchStart={() => onHover(side)}
      onTouchEnd={() => onHover(null)}
    >
      <div
        className="group relative cursor-pointer transition-all duration-700 ease-out"
        style={{
          transformStyle: 'preserve-3d',
          transform: tiltTransform
        }}
      >
        {/* Outer Floating Delicate Gold Wireframe Halo */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -inset-2 sm:-inset-2.5 rounded-t-[999px] rounded-b-xl border border-[#E5C98E]/35 transition-all duration-500 group-hover:-inset-3 group-hover:border-[#E5C98E]/75"
        />

        {/* Apex Diamond Ornament */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -top-2.5 left-1/2 z-30 h-1.5 w-1.5 -translate-x-1/2 rotate-45 border border-[#F5E6CC] bg-[#D4B47C] shadow-[0_0_8px_rgba(245,230,204,0.8)] transition-transform duration-500 group-hover:scale-125"
        />

        {/* Soft Ambient Golden Aura Bloom */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -inset-2.5 rounded-t-[999px] rounded-b-xl opacity-40 blur-lg transition-opacity duration-700 group-hover:opacity-85"
          style={{
            background:
              'radial-gradient(circle at 50% 42%, rgba(248, 217, 148, 0.52) 0%, rgba(184, 155, 114, 0.2) 55%, transparent 78%)'
          }}
        />

        {/* Main Petite Arched Bezel Frame */}
        <div
          className="relative h-[88px] w-[60px] sm:h-[132px] sm:w-[90px] md:h-[160px] md:w-[108px] lg:h-[182px] lg:w-[124px] xl:h-[200px] xl:w-[136px] overflow-hidden rounded-t-[999px] rounded-b-lg border border-[#E5C98E]/70 p-[2.5px] sm:p-[3.5px] transition-all duration-500"
          style={{
            background: isLeft
              ? 'linear-gradient(145deg, rgba(255,250,238,0.88) 0%, rgba(229,201,142,0.72) 50%, rgba(168,136,86,0.72) 100%)'
              : 'linear-gradient(215deg, rgba(255,250,238,0.88) 0%, rgba(229,201,142,0.72) 50%, rgba(168,136,86,0.72) 100%)',
            boxShadow:
              '0 18px 40px -12px rgba(0, 0, 0, 0.6), 0 0 22px rgba(212, 180, 124, 0.24)'
          }}
        >
          {/* Portrait Image Canvas Container */}
          <div className="relative h-full w-full overflow-hidden rounded-t-[999px] rounded-b-md bg-[#1B1917]">
            <img
              src={portrait.image}
              alt={portrait.title}
              loading="eager"
              fetchPriority="high"
              decoding="async"
              className={`h-full w-full object-cover brightness-[0.94] contrast-[1.03] transition-all duration-700 ease-out group-hover:brightness-[1.04] ${
                portrait.imgClassName || 'object-top group-hover:scale-[1.07]'
              }`}
            />

            {/* Editorial Bottom Vignette */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  'linear-gradient(180deg, rgba(20,18,16,0.08) 0%, rgba(20,18,16,0.08) 52%, rgba(14,12,10,0.82) 100%)'
              }}
            />

            {/* Diagonal Light Sheen Sweep */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-full opacity-0 transition-opacity duration-700 group-hover:opacity-100"
              style={{
                background:
                  'linear-gradient(120deg, transparent 40%, rgba(255, 250, 235, 0.28) 50%, transparent 60%)'
              }}
            />

            {/* Slim Bottom Nameplate (Name Only) */}
            <div className="absolute inset-x-0 bottom-0 z-20 border-t border-[#E5C98E]/35 bg-[#161412]/70 px-1 py-0.5 sm:px-2 sm:py-1 text-center backdrop-blur-md">
              <h3 className="font-serif text-[8.5px] sm:text-[11px] md:text-xs font-normal tracking-wide text-[#FAF8F5] leading-tight">
                {portrait.title}
              </h3>
            </div>

            {/* Subtle Corner Medallion Icon */}
            <div
              className={`absolute top-2 sm:top-2.5 ${
                isLeft ? 'left-1.5 sm:left-2.5' : 'right-1.5 sm:right-2.5'
              } z-20 flex h-3 w-3 sm:h-4 sm:w-4 items-center justify-center rounded-full border border-[#E5C98E]/50 bg-[#181614]/65 text-[#E5C98E] backdrop-blur-sm`}
            >
              {icon}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/**
 * 3D Animated Flanking Portraits
 * Compact jewel-framed hero medallions flanking the central couple title.
 */
export function Side3DPortraits({ mouseOffset = { x: 0, y: 0 } }) {
  const [hoveredSide, setHoveredSide] = useState(null);

  const portraits = {
    groom: {
      title: 'Alazar',
      image: groomPhoto,
      imgClassName: 'object-[50%_30%] scale-[1.38] origin-[50%_33%] group-hover:scale-[1.46]',
    },
    bride: {
      title: 'Hirut',
      image: bridePhoto,
      imgClassName: 'object-top group-hover:scale-[1.07]',
    }
  };

  return (
    <div className="pointer-events-none absolute inset-0 z-10 flex items-end justify-between px-2 pb-[68px] sm:px-6 sm:pb-12 md:pb-14 lg:px-10 lg:pb-16 xl:px-16 overflow-hidden select-none">
      <PortraitFrame
        side="left"
        portrait={portraits.groom}
        isHovered={hoveredSide === 'left'}
        onHover={setHoveredSide}
        mouseOffset={mouseOffset}
        icon={<Sparkles className="h-2 w-2 sm:h-2.5 sm:w-2.5" />}
      />

      <PortraitFrame
        side="right"
        portrait={portraits.bride}
        isHovered={hoveredSide === 'right'}
        onHover={setHoveredSide}
        mouseOffset={mouseOffset}
        icon={<Heart className="h-2 w-2 sm:h-2.5 sm:w-2.5 fill-[#E5C98E] text-[#E5C98E]" />}
      />
    </div>
  );
}
