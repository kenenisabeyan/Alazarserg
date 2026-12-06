import React, { useState, useRef, useEffect } from 'react';
import { CrestFlourish } from '../art/RoyalOrnaments';
import { WEDDING_CONFIG } from '../../config/weddingConfig';
import { weddingAudio } from '../../utils/weddingAudio';
import { GoldDustCanvas } from './GoldDustCanvas';

/**
 * Layered Botanical Wedding Floral Bouquet SVG
 * Renders white calla lilies, shaded ivory garden roses, eucalyptus foliage,
 * pearl baby's breath buds, and metallic gold botanical sprigs.
 */
function WeddingFloralBouquet({ flip = false, compact = false, idSuffix = 'tr' }) {
  return (
    <svg
      viewBox="0 0 180 180"
      fill="none"
      className="h-full w-full drop-shadow-[0_10px_18px_rgba(24,29,22,0.28)]"
      style={flip ? { transform: 'rotate(180deg)' } : undefined}
    >
      <defs>
        <linearGradient id={`leafGrad-${idSuffix}`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#7C9174" />
          <stop offset="55%" stopColor="#586C52" />
          <stop offset="100%" stopColor="#3B4B36" />
        </linearGradient>
        <linearGradient id={`petalGrad-${idSuffix}`} x1="15%" y1="10%" x2="85%" y2="90%">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="65%" stopColor="#FAF6EC" />
          <stop offset="100%" stopColor="#E9DEC9" />
        </linearGradient>
        <linearGradient id={`goldLeaf-${idSuffix}`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#F5E2B4" />
          <stop offset="55%" stopColor="#D4B47C" />
          <stop offset="100%" stopColor="#9E7C44" />
        </linearGradient>
      </defs>

      {/* Trailing Sage & Eucalyptus Leaves */}
      <path d="M58 118 C36 92, 24 62, 34 32 C48 56, 58 84, 66 112 Z" fill={`url(#leafGrad-${idSuffix})`} />
      <path d="M62 114 C46 78, 52 44, 72 18 C78 52, 74 84, 68 112 Z" fill="#63785C" opacity="0.92" />
      <path d="M74 122 C102 104, 134 94, 162 106 C134 118, 106 126, 76 128 Z" fill={`url(#leafGrad-${idSuffix})`} />
      <path d="M68 128 C96 122, 128 126, 152 146 C122 146, 94 140, 68 134 Z" fill="#4B5D46" opacity="0.9" />
      <path d="M50 110 C28 112, 14 124, 8 142 C28 136, 42 126, 56 116 Z" fill="#5D7156" opacity="0.88" />

      {/* Leaf Midribs */}
      <path d="M38 42 Q50 76 62 110" stroke="#9BB092" strokeWidth="0.9" strokeLinecap="round" opacity="0.7" />
      <path d="M70 28 Q68 68 65 110" stroke="#9BB092" strokeWidth="0.9" strokeLinecap="round" opacity="0.7" />
      <path d="M150 107 Q114 112 76 125" stroke="#9BB092" strokeWidth="0.9" strokeLinecap="round" opacity="0.7" />

      {/* Champagne Gold Botanical Sprigs */}
      <path d="M68 110 Q96 64 134 34" stroke={`url(#goldLeaf-${idSuffix})`} strokeWidth="1.4" strokeLinecap="round" />
      <path d="M104 62 C110 48, 120 42, 132 42 C122 52, 114 58, 104 62 Z" fill={`url(#goldLeaf-${idSuffix})`} />
      <path d="M92 78 C84 64, 84 52, 92 42 C96 54, 96 66, 92 78 Z" fill={`url(#goldLeaf-${idSuffix})`} />
      <path d="M114 52 C124 44, 136 42, 146 48 C134 54, 124 56, 114 52 Z" fill={`url(#goldLeaf-${idSuffix})`} />

      {!compact && (
        <>
          {/* White Calla Lily Trumpet (Left & Upper Accent) */}
          <g>
            <path
              d="M52 104 C38 82, 34 54, 52 30 C64 46, 72 68, 66 96 Z"
              fill={`url(#petalGrad-${idSuffix})`}
              stroke="#DFD4BE"
              strokeWidth="1"
            />
            <path
              d="M52 104 C68 88, 92 66, 96 36 C82 52, 66 64, 58 88 Z"
              fill="#FFFFFF"
              stroke="#E6DEC9"
              strokeWidth="0.9"
            />
            <path d="M58 80 Q66 56 76 42" stroke="#D4B47C" strokeWidth="2.4" strokeLinecap="round" />
          </g>

          {/* Upper-Right Secondary Rose Bud */}
          <g>
            <path
              d="M108 76 C96 60, 102 42, 118 40 C134 42, 138 60, 126 76 Z"
              fill={`url(#petalGrad-${idSuffix})`}
              stroke="#E0D5BF"
              strokeWidth="0.9"
            />
            <path
              d="M108 62 C108 50, 122 46, 128 56 C126 66, 114 68, 108 62 Z"
              fill="#FFFFFF"
              stroke="#EADFCC"
              strokeWidth="0.8"
            />
            <circle cx="118" cy="57" r="4" fill="#E8CE96" opacity="0.85" />
          </g>
        </>
      )}

      {/* Primary Center Ivory Wedding Garden Rose */}
      <g>
        {/* Outer petals */}
        <path
          d="M66 130 C44 126, 36 102, 50 86 C64 74, 92 74, 106 88 C120 104, 112 128, 90 132 Z"
          fill={`url(#petalGrad-${idSuffix})`}
          stroke="#DFD3BC"
          strokeWidth="1"
        />
        <path
          d="M54 114 C46 98, 56 80, 74 78 C92 76, 108 90, 104 110 C100 124, 72 128, 54 114 Z"
          fill="#FFFDF8"
          stroke="#E5DAC5"
          strokeWidth="0.9"
        />
        {/* Mid-layer curved rose petals */}
        <path
          d="M60 104 C56 90, 68 80, 82 82 C96 84, 102 96, 94 110 C84 118, 66 116, 60 104 Z"
          fill="#FFFFFF"
          stroke="#E8DEC9"
          strokeWidth="0.9"
        />
        <path
          d="M66 100 C66 88, 78 84, 88 90 C94 96, 90 108, 78 110 C70 110, 66 106, 66 100 Z"
          fill="#FAF4E6"
          stroke="#DFD2BA"
          strokeWidth="0.8"
        />
        {/* Golden Stamen Center */}
        <circle cx="78" cy="98" r="6" fill="#E6C98C" opacity="0.9" />
        <circle cx="76" cy="97" r="2.2" fill="#B88E4A" />
        <circle cx="80" cy="96" r="1.4" fill="#FFF7DF" />
        <circle cx="79" cy="100" r="1.5" fill="#B88E4A" />
      </g>

      {/* Pearl Baby's Breath (Gypsophila) Blossoms */}
      <g>
        <path d="M88 96 Q116 74 142 68" stroke="#85977E" strokeWidth="0.9" opacity="0.7" />
        <path d="M56 122 Q36 138 22 152" stroke="#85977E" strokeWidth="0.9" opacity="0.7" />
        {[
          [138, 66, 4.2],
          [148, 74, 3.4],
          [128, 58, 3.5],
          [118, 86, 3.2],
          [34, 142, 4.0],
          [22, 152, 3.4],
          [44, 154, 3.2],
          [44, 70, 3.2],
          [32, 58, 2.8],
        ].map(([cx, cy, r], i) => (
          <g key={i}>
            <circle cx={cx} cy={cy} r={r} fill="#FFFFFF" stroke="#E7DEC9" strokeWidth="0.8" />
            <circle cx={cx} cy={cy} r={r * 0.36} fill="#E6C98E" />
          </g>
        ))}
      </g>

      {/* Delicate Satin Stem Ribbon Wrap */}
      <path
        d="M52 122 Q64 130 78 126"
        stroke="#D4B47C"
        strokeWidth="2.8"
        strokeLinecap="round"
        opacity="0.9"
      />
    </svg>
  );
}

/**
 * 3D Interactive Embossed Envelope Intro
 * Choreographed to match the studio reference sequence:
 * 1. Sealed resting state with 3D tilt, sharp sage envelope, florals, and wax seal
 * 2. Seal dissolves & top triangular flap hinges open upward (0.0s - 0.55s)
 * 3. Pure white invitation paper glides upward out of the pocket and holds (0.55s - 2.8s)
 * 4. Whole overlay cross-dissolves into the Hero section (2.8s - 3.65s)
 */
export function EnvelopeIntro({ onRevealHero, onComplete, guestName = '' }) {
  // 'sealed' -> 'flapOpening' -> 'cardRising' -> 'exiting' -> 'done'
  const [stage, setStage] = useState('sealed');
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const timersRef = useRef([]);

  useEffect(() => {
    return () => {
      timersRef.current.forEach((id) => clearTimeout(id));
    };
  }, []);

  const handlePointerMove = (e) => {
    if (stage !== 'sealed') return;
    const { clientX, clientY } = e;
    const x = (clientY / window.innerHeight - 0.5) * -6;
    const y = (clientX / window.innerWidth - 0.5) * 6;
    setTilt({ x, y });
  };

  const handleOpen = () => {
    if (stage !== 'sealed') return;
    weddingAudio.startFromGesture();
    if (typeof document !== 'undefined') {
      document.querySelectorAll('video').forEach((vid) => {
        vid.muted = true;
        vid.defaultMuted = true;
        vid.playsInline = true;
        vid.setAttribute('muted', '');
        vid.setAttribute('playsinline', '');
        vid.setAttribute('webkit-playsinline', 'true');
        vid.play().catch(() => {});
      });
    }
    setTilt({ x: 0, y: 0 });
    setStage('flapOpening');

    timersRef.current.push(
      setTimeout(() => setStage('cardRising'), 420),
      setTimeout(() => {
        setStage('exiting');
        onRevealHero?.();
      }, 1950),
      setTimeout(() => {
        setStage('done');
        onComplete?.();
      }, 2600)
    );
  };

  if (stage === 'done') return null;

  const isSealed = stage === 'sealed';
  const flapOpen = stage !== 'sealed';
  const cardOut = stage === 'cardRising' || stage === 'exiting';
  const isExiting = stage === 'exiting';

  return (
    <div
      onMouseMove={handlePointerMove}
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center overflow-hidden px-4 transition-all duration-[650ms] ease-out ${
        isExiting ? 'pointer-events-none opacity-0 scale-[1.04]' : 'opacity-100 scale-100'
      }`}
      style={{
        perspective: '1800px',
        background:
          'linear-gradient(155deg, #2D1F22 0%, #211719 48%, #151112 100%)'
      }}
    >
      {/* Warm Candlelit Champagne & Dusty Rose Backlight Glow Behind Envelope */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 50% 54%, rgba(235, 205, 158, 0.30) 0%, rgba(178, 126, 114, 0.15) 34%, rgba(45, 31, 34, 0.15) 62%, rgba(18, 13, 14, 0.72) 100%)'
        }}
      />

      <GoldDustCanvas intensity={0.78} />

      {/* Top Header Above Envelope */}
      <div
        className={`relative z-20 mb-7 sm:mb-9 text-center transition-all duration-700 ${
          cardOut
            ? '-translate-y-4 opacity-0'
            : flapOpen
            ? '-translate-y-2 opacity-60'
            : 'opacity-100'
        }`}
      >
        <CrestFlourish variant="dark" className="mx-auto mb-2.5 h-7 w-32" />
        <p className="font-sans text-[10px] sm:text-[11px] uppercase tracking-[0.38em] text-[#E8D4AE]">
          We&apos;re Getting Married
        </p>
        <h1 className="mt-2 font-serif text-4xl sm:text-5xl md:text-[3.25rem] font-light text-[#FAF6EE] tracking-wide drop-shadow-[0_4px_20px_rgba(0,0,0,0.45)]">
          {WEDDING_CONFIG.couple.groom}{' '}
          <span className="mx-1 font-script text-3xl sm:text-4xl text-[#E5C98E]">&amp;</span>{' '}
          {WEDDING_CONFIG.couple.bride}
        </h1>
      </div>

      {/* 3D Architectural Sage Envelope */}
      <div
        onClick={handleOpen}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') handleOpen();
        }}
        aria-label="Tap the seal to open wedding invitation"
        className="group relative h-[260px] w-full max-w-[460px] cursor-pointer select-none transition-transform duration-700 ease-out sm:h-[320px] sm:max-w-[520px]"
        style={{
          transformStyle: 'preserve-3d',
          transform: cardOut
            ? 'translateY(36px)'
            : isSealed
            ? `rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`
            : 'rotateX(0deg) rotateY(0deg)'
        }}
      >
        {/* Soft Ground Contact Shadow Under Envelope */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-7 left-1/2 h-6 w-[76%] -translate-x-1/2 rounded-full bg-black/20 blur-xl"
        />

        {/* Top-Right Lush Bridal Floral Bouquet (Elevated cleanly in front of envelope border) */}
        <div
          className={`pointer-events-none absolute -top-11 -right-9 sm:-top-14 sm:-right-12 h-32 w-32 sm:h-40 sm:w-40 animate-sway-slow transition-all duration-700 ${
            flapOpen ? 'opacity-95' : 'opacity-100 group-hover:scale-105'
          }`}
          style={{ zIndex: 32, transform: 'translateZ(14px)' }}
        >
          <WeddingFloralBouquet idSuffix="tr" />
        </div>

        {/* Bottom-Left Lush Bridal Floral Bouquet (Elevated cleanly in front of envelope border) */}
        <div
          className={`pointer-events-none absolute -bottom-11 -left-9 sm:-bottom-14 sm:-left-12 h-32 w-32 sm:h-40 sm:w-40 animate-sway-delayed transition-all duration-700 ${
            flapOpen ? 'opacity-95' : 'opacity-100 group-hover:scale-105'
          }`}
          style={{ zIndex: 32, transform: 'translateZ(14px)' }}
        >
          <WeddingFloralBouquet flip idSuffix="bl" />
        </div>

        {/* Top-Left Delicate Accent Floral Sprig */}
        <div
          className="pointer-events-none absolute -top-7 -left-6 sm:-top-8 sm:-left-7 h-20 w-20 sm:h-24 sm:w-24 opacity-90 transition-transform duration-700 group-hover:scale-105"
          style={{ zIndex: 32, transform: 'translateZ(14px) rotate(-90deg)' }}
        >
          <WeddingFloralBouquet compact idSuffix="tl" />
        </div>

        {/* Bottom-Right Delicate Accent Floral Sprig */}
        <div
          className="pointer-events-none absolute -bottom-7 -right-6 sm:-bottom-8 sm:-right-7 h-20 w-20 sm:h-24 sm:w-24 opacity-90 transition-transform duration-700 group-hover:scale-105"
          style={{ zIndex: 32, transform: 'translateZ(14px) rotate(90deg)' }}
        >
          <WeddingFloralBouquet compact idSuffix="br" />
        </div>

        {/* Fine Champagne-Gold Border Inlay on Sealed Envelope Face */}
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-2.5 border border-[#D4B47C]/30 transition-opacity duration-500 ${
            flapOpen ? 'opacity-0' : 'opacity-100'
          }`}
          style={{ zIndex: 22, transform: 'translateZ(7px)' }}
        />

        {/* Envelope Interior Pocket Back */}
        <div
          className="absolute inset-0 ring-1 ring-[#D4B47C]/35 shadow-[0_28px_70px_rgba(0,0,0,0.58),0_0_48px_rgba(232,206,158,0.2)]"
          style={{
            background: '#3C4C38',
            transform: 'translateZ(-4px)',
          }}
        />

        {/* Rising Pure White Wedding Invitation Paper (Always in front of opened top flap) */}
        <div
          className="absolute inset-x-4 sm:inset-x-6 top-2 bottom-4 flex flex-col items-center justify-start pt-7 sm:pt-9 bg-white px-5 text-center shadow-[0_10px_32px_rgba(0,0,0,0.14)] transition-all duration-[1000ms] ease-[cubic-bezier(0.16,1,0.3,1)]"
          style={{
            zIndex: 14,
            transform: cardOut
              ? 'translate3d(0, -138px, 4px)'
              : flapOpen
              ? 'translate3d(0, -16px, 4px)'
              : 'translate3d(0, 8px, 4px)',
            opacity: flapOpen ? 1 : 0,
          }}
        >
          {/* Inner Delicate Gold Hairline Frame */}
          <div className="pointer-events-none absolute inset-2.5 sm:inset-3 border border-[#D4B47C]/50" />

          <p className="font-sans text-[8.5px] sm:text-[10px] font-medium uppercase tracking-[0.28em] sm:tracking-[0.34em] text-[#8F7347]">
            {guestName ? `Warmly Inviting ${guestName}` : "You're Invited To Wedding"}
          </p>

          <h2 className="mt-2.5 sm:mt-3.5 font-serif text-3xl sm:text-[2.4rem] font-light tracking-wide text-[#1F1D1B]">
            {WEDDING_CONFIG.couple.groom}{' '}
            <span className="mx-1 font-script text-3xl sm:text-4xl text-[#B89B72]">&amp;</span>{' '}
            {WEDDING_CONFIG.couple.bride}
          </h2>

          <div className="mx-auto my-2 flex items-center justify-center gap-2">
            <span className="h-px w-7 bg-[#D4B47C]/55" />
            <span className="h-1 w-1 rotate-45 bg-[#B89B72]" />
            <span className="h-px w-7 bg-[#D4B47C]/55" />
          </div>

          <div className="flex items-center justify-center gap-2.5 font-serif text-[11px] sm:text-xs tracking-[0.24em] text-[#5C554E]">
            <span>{WEDDING_CONFIG.date.day}</span>
            <span>&bull;</span>
            <span>{WEDDING_CONFIG.date.monthNumber}</span>
            <span>&bull;</span>
            <span>{WEDDING_CONFIG.date.year}</span>
            <span>&bull;</span>
            <span className="uppercase tracking-[0.18em]">{WEDDING_CONFIG.venue.city}</span>
          </div>
        </div>

        {/* Envelope Front Side & Bottom Pocket Flaps (Seamless V-Pocket in front of card lower edge) */}
        <div
          className="pointer-events-none absolute inset-0 overflow-hidden"
          style={{ zIndex: 20, transform: 'translateZ(6px)' }}
        >
          {/* Left Fold */}
          <div
            className="absolute inset-0"
            style={{
              clipPath: 'polygon(0% 0%, 0% 100%, 50% 50%)',
              background: 'linear-gradient(135deg, #4B5D47 0%, #41523D 100%)',
            }}
          />
          {/* Right Fold */}
          <div
            className="absolute inset-0"
            style={{
              clipPath: 'polygon(100% 0%, 100% 100%, 50% 50%)',
              background: 'linear-gradient(225deg, #475943 0%, #3E4F3A 100%)',
            }}
          />
          {/* Bottom Front V-Pocket */}
          <div
            className="absolute inset-0"
            style={{
              clipPath: 'polygon(0% 100%, 100% 100%, 50% 48%)',
              background: 'linear-gradient(180deg, #4F614B 0%, #42533E 100%)',
              filter: 'drop-shadow(0 -3px 6px rgba(0,0,0,0.14))',
            }}
          />
        </div>

        {/* Top Triangular Envelope Flap (Folds behind the white paper once opened) */}
        <div
          className="pointer-events-none absolute inset-x-0 top-0 h-[56%] origin-top transition-all duration-[700ms] ease-[cubic-bezier(0.22,1,0.36,1)]"
          style={{
            transformStyle: 'preserve-3d',
            transform: flapOpen
              ? 'translateZ(-3px) rotateX(176deg)'
              : 'translateZ(8px) rotateX(0deg)',
            zIndex: flapOpen ? 4 : 24,
          }}
        >
          <div
            className="h-full w-full"
            style={{
              clipPath: 'polygon(0% 0%, 100% 0%, 50% 100%)',
              background: 'linear-gradient(180deg, #53664F 0%, #495A45 100%)',
              filter: 'drop-shadow(0 6px 10px rgba(0,0,0,0.16))',
            }}
          />
        </div>

        {/* Soft Pulsing Gold Halo Behind Wax Seal */}
        {!flapOpen && (
          <span
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-[53%] z-[29] h-20 w-20 -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#E7CE99]/55 animate-ping sm:h-24 sm:w-24"
            style={{ transform: 'translate(-50%, -50%) translateZ(9px)', animationDuration: '2.8s' }}
          />
        )}

        {/* Center Embossed Antique Gold Wax Seal (A&H) */}
        <div
          className={`absolute left-1/2 top-[53%] z-30 flex h-16 w-16 sm:h-[74px] sm:w-[74px] items-center justify-center rounded-full shadow-[0_8px_22px_rgba(0,0,0,0.32)] transition-all duration-500 ${
            flapOpen
              ? 'scale-110 opacity-0 pointer-events-none'
              : 'scale-100 opacity-100 group-hover:scale-105'
          }`}
          style={{
            transform: 'translate(-50%, -50%) translateZ(10px)',
            background:
              'radial-gradient(circle at 35% 30%, #E7CE99 0%, #C6A66B 48%, #957642 100%)',
            border: '1.5px solid rgba(250, 232, 188, 0.65)',
          }}
        >
          <div className="flex h-12 w-12 sm:h-14 sm:w-14 items-center justify-center rounded-full border border-[#F5E4BE]/55">
            <span className="font-serif text-base sm:text-lg font-medium tracking-wider text-[#544021]">
              {WEDDING_CONFIG.couple.monogram}
            </span>
          </div>
        </div>
      </div>

      {/* Tap Hint Below Envelope */}
      <div
        className={`relative z-20 mt-8 sm:mt-10 flex flex-col items-center justify-center gap-2 transition-all duration-500 ${
          flapOpen ? 'translate-y-3 opacity-0' : 'opacity-100'
        }`}
      >
        {guestName && (
          <p className="font-serif text-sm sm:text-base italic tracking-wide text-[#F5ECD9]/95">
            For {guestName}
          </p>
        )}
        <div className="flex items-center justify-center gap-2.5">
          <span className="h-2 w-2 rounded-full bg-[#E5C98E] animate-pulse shadow-[0_0_10px_rgba(229,201,142,0.85)]" />
          <p className="font-sans text-[10px] uppercase tracking-[0.34em] text-[#E8D4AE]">
            Tap The Seal To Open
          </p>
        </div>
      </div>
    </div>
  );
}
