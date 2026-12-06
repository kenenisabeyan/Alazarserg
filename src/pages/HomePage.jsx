import React, { useState, useRef } from 'react';
import {
  Calendar,
  MapPin,
  Sparkles,
  ChevronDown,
  Clock,
  Heart,
  ExternalLink,
  Copy,
  Star,
  Maximize2
} from 'lucide-react';
import { LuminousArchHeroArt } from '../components/art/LuminousArchHeroArt';
import { InteractiveVenueMap } from '../components/art/InteractiveVenueMap';
import {
  RoyalSectionDivider,
  StationeryCornerFiligree,
  CrestFlourish
} from '../components/art/RoyalOrnaments';
import { CoupleContacts } from '../components/common/CoupleContacts';
import { SectionWayfinder } from '../components/common/SectionWayfinder';
import { GoldDustCanvas } from '../components/fx/GoldDustCanvas';
import { PhotoLightbox } from '../components/fx/PhotoLightbox';
import { Reveal } from '../components/fx/Reveal';
import { smoothScrollToTarget } from '../components/fx/SmoothScroll';
import { TiltCard } from '../components/fx/TiltCard';
import { Side3DPortraits } from '../components/fx/Side3DPortraits';
import { useCountdown } from '../hooks/useCountdown';
import { downloadCalendarInvite } from '../utils/calendar';
import { copyToClipboard } from '../utils/clipboard';
import { WEDDING_CONFIG } from '../config/weddingConfig';
import { SCHEDULES } from '../data/scheduleData';

// Asset images & videos (web-optimized JPEGs for instant rendering)
import teriPhoto from '../assets/web/teri.jpg';
import dresscodePhoto from '../assets/dresscode.jpg';
import img01 from '../assets/web/img01.jpg';
import img02 from '../assets/web/img02.jpg';
import img03 from '../assets/web/img03.jpg';
import img04 from '../assets/web/img04.jpg';
import img05 from '../assets/web/img05.jpg';
import img07 from '../assets/web/img07.jpg';
import img08 from '../assets/web/img08.jpg';
import heroSectionVideo from '../assets/web/herosectionvideo.mp4';
import weddingCarsVideo from '../assets/web/weddingcars.mp4';
import secondVideo from '../assets/web/secondvideo.mp4';

const couplePortrait = img01;
const momentPhoto3 = img08;

/**
 * Royal Baroque 3D Sculpted Gold-Leaf & Pearl Cartouche Frame
 * Generous clear center aperture so text never collides with scrollwork,
 * layered 3D metallic gold relief, specular highlights, pearl cabochons, and acanthus leaves.
 */
function VintageOrnateFrame({ children }) {
  return (
    <div className="relative mx-auto mb-7 w-full max-w-[540px] px-10 py-14 text-center sm:px-20 sm:py-[76px]">
      <svg
        className="pointer-events-none absolute inset-0 h-full w-full"
        viewBox="0 0 640 380"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <defs>
          <radialGradient id="cartoucheCenterGlow" cx="50%" cy="50%" r="48%">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.98" />
            <stop offset="68%" stopColor="#FAF5E9" stopOpacity="0.72" />
            <stop offset="100%" stopColor="#FAF5E9" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="baroqueGoldBody" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFF4D6" />
            <stop offset="25%" stopColor="#D7BC82" />
            <stop offset="50%" stopColor="#F6E8C2" />
            <stop offset="78%" stopColor="#A9894D" />
            <stop offset="100%" stopColor="#E6D29E" />
          </linearGradient>
          <linearGradient id="baroqueGoldDeep" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#D8BD85" />
            <stop offset="50%" stopColor="#9E7E43" />
            <stop offset="100%" stopColor="#C9AD72" />
          </linearGradient>
          <linearGradient id="baroqueGoldHighlight" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#FFFDF8" stopOpacity="0.95" />
            <stop offset="100%" stopColor="#E7D6AC" stopOpacity="0.25" />
          </linearGradient>
          <radialGradient id="pearlCabochon" cx="35%" cy="30%" r="65%">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="65%" stopColor="#F5EFE2" />
            <stop offset="100%" stopColor="#D8CCB5" />
          </radialGradient>
          <filter id="baroqueRelief" x="-8%" y="-8%" width="116%" height="116%">
            <feDropShadow dx="1" dy="2.2" stdDeviation="1.8" floodColor="#5A4B2E" floodOpacity="0.34" />
          </filter>

          {/* Single Baroque Quadrant (Top-Left relative to center 320,190) */}
          <g id="baroqueQuad">
            {/* Primary Sweeping Arch Scroll (clear outer boundary >= 134px vertical, >= 224px horizontal) */}
            <path
              d="M -24 -138 C -72 -138, -104 -162, -158 -156 C -210 -150, -236 -118, -220 -96 C -208 -80, -186 -86, -190 -100 C -194 -110, -206 -108, -204 -97"
              strokeWidth="4.4"
              strokeLinecap="round"
            />
            {/* Secondary Outer Shoulder C-Scroll */}
            <path
              d="M -216 -136 C -254 -144, -288 -116, -284 -78 C -280 -44, -248 -28, -234 -48 C -224 -64, -240 -76, -250 -62"
              strokeWidth="4.0"
              strokeLinecap="round"
            />
            {/* Mid-Side Ribbon S-Scroll */}
            <path
              d="M -258 -86 C -288 -94, -304 -68, -288 -50 C -274 -36, -260 -48, -270 -60"
              strokeWidth="3.1"
              strokeLinecap="round"
            />
            <path
              d="M -256 -36 C -276 -20, -286 -8, -280 0"
              strokeWidth="3.6"
              strokeLinecap="round"
            />
            {/* Sculpted Acanthus Leaves */}
            <path
              d="M -112 -152 C -104 -132, -124 -120, -142 -130 C -128 -135, -118 -142, -112 -152 Z"
              fill="currentColor"
              strokeWidth="1"
            />
            <path
              d="M -52 -136 C -64 -152, -88 -152, -98 -134 C -82 -136, -66 -136, -52 -136 Z"
              fill="currentColor"
              strokeWidth="1"
            />
            <path
              d="M -248 -112 C -268 -124, -288 -112, -284 -92 C -272 -102, -260 -108, -248 -112 Z"
              fill="currentColor"
              strokeWidth="0.9"
            />
            {/* Fine Botanical Outer Tendrils */}
            <path
              d="M -182 -154 C -178 -170, -158 -172, -154 -160"
              strokeWidth="2.2"
              strokeLinecap="round"
            />
            <path
              d="M -284 -96 C -302 -104, -310 -88, -298 -78"
              strokeWidth="2.2"
              strokeLinecap="round"
            />
            {/* Micro Gold Beads */}
            <circle cx="-132" cy="-160" r="2.6" fill="currentColor" stroke="none" />
            <circle cx="-250" cy="-140" r="2.4" fill="currentColor" stroke="none" />
            <circle cx="-296" cy="-58" r="2.2" fill="currentColor" stroke="none" />
          </g>

          {/* Royal Fleur-de-Lis & Pearl Crest Finial */}
          <g id="baroqueCrest">
            <path
              d="M 0 -178 C 11 -156, 15 -140, 0 -128 C -15 -140, -11 -156, 0 -178 Z"
              fill="currentColor"
              strokeWidth="1.2"
            />
            <path
              d="M -6 -134 C -24 -152, -44 -144, -36 -128 C -28 -118, -12 -124, -6 -132"
              strokeWidth="3.2"
              strokeLinecap="round"
            />
            <path
              d="M 6 -134 C 24 -152, 44 -144, 36 -128 C 28 -118, 12 -124, 6 -132"
              strokeWidth="3.2"
              strokeLinecap="round"
            />
            <circle cx="0" cy="-134" r="5" fill="url(#pearlCabochon)" strokeWidth="1.2" />
            <circle cx="-20" cy="-148" r="2.2" fill="currentColor" stroke="none" />
            <circle cx="20" cy="-148" r="2.2" fill="currentColor" stroke="none" />
          </g>
        </defs>

        {/* Soft Luminous Parchment Halo Behind Center Date */}
        <ellipse cx="320" cy="190" rx="236" ry="126" fill="url(#cartoucheCenterGlow)" />

        {/* Delicate Fine Inner Gold Hairline Cartouche Oval */}
        <rect
          x="86"
          y="58"
          width="468"
          height="264"
          rx="110"
          stroke="url(#baroqueGoldBody)"
          strokeOpacity="0.34"
          strokeWidth="1.1"
          strokeDasharray="4 4"
        />

        {/* Subtle Ambient Sparkle Dots */}
        <g fill="#C9B382" opacity="0.48">
          <circle cx="48" cy="48" r="1.8" />
          <circle cx="592" cy="54" r="1.7" />
          <circle cx="42" cy="330" r="1.7" />
          <circle cx="596" cy="326" r="1.9" />
          <circle cx="195" cy="24" r="1.4" />
          <circle cx="445" cy="356" r="1.4" />
        </g>

        {/* Main 3D Relief Royal Gold Scrollwork */}
        <g
          transform="translate(320, 190)"
          filter="url(#baroqueRelief)"
          stroke="url(#baroqueGoldBody)"
          color="url(#baroqueGoldDeep)"
        >
          <use href="#baroqueQuad" />
          <use href="#baroqueQuad" transform="scale(-1, 1)" />
          <use href="#baroqueQuad" transform="scale(1, -1)" />
          <use href="#baroqueQuad" transform="scale(-1, -1)" />

          <use href="#baroqueCrest" />
          <use href="#baroqueCrest" transform="scale(1, -1)" />

          {/* Left & Right Side Studded Pearl Medallions */}
          <circle cx="-282" cy="0" r="6.5" fill="url(#baroqueGoldBody)" strokeWidth="1.4" />
          <circle cx="282" cy="0" r="6.5" fill="url(#baroqueGoldBody)" strokeWidth="1.4" />
          <circle cx="-282" cy="0" r="3" fill="url(#pearlCabochon)" stroke="none" />
          <circle cx="282" cy="0" r="3" fill="url(#pearlCabochon)" stroke="none" />
          <circle cx="-266" cy="0" r="2.2" fill="currentColor" stroke="none" />
          <circle cx="266" cy="0" r="2.2" fill="currentColor" stroke="none" />
        </g>

        {/* Fine Specular Ivory Highlight Pass */}
        <g
          transform="translate(320, 189)"
          stroke="url(#baroqueGoldHighlight)"
          color="transparent"
          opacity="0.82"
        >
          <use href="#baroqueQuad" />
          <use href="#baroqueQuad" transform="scale(-1, 1)" />
          <use href="#baroqueQuad" transform="scale(1, -1)" />
          <use href="#baroqueQuad" transform="scale(-1, -1)" />
        </g>
      </svg>
      <div className="relative z-10 px-2">{children}</div>
    </div>
  );
}

/**
 * Reusable photo card for dual-direction horizontal marquee strip
 */
function MarqueePhotoCard({ photo, onSelect }) {
  return (
    <button
      type="button"
      onClick={onSelect}
      aria-label={`View ${photo.title}`}
      className="satin-sheen group relative h-64 w-48 sm:h-80 sm:w-56 md:h-[22rem] md:w-64 flex-shrink-0 cursor-zoom-in overflow-hidden border border-[#D4B47C]/25 bg-[#1D211F] shadow-[0_12px_30px_rgba(0,0,0,0.45)] focus:outline-none"
    >
      <img
        src={photo.src}
        alt={photo.title}
        loading="eager"
        decoding="async"
        className="h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.19,1,0.22,1)] group-hover:scale-[1.06]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-1.5 border border-[#E8D4AE]/12 transition-colors duration-500 group-hover:border-[#E8D4AE]/45"
      />
    </button>
  );
}

/**
 * Reusable portrait card for the inline gallery grid
 */
function GalleryPhotoCard({ photo, onSelect }) {
  return (
    <button
      type="button"
      onClick={onSelect}
      aria-label={`Open ${photo.title} in full view`}
      className="satin-sheen group relative block aspect-[3/4] w-full cursor-zoom-in overflow-hidden border border-[#E5DEC9]/80 bg-[#F0ECE4] shadow-[0_8px_24px_rgba(31,29,27,0.06)] transition-all duration-700 ease-[cubic-bezier(0.19,1,0.22,1)] hover:-translate-y-1.5 hover:border-[#C9AF82]/75 hover:shadow-[0_24px_50px_rgba(58,44,28,0.18)] focus:outline-none"
    >
      <img
        src={photo.src}
        alt={photo.title}
        loading="eager"
        decoding="async"
        className="h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.19,1,0.22,1)] group-hover:scale-[1.055]"
      />
      {/* Museum gallery subtle champagne hairline & zoom medallion reveal on hover */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-2.5 border border-[#F5E6CC]/0 transition-all duration-700 group-hover:border-[#F5E6CC]/65"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-4 right-4 z-20 flex h-8 w-8 translate-y-2 items-center justify-center rounded-full border border-[#E8D4AE]/60 bg-[#181716]/65 text-[#F5E6CC] opacity-0 backdrop-blur-sm transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100"
      >
        <Maximize2 className="h-3.5 w-3.5" />
      </span>
    </button>
  );
}

/**
 * Viewport-aware borderless background/feature video:
 * Renders lightweight image immediately, streams video only after page load
 * when near/inside viewport, and pauses off-screen to keep UI and gallery fast.
 */
function LazyVideo({
  src,
  posterSrc,
  videosReady,
  eager = false,
  shouldPlay = true,
  onStreamReady,
  className = ''
}) {
  const wrapRef = useRef(null);
  const videoRef = useRef(null);
  const readySentRef = useRef(false);
  const [inView, setInView] = useState(eager);
  const [dataReady, setDataReady] = useState(false);

  React.useEffect(() => {
    const node = wrapRef.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { rootMargin: '700px 0px', threshold: 0.01 }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const canMount = eager || videosReady;
  const activePlay = shouldPlay && inView && (eager || videosReady);

  const notifyReady = () => {
    setDataReady(true);
    if (!readySentRef.current) {
      readySentRef.current = true;
      onStreamReady?.();
    }
  };

  React.useEffect(() => {
    const vid = videoRef.current;
    if (!vid) return;
    vid.muted = true;
    vid.defaultMuted = true;
    if (activePlay) {
      if (vid.paused) {
        vid.play().catch(() => {});
      }
    } else if (!vid.paused) {
      vid.pause();
    }
  }, [activePlay]);

  return (
    <div ref={wrapRef} className="relative h-full w-full overflow-hidden">
      {posterSrc && (
        <img
          src={posterSrc}
          alt=""
          aria-hidden="true"
          loading="eager"
          fetchPriority={eager ? 'high' : undefined}
          decoding={eager ? 'sync' : 'async'}
          className={className}
        />
      )}
      {canMount && (
        <video
          ref={videoRef}
          src={src}
          autoPlay={activePlay}
          loop
          muted
          playsInline
          disablePictureInPicture
          disableRemotePlayback
          preload="auto"
          onLoadedData={(e) => {
            notifyReady();
            e.currentTarget.muted = true;
            e.currentTarget.defaultMuted = true;
            if (activePlay && e.currentTarget.paused) {
              e.currentTarget.play().catch(() => {});
            }
          }}
          onCanPlay={(e) => {
            notifyReady();
            e.currentTarget.muted = true;
            e.currentTarget.defaultMuted = true;
            if (activePlay && e.currentTarget.paused) {
              e.currentTarget.play().catch(() => {});
            }
          }}
          className={`${className} transition-opacity duration-200 ${
            dataReady ? 'opacity-100' : 'opacity-0'
          }`}
        />
      )}
    </div>
  );
}

/**
 * Master Home Page
 */
export function HomePage({ introDone = false, heroReveal = false, guestName = '', onShowToast }) {
  const [heroReady, setHeroReady] = useState(false);
  const [videosReady, setVideosReady] = useState(false);
  const heroSectionRef = useRef(null);
  const mouseRafRef = useRef(null);
  const latestPointerRef = useRef({ x: 0, y: 0 });
  const heroBgParallaxRef = useRef(null);
  const heroTitleParallaxRef = useRef(null);
  const dayVideoParallaxRef = useRef(null);

  // 60fps GPU scroll-linked parallax for Hero & The Day depth (zero React re-renders)
  React.useEffect(() => {
    if (typeof window === 'undefined') return;
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;

    let rafPending = false;
    const updateParallax = () => {
      rafPending = false;
      const y = window.scrollY;
      const vh = window.innerHeight || 800;
      const clamped = Math.max(0, Math.min(y, vh * 1.1));

      if (heroBgParallaxRef.current) {
        heroBgParallaxRef.current.style.transform = `translate3d(0, ${clamped * 0.22}px, 0) scale(1.04)`;
      }
      if (heroTitleParallaxRef.current) {
        const opacity = Math.max(0.1, 1 - (clamped / (vh * 0.72)) * 0.9);
        heroTitleParallaxRef.current.style.transform = `translate3d(0, ${clamped * 0.14}px, 0)`;
        heroTitleParallaxRef.current.style.opacity = String(opacity);
      }
      if (dayVideoParallaxRef.current) {
        const rect = dayVideoParallaxRef.current.getBoundingClientRect();
        const progress = (vh * 0.5 - (rect.top + rect.height * 0.5)) / vh;
        const shift = Math.max(-18, Math.min(18, progress * 22));
        dayVideoParallaxRef.current.style.transform = `translate3d(0, ${shift.toFixed(1)}px, 0)`;
      }
    };

    const onScroll = () => {
      if (!rafPending) {
        rafPending = true;
        requestAnimationFrame(updateParallax);
      }
    };

    updateParallax();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  React.useEffect(() => {
    const fallback = setTimeout(() => setHeroReady(true), 800);
    return () => {
      clearTimeout(fallback);
      if (mouseRafRef.current) cancelAnimationFrame(mouseRafRef.current);
    };
  }, []);

  React.useEffect(() => {
    if (heroReady || introDone) {
      setVideosReady(true);
    }
  }, [heroReady, introDone]);

  // Schedule & Map inline expansion — NO popup, NO navigation
  const [showVenueMap, setShowVenueMap] = useState(false);
  const [showProgram, setShowProgram] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(null);
  const detailsContainerRef = useRef(null);

  const scrollToDetails = () => {
    setTimeout(() => {
      if (detailsContainerRef.current) {
        smoothScrollToTarget(detailsContainerRef.current, -90);
      }
    }, 90);
  };

  const handleToggleVenueMap = () => {
    setShowVenueMap((prev) => {
      const next = !prev;
      if (next) scrollToDetails();
      return next;
    });
  };

  const handleToggleProgram = () => {
    setShowProgram((prev) => {
      const next = !prev;
      if (next) scrollToDetails();
      return next;
    });
  };

  const timeLeft = useCountdown(WEDDING_CONFIG.date.iso);

  const allGalleryPhotos = [
    { id: 1, src: teriPhoto, title: 'Alazar & Hirut Portrait 1' },
    { id: 2, src: img01,     title: 'Alazar & Hirut Portrait 2' },
    { id: 3, src: img02,     title: 'Alazar & Hirut Portrait 3' },
    { id: 4, src: img03,     title: 'Alazar & Hirut Portrait 4' },
    { id: 5, src: img04,     title: 'Alazar & Hirut Portrait 5' },
    { id: 6, src: img05,     title: 'Alazar & Hirut Portrait 6' },
    { id: 7, src: img07,     title: 'Alazar & Hirut Portrait 7' },
    { id: 8, src: img08,     title: 'Alazar & Hirut Portrait 8' },
  ];

  const handleHeroMouseMove = (e) => {
    latestPointerRef.current.x = (e.clientX / window.innerWidth - 0.5) * 2;
    latestPointerRef.current.y = (e.clientY / window.innerHeight - 0.5) * 2;
    if (mouseRafRef.current || !heroSectionRef.current) return;
    mouseRafRef.current = requestAnimationFrame(() => {
      mouseRafRef.current = null;
      if (heroSectionRef.current) {
        heroSectionRef.current.style.setProperty('--mx', String(latestPointerRef.current.x));
        heroSectionRef.current.style.setProperty('--my', String(latestPointerRef.current.y));
      }
    });
  };

  const handleCopyVenueAddress = async () => {
    const copied = await copyToClipboard(WEDDING_CONFIG.venue.fullAddress);
    if (copied) {
      onShowToast?.('Hawassa venue address copied to clipboard!');
    } else {
      onShowToast?.(WEDDING_CONFIG.venue.fullAddress);
    }
  };

  return (
    <main className="animate-fade-in overflow-x-clip bg-[#FAF8F5]">

      {/* ================================================================
          1. HERO SECTION
         ================================================================ */}
      <section
        id="invitation"
        ref={heroSectionRef}
        onMouseMove={handleHeroMouseMove}
        className="relative flex min-h-screen flex-col items-center justify-start overflow-hidden bg-[#1F1D1B] px-4 pt-3.5 sm:pt-7 md:pt-8 pb-28 text-center text-white"
      >
        <div
          ref={heroBgParallaxRef}
          className={`pointer-events-none absolute inset-0 will-change-transform transition-opacity duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
            heroReveal ? 'opacity-100' : 'opacity-90'
          }`}
        >
          <LazyVideo
            src={heroSectionVideo}
            posterSrc={teriPhoto}
            videosReady={videosReady}
            eager
            shouldPlay
            onStreamReady={() => setHeroReady(true)}
            className="pointer-events-none absolute inset-0 h-full w-full object-cover"
          />
        </div>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#1F1D1B]/45 via-[#1F1D1B]/52 to-[#1F1D1B]/72"
        />
        <LuminousArchHeroArt />
        <GoldDustCanvas intensity={0.9} />
        <div
          className={`pointer-events-none absolute inset-0 z-10 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
            heroReveal ? 'scale-100' : 'scale-[0.98]'
          }`}
        >
          <Side3DPortraits />
        </div>

        <div
          ref={heroTitleParallaxRef}
          className="relative z-20 mx-auto w-full max-w-5xl px-12 sm:px-4 will-change-transform"
        >
          <div
            className={`inline-flex items-center justify-center gap-2 sm:gap-3.5 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
              heroReveal ? 'translate-y-0' : '-translate-y-1'
            }`}
          >
            <span className="h-px w-5 sm:w-12 bg-gradient-to-r from-transparent to-[#E8D4AE]/70" />
            <span className="h-1 w-1 rotate-45 bg-[#E8D4AE]/85 hidden sm:inline-block" />
            <p className="font-sans text-[8px] sm:text-[11px] font-medium uppercase tracking-[0.22em] sm:tracking-[0.42em] text-[#E8D4AE] drop-shadow-sm">
              Wedding Invitation
            </p>
            <span className="h-1 w-1 rotate-45 bg-[#E8D4AE]/85 hidden sm:inline-block" />
            <span className="h-px w-5 sm:w-12 bg-gradient-to-l from-transparent to-[#E8D4AE]/70" />
          </div>

          <h1 className="mt-1 sm:mt-2.5 whitespace-nowrap font-serif text-[1.15rem] font-light tracking-[0.04em] sm:tracking-[0.06em] sm:text-5xl md:text-6xl lg:text-7xl drop-shadow-[0_4px_24px_rgba(0,0,0,0.45)]">
            <span
              className={`inline-block transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                heroReveal ? 'translate-y-0' : 'translate-y-2'
              }`}
            >
              {WEDDING_CONFIG.couple.groom.toUpperCase()}
            </span>
            <span
              className={`mx-1 sm:mx-3 inline-block font-script text-[1.2rem] text-[#E5C98E] sm:text-5xl md:text-6xl drop-shadow-[0_2px_12px_rgba(229,201,142,0.45)] transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                heroReveal ? 'scale-100' : 'scale-95'
              }`}
            >
              &amp;
            </span>
            <span
              className={`inline-block transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                heroReveal ? 'translate-y-0' : 'translate-y-2'
              }`}
            >
              {WEDDING_CONFIG.couple.bride.toUpperCase()}
            </span>
          </h1>
        </div>

        <div
          className={`absolute inset-x-0 bottom-[66px] sm:inset-x-4 sm:bottom-8 z-20 flex flex-col items-center gap-2 sm:gap-3 px-[74px] sm:px-0 text-center transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
            heroReveal ? 'translate-y-0' : 'translate-y-2'
          }`}
        >
          <p className="font-sans text-[7.5px] sm:text-xs uppercase tracking-[0.1em] sm:tracking-[0.26em] text-[#F2EAE0]/95 drop-shadow-[0_2px_8px_rgba(0,0,0,0.65)] leading-relaxed">
            <span className="block sm:inline">{WEDDING_CONFIG.date.display}</span>
            <span className="hidden sm:inline"> &bull; </span>
            <span className="block sm:inline text-[#F2EAE0]/90">{WEDDING_CONFIG.date.ethiopianDisplay}</span>
            <span className="hidden sm:inline"> &bull; </span>
            <span className="block sm:inline text-[#E8D4AE] sm:text-[#F2EAE0]/95">{WEDDING_CONFIG.venue.city}</span>
          </p>

          <a
            href="#blessing"
            aria-label="Scroll to invitation details"
            className="group flex h-7 w-4 sm:h-9 sm:w-6 items-start justify-center rounded-full border border-[#E8D4AE]/60 bg-[#181614]/35 p-1 text-[#E8D4AE] backdrop-blur-sm transition hover:border-white hover:bg-[#181614]/60 hover:text-white"
          >
            <ChevronDown className="h-2.5 w-2.5 sm:h-3.5 sm:w-3.5 animate-bounce" />
          </a>
        </div>
      </section>

      {/* ================================================================
          2. BLESSING LETTER — DEAR FRIENDS & FAMILY + TERI INVITATION PHOTO
         ================================================================ */}
      <section
        id="blessing"
        className="relative overflow-hidden border-t border-[#D4B47C]/30 bg-gradient-to-b from-[#F5ECDF] via-[#F9F3E9] to-[#EFE4D3] px-5 py-16 sm:px-8 sm:py-20 lg:px-12"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse at 22% 30%, rgba(212, 180, 124, 0.16) 0%, transparent 55%), radial-gradient(ellipse at 82% 72%, rgba(196, 154, 134, 0.12) 0%, transparent 52%)'
          }}
        />
        <GoldDustCanvas intensity={0.25} />

        <div className="relative z-10 mx-auto grid max-w-[90rem] grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Signature & Date Frame Above Alazar & Hirut Invitation Portrait (teri.jpg) */}
          <div className="lg:col-span-5 text-center">
            <Reveal variant="letterpress" delay={0}>
              <div className="mb-4">
                <p className="font-script text-4xl sm:text-5xl text-[#9A7A49] drop-shadow-sm">
                  With all our love, {WEDDING_CONFIG.couple.groom} &amp; {WEDDING_CONFIG.couple.bride}
                </p>
                <p className="mt-1.5 font-sans text-[11px] uppercase tracking-[0.26em] text-[#8E7D6B]">
                  {WEDDING_CONFIG.couple.fullNames}
                </p>
                <p className="mt-1 font-serif text-xs sm:text-sm text-[#7A6F64]">
                  ከሙሉ ፍቅራችን ጋር፣ አላዛር እና ሂሩት
                </p>
              </div>
            </Reveal>

            <Reveal variant="card-rise" delay={90} duration={1050}>
              <VintageOrnateFrame>
                <p className="font-sans text-[10px] font-medium uppercase tracking-[0.44em] text-[#8E7A58]">
                  {WEDDING_CONFIG.date.weekday}
                </p>
                <p className="mt-2.5 flex items-baseline justify-center gap-1.5 sm:gap-2.5 leading-none">
                  <span className="font-serif text-xl sm:text-3xl font-light text-[#1F1D1B]">
                    {WEDDING_CONFIG.date.day}
                  </span>
                  <span className="font-script text-3xl sm:text-[2.85rem] text-[#6A7158]">
                    {WEDDING_CONFIG.date.month}
                  </span>
                  <span className="font-serif text-xl sm:text-3xl font-light text-[#1F1D1B]">
                    {WEDDING_CONFIG.date.year}
                  </span>
                </p>
                <p className="mt-2.5 font-serif text-xs sm:text-sm font-normal text-[#6A7158]">
                  {WEDDING_CONFIG.date.ethiopianDisplay}
                </p>
                <p className="mt-1 font-serif text-xs sm:text-sm italic text-[#6B6259]">
                  at 8:00 &middot; Ethiopian time (2:00 PM)
                </p>
              </VintageOrnateFrame>
            </Reveal>

            <Reveal variant="photo-bloom" delay={180} duration={1150}>
              <TiltCard>
                <div className="satin-sheen group relative mx-auto max-w-lg rounded-[30px] border border-[#D4B47C]/45 bg-gradient-to-br from-[#FBF7EF] via-[#EFE3CE] to-[#DECBA9] p-2.5 shadow-[0_30px_70px_rgba(58,44,28,0.2)]">
                  <div className="relative overflow-hidden rounded-[22px] border border-[#B89B72]/50 bg-white">
                    <img
                      src={teriPhoto}
                      alt={`${WEDDING_CONFIG.couple.fullNames} — ${WEDDING_CONFIG.date.ethiopianDisplay}`}
                      loading="eager"
                      fetchPriority="high"
                      decoding="async"
                      className="block h-auto w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.19,1,0.22,1)] group-hover:scale-[1.03]"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-2 rounded-[16px] border border-[#F5E6CC]/45"
                    />
                  </div>
                </div>
              </TiltCard>
            </Reveal>
          </div>

          {/* Right Column: Open Letterpress Invitation */}
          <div className="lg:col-span-7">
            <div className="relative px-4 py-4 text-center font-serif sm:px-8 sm:py-6">
              <div className="relative z-10">
                <Reveal variant="divider-expand" delay={40}>
                  <CrestFlourish className="mx-auto mb-1.5 h-6 w-28" />
                </Reveal>
                <Reveal variant="letterpress" delay={85}>
                  <p className="font-serif text-[10px] sm:text-xs font-light uppercase tracking-[0.24em] text-[#9A7A49]">
                    &bull; You&apos;re Invited &bull; በአክብሮት ተጋብዘዋል &bull;
                  </p>
                </Reveal>

                <Reveal variant="letterpress" delay={135}>
                  <p className="mt-2.5 font-serif text-base sm:text-lg font-light italic leading-snug text-[#4E4740]">
                    &ldquo;With Joyful Hearts &amp; Blessings of Our Families&rdquo;
                  </p>
                  <p className="mt-0.5 font-serif text-xs sm:text-sm font-light text-[#6B6259]">
                    “በደስታ በተሞላ ልብና በቤተሰቦቻችን ምርቃት”
                  </p>
                </Reveal>

                <Reveal variant="letterpress" delay={185}>
                  {guestName && (
                    <p className="mt-2 inline-block border-b border-[#B89B72]/40 px-3 pb-1 font-serif text-sm sm:text-base italic text-[#9A7A49]">
                      With Warmest Welcome for {guestName}
                    </p>
                  )}
                  <h2 className="mt-2.5 font-serif text-2xl sm:text-3xl font-light text-[#1F1D1B]">
                    Dear Friends &amp; Family
                  </h2>
                  <p className="mt-0.5 font-serif text-xs sm:text-sm font-light text-[#6E7B68]">
                    የተወደዳችሁ ቤተሰቦቻችንና ወዳጆቻችን
                  </p>
                </Reveal>

                <Reveal variant="divider-expand" delay={230}>
                  <RoyalSectionDivider className="my-2" />
                </Reveal>

                <Reveal variant="card-rise" delay={110} duration={1050}>
                  <div className="relative mx-auto mb-4 w-full overflow-hidden border border-[#DFD5C0] bg-gradient-to-b from-white via-[#FCFBF8] to-[#F9F4EA] px-5 py-5 text-center font-serif shadow-[0_18px_46px_rgba(58,44,28,0.06)] transition-shadow duration-500 hover:shadow-[0_24px_56px_rgba(58,44,28,0.1)] sm:px-10 sm:py-7">
                    <StationeryCornerFiligree sizeClass="h-9 w-9 sm:h-11 sm:w-11" />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-3 border border-[#B89B72]/18 sm:inset-4"
                    />

                    <div className="relative z-10 space-y-2">
                      <Reveal variant="letterpress" delay={80}>
                        <p className="font-sans text-[8px] sm:text-[9px] font-semibold uppercase tracking-[0.32em] text-[#9A7A49]">
                          Holy Matrimony &bull; ቅዱስ ጋብቻ
                        </p>
                      </Reveal>

                      <Reveal variant="letterpress" delay={130}>
                        <div>
                          <p className="font-serif text-xs sm:text-[13px] font-light leading-snug text-[#1F1D1B]">
                            {WEDDING_CONFIG.scriptureCard.amharic}
                            <span className="mt-0.5 block font-serif text-[11px] sm:text-xs font-normal tracking-[0.14em] text-[#9A7A49]">
                              {WEDDING_CONFIG.scriptureCard.referenceAm}
                            </span>
                          </p>
                          <p className="mt-0.5 font-serif text-sm sm:text-[15px] font-light italic leading-snug text-[#5C544B]">
                            {WEDDING_CONFIG.scriptureCard.english}
                          </p>
                        </div>
                      </Reveal>

                      <Reveal variant="divider-expand" delay={180}>
                        <div className="mx-auto flex items-center justify-center gap-2.5 py-0">
                          <span className="h-px w-10 bg-[#B89B72]/35" />
                          <Heart className="h-2.5 w-2.5 text-[#B89B72]" />
                          <span className="h-px w-10 bg-[#B89B72]/35" />
                        </div>
                      </Reveal>

                      <Reveal variant="letterpress" delay={230}>
                        <div>
                          <p className="font-serif text-xs sm:text-[13px] font-light leading-snug text-[#1F1D1B]">
                            ስለዚህ ከእንግዲህ ሁለት አይደሉም፣ ነገር ግን አንድ ሥጋ ናቸው፡፡
                            <br />
                            ስለዚህ እግዚአብሔር ያጣመረውን ሰው አይለየው፡፡
                            <span className="mt-0.5 block font-serif text-[11px] sm:text-xs font-normal tracking-[0.14em] text-[#9A7A49]">
                              ማቴዎስ 19:6
                            </span>
                          </p>
                          <p className="mt-0.5 font-serif text-sm sm:text-[15px] font-light italic leading-snug text-[#5C544B]">
                            (&ldquo;So they are no longer two, but one flesh. Therefore what God has joined together, let no one separate.&rdquo; Matthew 19:6)
                          </p>
                        </div>
                      </Reveal>
                    </div>
                  </div>
                </Reveal>

                <Reveal variant="card-rise" delay={150} duration={1050}>
                  <div className="w-full space-y-2.5 font-serif font-light text-[#463F39]">
                    {/* Official Bilingual Amharic & English Card Wording */}
                    <div className="relative overflow-hidden border border-[#DFD5C0] bg-gradient-to-b from-white via-[#FCFBF8] to-[#F9F4EA] px-5 py-5 text-center shadow-[0_18px_46px_rgba(58,44,28,0.06)] transition-shadow duration-500 hover:shadow-[0_24px_56px_rgba(58,44,28,0.1)] sm:px-10 sm:py-7">
                      <StationeryCornerFiligree sizeClass="h-9 w-9 sm:h-11 sm:w-11" />
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-3 border border-[#B89B72]/18 sm:inset-4"
                      />

                      <div className="relative z-10">
                        <Reveal variant="letterpress" delay={90}>
                          <div className="mb-2.5 flex flex-wrap items-center justify-center gap-3 sm:flex-nowrap sm:justify-between sm:gap-5">
                            {/* Left Small Dress Code Frame */}
                            <div className="order-1 satin-sheen group relative h-16 w-16 shrink-0 overflow-hidden border border-[#D4B47C]/55 bg-white p-0.5 shadow-[0_8px_20px_rgba(90,75,46,0.12)] sm:h-24 sm:w-24 md:h-28 md:w-28 sm:p-1">
                              <img
                                src={dresscodePhoto}
                                alt="Dress Code — White Attire"
                                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                              />
                            </div>

                            <div className="order-3 w-full min-w-0 text-center sm:order-2 sm:w-auto sm:flex-1">
                              <p className="font-serif text-xs sm:text-[13px] font-light leading-[1.6] text-[#2D2823]">
                                የማክበር ሰላምታችንን እያቀረብን
                              </p>

                              <div className="my-1.5 space-y-0.5">
                                <p className="font-serif text-sm sm:text-[15px] font-normal text-[#1F1D1B]">
                                  የአቶ አልዓዛር አስደሳች
                                </p>
                                <p className="font-serif text-[11px] sm:text-xs text-[#9A7A49]">
                                  እና
                                </p>
                                <p className="font-serif text-sm sm:text-[15px] font-normal text-[#1F1D1B]">
                                  ወ/ሪት ሂሩት በጢሶ
                                </p>
                              </div>
                            </div>

                            {/* Right Small Dress Code Frame */}
                            <div className="order-2 sm:order-3 satin-sheen group relative h-16 w-16 shrink-0 overflow-hidden border border-[#D4B47C]/55 bg-white p-0.5 shadow-[0_8px_20px_rgba(90,75,46,0.12)] sm:h-24 sm:w-24 md:h-28 md:w-28 sm:p-1">
                              <img
                                src={dresscodePhoto}
                                alt="Dress Code — White Attire"
                                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                              />
                            </div>
                          </div>

                          <p className="font-serif text-xs sm:text-[13px] font-light leading-[1.65] text-[#2D2823]">
                            የሰርግ ቀን ጌታ ቢፈቅድ እና ብንኖር{' '}
                            <strong className="font-normal text-[#6E7B68]">ታህሳስ 11 2019 ዓ.ም</strong>{' '}
                            ሲሆን የቃልኪዳን እና የምስጋና ፕሮግራማችን ላይ ተገኝተው እግዚአብሔርን ከእኛ ጋር
                            እንዲያከብሩልን በአክብሮት ጠርተንዎታል።
                          </p>

                          <div className="mx-auto mt-2 inline-flex flex-col items-center border-t border-[#B89B72]/30 pt-1.5 px-5">
                            <span className="font-serif text-[10px] sm:text-[11px] text-[#9A7A49]">
                              ጠሪዎች
                            </span>
                            <span className="font-serif text-xs sm:text-[13px] font-normal text-[#1F1D1B]">
                              አላዛር እና ሂሩት
                            </span>
                          </div>
                        </Reveal>

                        <Reveal variant="divider-expand" delay={170}>
                          <RoyalSectionDivider className="my-2.5" />
                        </Reveal>

                        {/* English Translation */}
                        <Reveal variant="letterpress" delay={230}>
                          <div className="mb-2.5 flex flex-wrap items-center justify-center gap-3 sm:flex-nowrap sm:justify-between sm:gap-5">
                            {/* Left Small Couple Frame (img03) */}
                            <div className="order-1 satin-sheen group relative h-16 w-16 shrink-0 overflow-hidden border border-[#D4B47C]/55 bg-white p-0.5 shadow-[0_8px_20px_rgba(90,75,46,0.12)] sm:h-24 sm:w-24 md:h-28 md:w-28 sm:p-1">
                              <img
                                src={img03}
                                alt="Alazar & Hirut"
                                className="h-full w-full object-cover object-[50%_28%] transition-transform duration-700 group-hover:scale-105"
                              />
                            </div>

                            <div className="order-3 w-full min-w-0 text-center sm:order-2 sm:w-auto sm:flex-1">
                              <p className="font-serif text-xs sm:text-sm font-light italic leading-[1.55] text-[#4E4740]">
                                With respectful and joyful greetings,
                              </p>

                              <div className="my-1.5 space-y-0.5">
                                <p className="font-serif text-base sm:text-lg font-normal text-[#1F1D1B]">
                                  Mr. Alazar Asdesach
                                </p>
                                <p className="font-script text-lg sm:text-xl text-[#9A7A49] leading-none">
                                  &amp;
                                </p>
                                <p className="font-serif text-base sm:text-lg font-normal text-[#1F1D1B]">
                                  Ms. Hirut Betiso
                                </p>
                              </div>
                            </div>

                            {/* Right Small Couple Frame (img03) */}
                            <div className="order-2 sm:order-3 satin-sheen group relative h-16 w-16 shrink-0 overflow-hidden border border-[#D4B47C]/55 bg-white p-0.5 shadow-[0_8px_20px_rgba(90,75,46,0.12)] sm:h-24 sm:w-24 md:h-28 md:w-28 sm:p-1">
                              <img
                                src={img03}
                                alt="Alazar & Hirut"
                                className="h-full w-full object-cover object-[50%_28%] transition-transform duration-700 group-hover:scale-105"
                              />
                            </div>
                          </div>

                          <p className="font-serif text-xs sm:text-sm font-light leading-[1.6] text-[#3B3530]">
                            By the grace and will of God, as we celebrate our wedding day on{' '}
                            <strong className="font-normal text-[#6E7B68]">December 20, 2026</strong>,
                            we respectfully invite you to join us in honoring God at our Covenant &amp;
                            Thanksgiving Celebration.
                          </p>

                          <div className="mx-auto mt-2 inline-flex flex-col items-center border-t border-[#B89B72]/30 pt-1.5 px-5">
                            <span className="font-sans text-[9px] uppercase tracking-[0.24em] text-[#9A7A49]">
                              Hosts
                            </span>
                            <span className="mt-0.5 font-serif text-sm sm:text-base font-normal text-[#1F1D1B]">
                              Alazar &amp; Hirut
                            </span>
                          </div>
                        </Reveal>
                      </div>
                    </div>
                  </div>
                </Reveal>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================
          3. CINEMATIC COUNTDOWN BANNER + WEDDING CARS VIDEO
         ================================================================ */}
      <section
        id="countdown"
        className="relative overflow-hidden border-y border-[#D4B47C]/35 text-center text-white"
        style={{
          backgroundImage: `linear-gradient(to bottom, rgba(31,29,27,0.78), rgba(22,20,18,0.88)), url(${couplePortrait})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center 40%'
        }}
      >
        <GoldDustCanvas intensity={0.6} />

        <div className="relative z-10 grid w-full grid-cols-1 lg:grid-cols-2 lg:min-h-[580px] xl:min-h-[640px]">
          {/* Left Column: Live Countdown */}
          <div className="flex flex-col justify-center px-5 py-20 sm:px-10 sm:py-24 lg:px-12 lg:py-28 xl:px-16">
            <div className="mx-auto w-full max-w-2xl text-center">
              <Reveal variant="divider-expand" delay={0}>
                <CrestFlourish variant="dark" className="mx-auto mb-3 h-8 w-36" />
              </Reveal>
              <Reveal variant="letterpress" delay={70}>
                <p className="font-sans text-xs sm:text-sm uppercase tracking-[0.38em] text-[#D4B47C]">
                  Happily Ever After &bull; በደስታ ለዘላለም
                </p>
                <h2 className="mt-4 font-serif text-4xl sm:text-5xl xl:text-6xl font-light tracking-wide text-white leading-tight">
                  The Celebration Begins In
                </h2>
                <p className="mt-2 font-serif text-sm sm:text-base text-[#E8D4AE]">
                  የደስታው ቀን እስኪደርስ
                </p>
              </Reveal>
              <Reveal variant="divider-expand" delay={140}>
                <RoyalSectionDivider variant="dark" className="mt-4" />
              </Reveal>

              <div className="mx-auto mt-8 grid max-w-2xl grid-cols-4 gap-1.5 sm:gap-5">
                {[
                  { label: 'Days',    amLabel: 'ቀናት',   val: String(timeLeft.days).padStart(2, '0') },
                  { label: 'Hours',   amLabel: 'ሰዓታት',  val: String(timeLeft.hours).padStart(2, '0') },
                  { label: 'Minutes', amLabel: 'ደቂቃዎች', val: String(timeLeft.minutes).padStart(2, '0') },
                  { label: 'Seconds', amLabel: 'ሰከንዶች', val: String(timeLeft.seconds).padStart(2, '0') }
                ].map((unit, idx) => (
                  <Reveal key={unit.label} variant="card-rise" delay={90 + idx * 85}>
                    <div className="group relative flex flex-col items-center border border-[#D4B47C]/40 bg-gradient-to-b from-black/50 via-black/40 to-[#1A1612]/60 py-4 px-1 shadow-[0_14px_34px_rgba(0,0,0,0.35)] backdrop-blur-md transition-all duration-500 hover:-translate-y-1 hover:border-[#E8D4AE]/75 sm:py-8 sm:px-3">
                      {/* Fine Gold Inner Hairline & Corner Diamonds */}
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-1 sm:inset-1.5 border border-[#D4B47C]/20"
                      />
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute top-1 left-1/2 h-1.5 w-1.5 -translate-x-1/2 rotate-45 bg-[#D4B47C]/75"
                      />
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute bottom-1 left-1/2 h-1.5 w-1.5 -translate-x-1/2 rotate-45 bg-[#D4B47C]/75"
                      />

                      <span
                        key={unit.val}
                        className="digit-glide font-serif text-2xl sm:text-5xl xl:text-[3.5rem] font-light leading-none tracking-wider text-[#F7E8CC] drop-shadow-[0_2px_12px_rgba(212,180,124,0.28)] tabular-nums"
                      >
                        {unit.val}
                      </span>
                      <span className="mt-2 sm:mt-3 font-sans text-[8.5px] sm:text-xs uppercase tracking-[0.1em] sm:tracking-[0.24em] text-[#C8BEB2]">
                        {unit.label}
                      </span>
                      <span className="mt-1 font-serif text-[10px] sm:text-[13px] text-[#D4B47C]/95">
                        {unit.amLabel}
                      </span>
                      {idx < 3 && (
                        <span className="pointer-events-none absolute -right-2.5 top-1/2 hidden -translate-y-1/2 font-serif text-sm text-[#D4B47C]/65 sm:inline sm:-right-3.5">
                          &#10022;
                        </span>
                      )}
                    </div>
                  </Reveal>
                ))}
              </div>

              <Reveal variant="letterpress" delay={360}>
                <p className="mt-9 font-serif text-base sm:text-lg italic text-[#E2D8CC]">
                  and counting, every second a little more in love
                </p>
                <p className="mt-1.5 font-serif text-xs sm:text-sm text-[#D4B47C]/90">
                  እያንዳንዱ ሰከንድ ወደ ዘለዓለማዊ አንድነታችን ያቀርበናል
                </p>
              </Reveal>
            </div>
          </div>

          {/* Right Column: Full-Bleed Edge-to-Edge Borderless Wedding Cars Video */}
          <Reveal
            variant="photo-bloom"
            delay={140}
            duration={1150}
            className="relative aspect-[16/10] w-full overflow-hidden lg:aspect-auto lg:min-h-full lg:border-l lg:border-[#D4B47C]/30"
          >
            <LazyVideo
              src={weddingCarsVideo}
              posterSrc={couplePortrait}
              videosReady={videosReady}
              className="absolute inset-0 h-full w-full object-cover"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none hidden lg:block absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-[#191715]/60 to-transparent"
            />
          </Reveal>
        </div>
      </section>

      {/* ================================================================
          5. THE DAY — DATE, VENUE, DRESS CODE
         ================================================================ */}
      <section
        id="the-day"
        className="relative overflow-hidden border-t border-[#D4B47C]/30 bg-gradient-to-b from-[#F4ECE0] via-[#F8F2E7] to-[#EDE4D4] px-5 py-24 sm:px-8 sm:py-28 lg:px-12"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse at 78% 22%, rgba(110, 123, 104, 0.08) 0%, transparent 52%), radial-gradient(ellipse at 18% 76%, rgba(212, 180, 124, 0.14) 0%, transparent 54%)'
          }}
        />
        <div className="mx-auto max-w-[90rem]">
          <div className="text-center">
            <Reveal variant="letterpress" delay={30}>
              <p className="font-sans text-[11px] uppercase tracking-[0.38em] text-[#9A7A49]">
                The Celebration &bull; የሰርጉ ዕለት
              </p>
              <h2 className="mt-2 font-serif text-4xl sm:text-5xl font-light text-[#1F1D1B]">
                The Day
              </h2>
              <p className="mt-1 font-serif text-xs sm:text-sm text-[#7A6F64]">የደስታው ቀን</p>
            </Reveal>
            <Reveal variant="divider-expand" delay={120}>
              <RoyalSectionDivider className="mt-4" />
            </Reveal>
          </div>

          <div className="mt-16 grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left Column: Clean Borderless Feature Video (secondvideo.mp4) */}
            <Reveal variant="photo-bloom" delay={100} duration={1150} className="lg:col-span-5">
              <div
                ref={dayVideoParallaxRef}
                className="satin-sheen group relative mx-auto aspect-[3/4] w-full max-w-xl overflow-hidden bg-[#F0ECE4] shadow-[0_28px_68px_rgba(31,29,27,0.14)] ring-1 ring-[#B89B72]/30 will-change-transform"
              >
                <LazyVideo
                  src={secondVideo}
                  posterSrc={couplePortrait}
                  videosReady={videosReady}
                  className="absolute inset-0 h-full w-full object-cover"
                />
              </div>
            </Reveal>

            {/* Detail cards — Sharp Editorial White Cards with Luxury Gold Inlay */}
            <div className="space-y-4 lg:col-span-7">
              {/* WHEN */}
              <Reveal variant="card-rise" delay={90}>
                <div className="group relative border border-[#DFD5C0] bg-white px-6 py-6 shadow-[0_10px_30px_rgba(58,44,28,0.04)] transition-all duration-500 hover:-translate-y-0.5 hover:border-[#B89B72]/70 hover:shadow-[0_18px_40px_rgba(58,44,28,0.09)] sm:px-8 sm:py-7">
                  <span aria-hidden="true" className="pointer-events-none absolute inset-1.5 border border-[#B89B72]/15 transition-colors duration-500 group-hover:border-[#B89B72]/35" />
                  <div className="relative flex items-start gap-5">
                    <span className="mt-0.5 flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#C9AF82]/60 bg-gradient-to-br from-[#FCF9F2] to-[#EFE5D1] text-[#8E744A] shadow-inner transition-transform duration-500 group-hover:scale-110">
                      <Calendar className="h-4 w-4" strokeWidth={1.35} />
                    </span>
                    <div>
                      <p className="font-sans text-[10px] font-medium uppercase tracking-[0.28em] text-[#8E7D65]">
                        When &bull; ቀንና ሰዓት
                      </p>
                      <h3 className="mt-1.5 font-serif text-2xl sm:text-[1.7rem] font-light text-[#1F1D1B]">
                        {WEDDING_CONFIG.date.weekday}, {WEDDING_CONFIG.date.shortDisplay}
                      </h3>
                      <p className="mt-1 font-serif text-sm sm:text-base text-[#2F2B26]">
                        {WEDDING_CONFIG.date.ethiopianDisplay}
                      </p>
                      <p className="mt-1 font-sans text-xs text-[#7A7167]">
                        9:00 – 11:30 (Ethiopian time) &middot; 3:00 PM – 5:30 PM
                      </p>
                    </div>
                  </div>
                </div>
              </Reveal>

              {/* WHERE */}
              <Reveal variant="card-rise" delay={180}>
                <div className="group relative border border-[#DFD5C0] bg-white px-6 py-6 shadow-[0_10px_30px_rgba(58,44,28,0.04)] transition-all duration-500 hover:-translate-y-0.5 hover:border-[#B89B72]/70 hover:shadow-[0_18px_40px_rgba(58,44,28,0.09)] sm:px-8 sm:py-7">
                  <span aria-hidden="true" className="pointer-events-none absolute inset-1.5 border border-[#B89B72]/15 transition-colors duration-500 group-hover:border-[#B89B72]/35" />
                  <div className="relative flex items-start justify-between gap-4">
                    <div className="flex items-start gap-5">
                      <span className="mt-0.5 flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#C9AF82]/60 bg-gradient-to-br from-[#FCF9F2] to-[#EFE5D1] text-[#8E744A] shadow-inner transition-transform duration-500 group-hover:scale-110">
                        <MapPin className="h-4 w-4" strokeWidth={1.35} />
                      </span>
                      <div>
                        <p className="font-sans text-[10px] font-medium uppercase tracking-[0.28em] text-[#8E7D65]">
                          Where &bull; ቦታ
                        </p>
                        <h3 className="mt-1.5 font-serif text-lg sm:text-xl font-light text-[#1F1D1B]">
                          {WEDDING_CONFIG.venue.subTitle}
                        </h3>
                        <p className="mt-1 font-sans text-xs leading-relaxed text-[#7A7167]">
                          {WEDDING_CONFIG.venue.name} &middot; {WEDDING_CONFIG.venue.subcity}, {WEDDING_CONFIG.venue.city}, {WEDDING_CONFIG.venue.country}
                        </p>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={handleCopyVenueAddress}
                      className="hidden sm:inline-flex shrink-0 items-center gap-1.5 border border-[#D4C8B4] bg-[#FAF8F5] px-2.5 py-1 font-sans text-[9.5px] font-medium uppercase tracking-[0.18em] text-[#7A6B54] transition hover:border-[#8E744A] hover:bg-white hover:text-[#1F1D1B]"
                    >
                      <Copy className="h-3 w-3" />
                      Copy
                    </button>
                  </div>
                </div>
              </Reveal>

              {/* DRESS CODE */}
              <Reveal variant="card-rise" delay={270}>
                <div className="group relative border border-[#DFD5C0] bg-white px-6 py-6 shadow-[0_10px_30px_rgba(58,44,28,0.04)] transition-all duration-500 hover:-translate-y-0.5 hover:border-[#B89B72]/70 hover:shadow-[0_18px_40px_rgba(58,44,28,0.09)] sm:px-8 sm:py-7">
                  <span aria-hidden="true" className="pointer-events-none absolute inset-1.5 border border-[#B89B72]/15 transition-colors duration-500 group-hover:border-[#B89B72]/35" />
                  <div className="relative flex items-start gap-5">
                    <span className="mt-0.5 flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#C9AF82]/60 bg-gradient-to-br from-[#FCF9F2] to-[#EFE5D1] text-[#8E744A] shadow-inner transition-transform duration-500 group-hover:scale-110">
                      <Star className="h-4 w-4" strokeWidth={1.35} />
                    </span>
                    <div>
                      <p className="font-sans text-[10px] font-medium uppercase tracking-[0.28em] text-[#8E7D65]">
                        Dress Code &bull; የአለባበስ ሥርዓት
                      </p>
                      <h3 className="mt-1.5 font-serif text-2xl sm:text-[1.7rem] font-light text-[#1F1D1B]">
                        Formal &amp; Habesha
                      </h3>
                      <p className="mt-1 font-sans text-xs text-[#7A7167]">
                        Warm champagne, sage &amp; soft neutrals &middot; የክብር ልብስና የሀበሻ ጥበብ
                      </p>
                    </div>
                  </div>
                </div>
              </Reveal>

              {/* Full-Width Architectural CTA Bars */}
              <Reveal variant="fade-up" delay={330}>
                <div className="pt-1 space-y-2">
                <button
                  type="button"
                  onClick={handleToggleVenueMap}
                  aria-expanded={showVenueMap}
                  aria-controls="hawassa-map"
                  className="flex w-full items-center justify-center gap-2 border border-[#4A5542] bg-gradient-to-r from-[#535E49] via-[#5A6650] to-[#535E49] py-3 font-sans text-[10px] font-medium uppercase tracking-[0.26em] text-white shadow-[0_8px_20px_rgba(74,85,66,0.2)] transition hover:from-[#45503C] hover:to-[#45503C]"
                >
                  <MapPin className="h-3 w-3 text-[#E8D4AE]" strokeWidth={1.5} />
                  {showVenueMap ? 'Hide Directions' : 'Get Directions'}
                </button>

                <button
                  type="button"
                  onClick={handleToggleProgram}
                  aria-expanded={showProgram}
                  aria-controls="wedding-program"
                  className="flex w-full items-center justify-center gap-2 border border-[#D4C8B4] bg-white py-2.5 font-sans text-[10px] font-medium uppercase tracking-[0.22em] text-[#4F4840] transition hover:border-[#9A7A49] hover:bg-[#FCF9F4]"
                >
                  <Clock className="h-3 w-3 text-[#8E7D65]" strokeWidth={1.5} />
                  {showProgram
                    ? 'Hide Program • ፕሮግራሙን ደብቅ'
                    : 'Wedding Day Program • የአጃቢዎች ፕሮግራም'}
                </button>
              </div>
              </Reveal>
            </div>
          </div>

          {/* Toggle-Revealed Wedding Card Program (የአጃቢዎች ፕሮግራም) & Villa Alpha Google Map */}
          {(showProgram || showVenueMap) && (
            <div
              ref={detailsContainerRef}
              className={`panel-reveal mt-14 grid w-full grid-cols-1 items-stretch gap-8 ${
                showProgram && showVenueMap ? 'lg:grid-cols-12' : ''
              }`}
            >
              {/* Wedding Card Program (የአጃቢዎች ፕሮግራም) — Hidden until button clicked */}
              {showProgram && (
                <div
                  id="wedding-program"
                  className={`panel-reveal relative flex w-full flex-col justify-between overflow-hidden border border-[#DFD5C0] bg-gradient-to-b from-white via-[#FCFBF8] to-[#F9F4EA] p-7 shadow-[0_20px_50px_rgba(58,44,28,0.07)] ${
                    showVenueMap ? 'sm:p-9 lg:col-span-6' : 'sm:px-14 sm:py-12'
                  }`}
                >
                  <StationeryCornerFiligree sizeClass="h-10 w-10 sm:h-12 sm:w-12" />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-3 border border-[#B89B72]/18 sm:inset-4"
                  />

                  <div className="relative z-10">
                    <div className="text-center">
                      <p className="font-sans text-[10px] font-semibold uppercase tracking-[0.34em] text-[#9A7A49]">
                        Order of the Day &bull; {WEDDING_CONFIG.date.ethiopianDisplay}
                      </p>
                      <h3 className="mt-2 font-serif text-xl sm:text-2xl font-light text-[#1F1D1B]">
                        የአጃቢዎች ፕሮግራም
                      </h3>
                      <p className="mt-1 font-sans text-[11px] uppercase tracking-[0.22em] text-[#7A6F64]">
                        Wedding Day Program &bull; Ethiopian Time (with EAT)
                      </p>
                      <RoyalSectionDivider className="mt-4" />
                    </div>

                    <div className="mt-6 divide-y divide-[#E5DEC9]">
                      {SCHEDULES.sunday.events.map((item, idx) => (
                        <div
                          key={item.time + item.amharicTitle}
                          className="panel-reveal flex flex-col gap-1.5 py-3.5 transition-colors duration-300 hover:bg-[#FAF6EE]/60 sm:flex-row sm:items-center sm:justify-between sm:gap-4"
                          style={{ animationDelay: `${80 + idx * 65}ms` }}
                        >
                          <div className="flex items-center gap-3 shrink-0">
                            <span className="h-2 w-2 rotate-45 bg-[#B89B72]/75" />
                            <span className="inline-flex items-center border border-[#D4C8B4] bg-[#FAF8F5] px-3 py-1 font-sans text-[11px] font-semibold tracking-wider text-[#8E744A] tabular-nums">
                              {item.time}
                            </span>
                          </div>
                          <div className="sm:text-right">
                            <p className="font-serif text-sm sm:text-[15px] font-medium text-[#1F1D1B]">
                              {item.amharicTitle}
                            </p>
                            <p className="font-sans text-xs text-[#6B6259]">
                              {item.title.split('•')[1]?.trim() || item.location}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="relative z-10 mt-6 border-t border-[#E5DEC9] pt-4 text-center">
                    <button
                      type="button"
                      onClick={() => {
                        if (downloadCalendarInvite()) {
                          onShowToast?.(`${WEDDING_CONFIG.couple.names} wedding added to calendar!`);
                        }
                      }}
                      className="inline-flex items-center justify-center gap-1.5 border border-[#D4C8B4] bg-[#FAF8F5] px-4 py-2 font-sans text-[9.5px] font-medium uppercase tracking-[0.22em] text-[#4F4840] transition hover:border-[#8E744A] hover:bg-white"
                    >
                      <Calendar className="h-3 w-3 text-[#8E7D65]" strokeWidth={1.5} />
                      Add to Calendar
                    </button>
                  </div>
                </div>
              )}

              {/* Interactive Hawassa Venue Map — Hidden until Get Directions is clicked */}
              {showVenueMap && (
                <div id="hawassa-map" className={`panel-reveal ${showProgram ? 'lg:col-span-6' : ''}`}>
                  <InteractiveVenueMap onCopyAddress={handleCopyVenueAddress} />
                </div>
              )}
            </div>
          )}

          {/* Direct Couple Contact & Assistance Cards */}
          <div className="mt-8">
            <CoupleContacts variant="card" onShowToast={onShowToast} />
          </div>
        </div>
      </section>

      {/* ================================================================
          INTERLUDE — DARK CINEMA FILMSTRIP MARQUEE RIBBON (BETWEEN THE DAY & OUR STORY)
         ================================================================ */}
      <section className="relative overflow-hidden border-y border-[#D4B47C]/35 bg-[#161918] py-5 sm:py-6">
        <GoldDustCanvas intensity={0.45} />
        <div
          aria-hidden="true"
          className="pointer-events-none relative z-10 border-y border-dashed border-[#D4B47C]/25 py-3.5 sm:py-4"
        >
          {/* Filmstrip Track without hidden Reveal stall */}
          <div className="marquee-track-left items-center gap-3.5 sm:gap-4 pointer-events-auto">
            {[...allGalleryPhotos, ...allGalleryPhotos].map((photo, idx) => (
              <MarqueePhotoCard
                key={`filmstrip-${photo.id}-${idx}`}
                photo={photo}
                onSelect={() => setLightboxIndex(idx % allGalleryPhotos.length)}
              />
            ))}
          </div>
        </div>
        {/* Left & Right Cinema Reel Vignettes */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 z-20 w-10 sm:w-20 bg-gradient-to-r from-[#161918] to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 z-20 w-10 sm:w-20 bg-gradient-to-l from-[#161918] to-transparent"
        />
      </section>

      {/* ================================================================
          6. CAPTURED MOMENTS — INLINE GALLERY GRID
         ================================================================ */}
      <section
        id="gallery"
        className="relative overflow-hidden border-t border-[#D4B47C]/30 bg-gradient-to-b from-[#F5EDDF] via-[#F9F3E8] to-[#EFE5D5] px-5 py-20 sm:px-8 sm:py-24 lg:px-12"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse at 50% 18%, rgba(212, 180, 124, 0.16) 0%, transparent 56%), radial-gradient(ellipse at 50% 88%, rgba(110, 123, 104, 0.08) 0%, transparent 50%)'
          }}
        />
        <GoldDustCanvas intensity={0.22} />

        <div className="relative z-10 mx-auto max-w-[90rem]">
          <div className="mx-auto max-w-2xl text-center">
            <Reveal variant="divider-expand" delay={0}>
              <CrestFlourish className="mx-auto mb-2.5 h-8 w-36" />
            </Reveal>
            <Reveal variant="letterpress" delay={70}>
              <p className="font-sans text-[11px] uppercase tracking-[0.34em] text-[#B89B72]">
                Captured Moments &bull; የፍቅር ትዝታዎች
              </p>
              <h2 className="mt-2 font-serif text-4xl sm:text-5xl font-light text-[#1F1D1B]">
                Our Gallery
              </h2>
              <p className="mt-1 font-serif text-xs sm:text-sm text-[#7A6F64]">የተቀረጹ ፎቶዎች</p>
            </Reveal>
            <Reveal variant="divider-expand" delay={140}>
              <RoyalSectionDivider className="mt-4" />
            </Reveal>
          </div>

          {/* 4 columns × 2 rows full editorial gallery grid */}
          <div className="mt-14 grid grid-cols-2 gap-3.5 md:grid-cols-4 md:gap-4">
            {allGalleryPhotos.map((photo, idx) => (
              <Reveal
                key={photo.id}
                variant="photo-bloom"
                duration={1100}
                delay={(idx % 4) * 90 + Math.floor(idx / 4) * 130}
              >
                <GalleryPhotoCard photo={photo} onSelect={() => setLightboxIndex(idx)} />
              </Reveal>
            ))}
          </div>

          <div className="mt-12 text-center">
            <Reveal variant="divider-expand" delay={100}>
              <RoyalSectionDivider className="mb-3" />
            </Reveal>
            <Reveal variant="letterpress" delay={180}>
              <p className="font-script text-2xl sm:text-3xl text-[#9A7A49]">
                Alazar &amp; Hirut &bull; Hawassa Keepsake Collection
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ================================================================
          8. LOVE NEVER FAILS — CLOSING CINEMATIC BANNER
         ================================================================ */}
      <section
        className="relative overflow-hidden py-24 sm:py-28 text-center text-white border-t border-[#1F1D1B]/10"
        style={{
          backgroundImage: `linear-gradient(to bottom, rgba(31,29,27,0.72), rgba(31,29,27,0.8)), url(${momentPhoto3})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center'
        }}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-4 border border-[#E8D4AE]/22 sm:inset-7"
        />
        <GoldDustCanvas intensity={0.5} />
        <div className="relative z-10 mx-auto max-w-2xl px-4">
          <Reveal variant="divider-expand" delay={0}>
            <CrestFlourish variant="dark" className="mx-auto mb-3 h-9 w-40" />
          </Reveal>
          <Reveal variant="letterpress" delay={90} duration={1050}>
            <p className="font-script text-5xl sm:text-7xl text-[#F5E6CC] drop-shadow-md">
              Love never fails
            </p>
            <p className="mt-2 font-serif text-sm sm:text-base text-[#E8D4AE] drop-shadow-sm">
              ፍቅር ለዘወትር አይወድቅም
            </p>
          </Reveal>
          <Reveal variant="divider-expand" delay={180}>
            <RoyalSectionDivider variant="dark" className="my-4" />
          </Reveal>
          <Reveal variant="letterpress" delay={240}>
            <p className="font-serif text-xs uppercase tracking-[0.32em] text-[#D8CDC0]">
              {WEDDING_CONFIG.couple.names} &bull; {WEDDING_CONFIG.date.ethiopianDisplay}
            </p>
          </Reveal>
        </div>
      </section>

      {/* Floating Desktop Quick Section Wayfinder & Gallery Lightbox */}
      {introDone && <SectionWayfinder />}
      <PhotoLightbox
        photos={allGalleryPhotos}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onSelectIndex={(idx) => setLightboxIndex(idx)}
      />

    </main>
  );
}
