import React, { useState, useRef } from 'react';
import {
  Calendar,
  MapPin,
  Sparkles,
  ChevronDown,
  ChevronUp,
  Clock,
  Star,
  Heart,
  ExternalLink,
  Copy
} from 'lucide-react';
import { LuminousArchHeroArt } from '../components/art/LuminousArchHeroArt';
import { InteractiveVenueMap } from '../components/art/InteractiveVenueMap';
import { CoupleContacts } from '../components/common/CoupleContacts';
import { StoryArtwork } from '../components/art/StoryArtwork';
import { GoldDustCanvas } from '../components/fx/GoldDustCanvas';
import { TiltCard } from '../components/fx/TiltCard';
import { GoldScratchCard } from '../components/fx/GoldScratchCard';
import { Side3DPortraits } from '../components/fx/Side3DPortraits';
import { useInView } from '../hooks/useInView';
import { useCountdown } from '../hooks/useCountdown';
import { downloadCalendarInvite } from '../utils/calendar';
import { copyToClipboard } from '../utils/clipboard';
import { WEDDING_CONFIG } from '../config/weddingConfig';
import { STORY_MILESTONES } from '../data/storyData';

// Asset images & video
import heroPhoto from '../assets/keno.jpg';
import couplePortrait from '../assets/kenoo.jpg';
import momentPhoto3 from '../assets/kenooo.jpg';
import momentPhoto4 from '../assets/about.png';
import teriPhoto from '../assets/teri.jpg';
import weddingCarsVideo from '../assets/weddingcars.mp4';

/**
 * Baroque 3D Sculpted Gold Scrollwork Cartouche Frame
 * Seamless 4-quadrant continuous scrollwork, unclipped royal finials,
 * balanced center aperture, and soft porcelain glow.
 */
function VintageOrnateFrame({ children }) {
  return (
    <div className="relative mx-auto mb-7 w-full max-w-[490px] px-14 py-12 text-center sm:px-16 sm:py-14">
      <svg
        className="pointer-events-none absolute inset-0 h-full w-full overflow-visible"
        viewBox="0 0 600 360"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="xMidYMid meet"
        aria-hidden="true"
      >
        <defs>
          <radialGradient id="cartoucheCenterGlow" cx="50%" cy="50%" r="46%">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.96" />
            <stop offset="72%" stopColor="#FAF6EE" stopOpacity="0.55" />
            <stop offset="100%" stopColor="#FAF6EE" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="baroqueGoldBody" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#F3EACE" />
            <stop offset="28%" stopColor="#C5B686" />
            <stop offset="52%" stopColor="#ECE3C2" />
            <stop offset="80%" stopColor="#9E8F60" />
            <stop offset="100%" stopColor="#DDD1A8" />
          </linearGradient>
          <linearGradient id="baroqueGoldHighlight" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#FFFDF8" stopOpacity="0.95" />
            <stop offset="100%" stopColor="#DFD3A9" stopOpacity="0.18" />
          </linearGradient>
          <filter id="baroqueRelief" x="-10%" y="-10%" width="120%" height="120%">
            <feDropShadow dx="0.8" dy="1.8" stdDeviation="1.4" floodColor="#5C5236" floodOpacity="0.34" />
          </filter>

          {/* Seamless Single Baroque Quadrant (Top-Left relative to center 300,180) */}
          <g id="baroqueQuad">
            {/* Primary Continuous Arch Ribbon */}
            <path
              d="M 0 -106 C -54 -106, -78 -136, -134 -134 C -184 -132, -204 -100, -190 -80 C -179 -65, -160 -70, -165 -84 C -169 -94, -180 -91, -177 -81"
              strokeWidth="4.4"
              strokeLinecap="round"
            />
            {/* Smooth Outer Shoulder Curl flowing seamlessly down to (-242, 0) */}
            <path
              d="M -182 -118 C -218 -126, -252 -104, -250 -68 C -248 -36, -236 -18, -242 0"
              strokeWidth="4.2"
              strokeLinecap="round"
            />
            {/* Inner Volute Spiral Hook */}
            <path
              d="M -250 -68 C -244 -42, -214 -32, -204 -48 C -196 -61, -210 -72, -219 -60"
              strokeWidth="3.6"
              strokeLinecap="round"
            />
            {/* Subtle Outer Side Curl */}
            <path
              d="M -248 -46 C -264 -54, -270 -36, -258 -26 C -250 -20, -242 -26, -246 -34"
              strokeWidth="2.8"
              strokeLinecap="round"
            />
            {/* Refined Inner Hairline Flourish */}
            <path
              d="M -62 -114 C -88 -124, -118 -122, -142 -106"
              strokeWidth="1.8"
              strokeLinecap="round"
              opacity="0.7"
            />
            {/* Delicate Carved Leaves */}
            <path
              d="M -98 -130 C -90 -108, -110 -97, -128 -106 C -114 -111, -105 -120, -98 -130 Z"
              fill="currentColor"
              strokeWidth="1.1"
            />
            <path
              d="M -36 -110 C -48 -126, -68 -126, -78 -110 C -62 -110, -48 -108, -36 -110 Z"
              fill="currentColor"
              strokeWidth="1.1"
            />
            {/* Tiny Crest Scroll Accent */}
            <path
              d="M -156 -132 C -152 -147, -134 -149, -132 -138"
              strokeWidth="2.2"
              strokeLinecap="round"
            />
          </g>

          {/* Royal Fleur-de-Lis Finial Crest */}
          <g id="baroqueCrest">
            <path
              d="M 0 -152 C 9 -133, 13 -118, 0 -104 C -13 -118, -9 -133, 0 -152 Z"
              fill="currentColor"
              strokeWidth="1.4"
            />
            <path
              d="M -4 -113 C -21 -128, -36 -122, -30 -108 C -23 -99, -9 -104, -4 -110"
              strokeWidth="3.2"
              strokeLinecap="round"
            />
            <path
              d="M 4 -113 C 21 -128, 36 -122, 30 -108 C 23 -99, 9 -104, 4 -110"
              strokeWidth="3.2"
              strokeLinecap="round"
            />
            <circle cx="0" cy="-108" r="4.2" fill="currentColor" />
          </g>
        </defs>

        {/* Soft Luminous Parchment Halo Behind Center Date */}
        <ellipse cx="300" cy="180" rx="210" ry="108" fill="url(#cartoucheCenterGlow)" />

        {/* Subtle Ambient Sparkle Dots */}
        <g fill="#C9BFA2" opacity="0.4">
          <circle cx="46" cy="52" r="1.6" />
          <circle cx="554" cy="58" r="1.5" />
          <circle cx="38" cy="306" r="1.5" />
          <circle cx="560" cy="302" r="1.7" />
          <circle cx="178" cy="24" r="1.3" />
          <circle cx="422" cy="336" r="1.4" />
        </g>

        {/* Main 3D Relief Gold Scrollwork */}
        <g
          transform="translate(300, 180)"
          filter="url(#baroqueRelief)"
          stroke="url(#baroqueGoldBody)"
          color="#C5B686"
        >
          <use href="#baroqueQuad" />
          <use href="#baroqueQuad" transform="scale(-1, 1)" />
          <use href="#baroqueQuad" transform="scale(1, -1)" />
          <use href="#baroqueQuad" transform="scale(-1, -1)" />

          <use href="#baroqueCrest" />
          <use href="#baroqueCrest" transform="scale(1, -1)" />

          {/* Side Clasp Medallions Covering Horizontal Join Seam Cleanly */}
          <circle cx="-242" cy="0" r="6" fill="url(#baroqueGoldBody)" strokeWidth="1.5" />
          <circle cx="242" cy="0" r="6" fill="url(#baroqueGoldBody)" strokeWidth="1.5" />
          <circle cx="-242" cy="0" r="2.2" fill="#FFFDF6" stroke="none" />
          <circle cx="242" cy="0" r="2.2" fill="#FFFDF6" stroke="none" />
        </g>

        {/* Fine Specular Ivory Highlight Pass */}
        <g
          transform="translate(300, 179)"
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
      <div className="relative z-10">{children}</div>
    </div>
  );
}

/**
 * Reusable photo card for dual-direction horizontal marquee strip
 */
function MarqueePhotoCard({ photo }) {
  return (
    <div className="group relative h-36 w-28 sm:h-48 sm:w-36 flex-shrink-0 overflow-hidden rounded-2xl border-y border-[#B89B72]/30 border-l-[3px] border-r-[3px] border-l-[#B89B72] border-r-[#B89B72] bg-[#FAF8F5] shadow-sm transition duration-300 hover:scale-105 hover:border-l-[#D4B47C] hover:border-r-[#D4B47C] hover:shadow-lg">
      {/* Left & Right Gold Bevel Inlay Accents */}
      <div className="pointer-events-none absolute inset-y-1 left-1 w-[1.5px] bg-gradient-to-b from-transparent via-[#F8D994] to-transparent opacity-85 z-10" />
      <div className="pointer-events-none absolute inset-y-1 right-1 w-[1.5px] bg-gradient-to-b from-transparent via-[#F8D994] to-transparent opacity-85 z-10" />

      <img
        src={photo.src}
        alt={photo.title}
        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 transition-opacity group-hover:opacity-100 flex items-end p-2.5">
        <span className="font-serif text-[10px] text-white/95 leading-tight">{photo.title}</span>
      </div>
    </div>
  );
}

/**
 * Reusable portrait card for the inline gallery grid
 */
function GalleryPhotoCard({ photo, revealClass = '' }) {
  return (
    <div
      className={`photo-vignette ${revealClass} group relative aspect-[3/4] w-full overflow-hidden rounded-2xl border border-[#B89B72]/30 bg-[#F0ECE4] shadow-sm transition duration-300 hover:-translate-y-2 hover:border-[#B89B72] hover:shadow-xl`}
    >
      <img
        src={photo.src}
        alt={photo.title}
        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.08]"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/10 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100 flex flex-col justify-end p-4 text-left">
        <span className="font-sans text-[9px] uppercase tracking-wider text-[#E8D4AE]">
          {photo.category}
        </span>
        <p className="font-serif text-sm text-white drop-shadow-sm">{photo.title}</p>
      </div>
      <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/40 to-transparent p-3 opacity-70">
        <p className="font-script text-sm text-[#F5E6CC] leading-tight">{photo.title}</p>
      </div>
    </div>
  );
}

/**
 * Master Home Page
 */
export function HomePage({ onShowToast }) {
  const [mouseOffset, setMouseOffset] = useState({ x: 0, y: 0 });
  const [revealedCount, setRevealedCount] = useState(0);
  const [forceRevealAll, setForceRevealAll] = useState(false);

  // Gallery inline expansion — NO popup, NO navigation
  const [showAllPhotos, setShowAllPhotos] = useState(false);
  const galleryGridRef = useRef(null);

  const timeLeft = useCountdown(WEDDING_CONFIG.date.iso);

  const [scratchRef, scratchVisible] = useInView();
  const [blessingRef, blessingVisible] = useInView();
  const [countdownRef, countdownVisible] = useInView();
  const [theDayRef, theDayVisible] = useInView();
  const [storyRef, storyVisible] = useInView();
  const [galleryRef, galleryVisible] = useInView();

  const allGalleryPhotos = [
    { id: 1, src: heroPhoto,       title: 'Forever Promised',         category: 'Portraits' },
    { id: 2, src: couplePortrait,  title: 'Ceremonial Elegance',      category: 'The Ceremony' },
    { id: 3, src: momentPhoto3,    title: 'Golden Hour Reflections',  category: 'Lake Hawassa' },
    { id: 4, src: momentPhoto4,    title: 'Timeless Romance',         category: 'Celebration' },
    { id: 5, src: heroPhoto,       title: 'A Serendipitous Coffee',   category: 'Addis Ababa' },
    { id: 6, src: couplePortrait,  title: 'Rift Valley Road Trip',    category: 'Lake Langano' },
    { id: 7, src: momentPhoto3,    title: 'Under the Acacia Canopy',  category: 'Hawassa' },
    { id: 8, src: momentPhoto4,    title: 'Joy & Sacred Traditions',  category: 'Cultural Heritage' },
  ];

  const initialPhotos = allGalleryPhotos.slice(0, 4);
  const hiddenPhotos  = allGalleryPhotos.slice(4);

  const handleHeroMouseMove = (e) => {
    const x = (e.clientX / window.innerWidth - 0.5) * 2;
    const y = (e.clientY / window.innerHeight - 0.5) * 2;
    setMouseOffset({ x, y });
  };

  const handleToggleGallery = () => {
    setShowAllPhotos((prev) => {
      // When collapsing scroll the section back into comfortable view
      if (prev && galleryGridRef.current) {
        galleryGridRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
      return !prev;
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
    <main className="animate-fade-in bg-[#FAF8F5]">

      {/* ================================================================
          1. HERO SECTION
         ================================================================ */}
      <section
        id="invitation"
        onMouseMove={handleHeroMouseMove}
        className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-5 pt-28 pb-16 text-center text-white"
        style={{
          backgroundImage: `linear-gradient(to bottom, rgba(31,29,27,0.48), rgba(31,29,27,0.72)), url(${heroPhoto})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center 28%'
        }}
      >
        <LuminousArchHeroArt mouseOffset={mouseOffset} />
        <GoldDustCanvas intensity={0.9} />
        <Side3DPortraits mouseOffset={mouseOffset} />

        <div className="relative z-20 mx-auto max-w-3xl px-4">
          <p className="font-sans text-[11px] font-medium uppercase tracking-[0.42em] text-[#E8D4AE] drop-shadow-sm">
            A Celebration of Love &bull; የፍቅርና የቃል ኪዳን በዓል
          </p>

          <h1 className="mt-4 font-serif text-5xl font-light tracking-[0.08em] sm:text-7xl md:text-8xl drop-shadow-md">
            <span>{WEDDING_CONFIG.couple.groom.toUpperCase()}</span>
            <span className="mx-3 inline-block font-script text-4xl text-[#E5C98E] sm:text-7xl">
              &amp;
            </span>
            <span>{WEDDING_CONFIG.couple.bride.toUpperCase()}</span>
          </h1>

          <p className="mt-4 font-serif text-sm sm:text-xl italic tracking-wider text-[#F2EAE0] drop-shadow-sm">
            {WEDDING_CONFIG.couple.tagline}
          </p>
          <p className="mt-1.5 font-serif text-xs sm:text-base tracking-wide text-[#E8D4AE]/90 drop-shadow-sm">
            የፍቅር፣ የባህልና የዘለዓለም ቃል ኪዳን በዓል
          </p>

          {/* Quick-Access Date & Hawassa Location Pills */}
          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <a
              href="#the-day"
              className="inline-flex items-center gap-2 rounded-full border border-[#E8D4AE]/45 bg-black/35 px-4 py-2 font-sans text-[11px] tracking-wider text-[#FAF8F5] backdrop-blur-md transition hover:border-[#E8D4AE] hover:bg-black/50"
            >
              <Calendar className="h-3.5 w-3.5 text-[#E5C98E]" />
              <span>{WEDDING_CONFIG.date.ethiopianDisplay}</span>
              <span className="text-[#E5C98E]/70">&bull;</span>
              <span className="text-[#E8D4AE]">{WEDDING_CONFIG.date.display}</span>
            </a>

            <a
              href="#hawassa-map"
              className="inline-flex items-center gap-2 rounded-full border border-[#E8D4AE]/45 bg-black/35 px-4 py-2 font-sans text-[11px] tracking-wider text-[#FAF8F5] backdrop-blur-md transition hover:border-[#E8D4AE] hover:bg-black/50"
            >
              <MapPin className="h-3.5 w-3.5 text-[#E5C98E]" />
              <span>{WEDDING_CONFIG.venue.name}, {WEDDING_CONFIG.venue.city}</span>
            </a>
          </div>

          <a
            href="#reveal-date"
            className="mt-9 sm:mt-12 inline-flex flex-col items-center gap-2 text-[#E8D4AE] transition hover:text-white"
          >
            <span className="font-sans text-[10px] uppercase tracking-[0.28em] text-[#E8D4AE]">
              Scroll down
            </span>
            <div className="flex h-9 w-6 items-start justify-center rounded-full border border-[#E8D4AE]/60 p-1">
              <ChevronDown className="h-3.5 w-3.5 animate-bounce text-[#E8D4AE]" />
            </div>
          </a>
        </div>
      </section>

      {/* ================================================================
          2. BLESSING LETTER — DEAR FRIENDS & FAMILY + TERI INVITATION PHOTO
         ================================================================ */}
      <section
        id="blessing"
        ref={blessingRef}
        className={`relative overflow-hidden border-t border-[#1F1D1B]/10 bg-gradient-to-b from-[#FAF8F5] via-[#FCFBF8] to-[#F6F1E8] px-5 py-24 transition-all duration-1000 sm:py-28 ${
          blessingVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
        }`}
      >
        <GoldDustCanvas intensity={0.25} />

        <div className="relative z-10 mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 lg:grid-cols-12">
          {/* Left Column: Signature & Date Frame Above Alazar & Hirut Invitation Portrait (teri.jpg) */}
          <div className="lg:col-span-5 text-center">
            <div className="mb-4">
              <p className="font-script text-4xl sm:text-5xl text-[#9A7A49] drop-shadow-sm">
                With all our love, {WEDDING_CONFIG.couple.groom} &amp; {WEDDING_CONFIG.couple.bride}
              </p>
              <p className="mt-1.5 font-sans text-[11px] uppercase tracking-[0.26em] text-[#8E7D6B]">
                {WEDDING_CONFIG.couple.fullNames}
              </p>
              <p className="mt-1 font-serif text-base text-[#7A6F64]">
                ከሙሉ ፍቅራችን ጋር፣ አላዛር እና ሂሩት
              </p>
            </div>

            <VintageOrnateFrame>
              <p className="font-sans text-[9px] sm:text-[10px] font-medium uppercase tracking-[0.42em] text-[#7A7058]">
                {WEDDING_CONFIG.date.weekday}
              </p>
              <p className="mt-1.5 flex items-baseline justify-center gap-2 leading-none">
                <span className="font-serif text-2xl sm:text-3xl font-light text-[#1F1D1B]">
                  {WEDDING_CONFIG.date.day}
                </span>
                <span className="font-script text-3xl sm:text-4xl text-[#6A7158]">
                  {WEDDING_CONFIG.date.month}
                </span>
                <span className="font-serif text-2xl sm:text-3xl font-light text-[#1F1D1B]">
                  {WEDDING_CONFIG.date.year}
                </span>
              </p>
              <p className="mt-1.5 font-serif text-xs sm:text-sm font-medium text-[#6A7158]">
                {WEDDING_CONFIG.date.ethiopianDisplay}
              </p>
              <p className="mt-0.5 font-serif text-[11px] sm:text-xs italic text-[#5C554E]">
                at 8:00 &middot; Ethiopian time (2:00 PM)
              </p>
            </VintageOrnateFrame>

            <TiltCard>
              <div className="relative mx-auto max-w-md rounded-[30px] bg-gradient-to-br from-[#FBF7EF] via-[#EFE3CE] to-[#DECBA9] p-2 shadow-[0_28px_65px_rgba(58,44,28,0.18)]">
                <div className="overflow-hidden rounded-[22px] border border-[#B89B72]/45 bg-white">
                  <img
                    src={teriPhoto}
                    alt={`${WEDDING_CONFIG.couple.fullNames} — ${WEDDING_CONFIG.date.ethiopianDisplay}`}
                    className="block h-auto w-full object-cover"
                  />
                </div>
              </div>
            </TiltCard>
          </div>

          {/* Right Column: Letterpress Parchment Invitation Card */}
          <div className="lg:col-span-7">
            <div className="relative rounded-3xl border border-[#B89B72]/30 bg-white/75 px-6 py-10 text-center shadow-[0_24px_60px_rgba(31,29,27,0.05)] backdrop-blur-sm sm:px-10 sm:py-12">
              <p className="font-sans text-xs uppercase tracking-[0.38em] text-[#9A7A49]">
                &bull; You're Invited &bull; በአክብሮት ተጋብዘዋል &bull;
              </p>

              <p className="mt-6 font-serif text-xl sm:text-2xl italic leading-relaxed text-[#554E46]">
                "With Joyful Hearts &amp; Blessings of Our Families"
              </p>
              <p className="mt-1.5 font-serif text-base sm:text-lg text-[#7A6F64]">
                “በደስታ በተሞላ ልብና በቤተሰቦቻችን ምርቃት”
              </p>

              <h2 className="mt-6 font-serif text-3xl sm:text-4xl font-light text-[#1F1D1B]">
                Dear Friends &amp; Family
              </h2>
              <p className="mt-1 font-serif text-lg sm:text-xl text-[#6E7B68]">
                የተወደዳችሁ ቤተሰቦቻችንና ወዳጆቻችን
              </p>

              <div className="mx-auto my-6 flex items-center justify-center gap-3">
                <span className="h-px w-12 bg-[#B89B72]/45" />
                <Heart className="h-4 w-4 text-[#B89B72]" />
                <span className="h-px w-12 bg-[#B89B72]/45" />
              </div>

              <div className="mx-auto mb-7 max-w-2xl rounded-2xl border border-[#B89B72]/35 bg-gradient-to-b from-[#FAF6EE] to-[#F3EBE0]/80 px-6 py-5 text-center shadow-sm">
                <p className="font-serif text-base sm:text-lg leading-relaxed text-[#1F1D1B]">
                  ስለዚህ ከእንግዲህ ሁለት አይደሉም፣ ነገር ግን አንድ ሥጋ ናቸው፡፡
                  <br />
                  ስለዚህ እግዚአብሔር ያጣመረውን ሰው አይለየው፡፡
                  <span className="mt-1.5 block font-sans text-xs font-semibold tracking-[0.18em] text-[#9A7A49]">
                    ማቴዎስ 19:6
                  </span>
                </p>
                <p className="mt-2.5 font-serif text-sm italic leading-relaxed text-[#6B6259]">
                  (&ldquo;So they are no longer two, but one flesh. Therefore what God has joined together, let no one separate.&rdquo; &mdash; Matthew 19:6)
                </p>
              </div>

              <div className="space-y-4 font-sans text-sm sm:text-base leading-relaxed text-[#5C554E] max-w-2xl mx-auto">
                <p>
                  We are deeply honored to invite you to share in the joy of{' '}
                  <strong className="font-medium text-[#1F1D1B]">{WEDDING_CONFIG.couple.names}</strong>—a
                  weekend celebrating love, cherished traditions, and the start of our forever together.
                </p>
                <p>
                  Whether you are traveling across oceans or driving in from down the road, your
                  presence, laughter, and blessings mean the world to us. We have created this
                  space to share our story and every detail you need for an unforgettable weekend.
                </p>

                {/* Ornamental Flourish Divider */}
                <div className="flex items-center justify-center gap-3 pt-2">
                  <span className="h-px w-12 bg-[#B89B72]/35" />
                  <span className="h-1.5 w-1.5 rotate-45 bg-[#B89B72]/70" />
                  <span className="h-px w-12 bg-[#B89B72]/35" />
                </div>

                {/* Ethiopian Amharic Cultural Invitation Context */}
                <div className="space-y-3 font-serif text-base sm:text-lg leading-relaxed text-[#3B3530]">
                  <p>
                    የ<strong className="font-semibold text-[#1F1D1B]">አላዛርና የሂሩትን</strong> የደስታ ቀን—ፍቅርን፣
                    የተከበረ ኢትዮጵያዊ ባህላችንን፣ የቤተሰቦቻችንን ምርቃትና የዘለዓለም ሕይወታችንን ጅማሬ
                    አብራችሁን እንድትካፈሉ በታላቅ አክብሮት እንጋብዛችኋለን፡፡
                  </p>
                  <p>
                    ከባህር ማዶም ሆነ ከአቅራቢያችን ተጉዛችሁ ብትመጡ፣ መገኘታችሁ፣ ደስታችሁና ምርቃታችሁ
                    ለእኛ እጅግ ታላቅ ዋጋ አለው፡፡ ታሪካችንንና በሐዋሳ ለምናሳልፈው የማይረሳ የሰርግ ቀን
                    የሚያስፈልጉ ዝርዝሮችን ሁሉ ለማጋራት ይህንን ገጽ አዘጋጅተናል፡፡
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================
          3. THE DATE (GOLD FOIL SCRATCH CARD REVEAL + WEDDING CARS VIDEO)
         ================================================================ */}
      <section
        id="reveal-date"
        ref={scratchRef}
        className={`relative border-t border-[#1F1D1B]/10 bg-[#F0ECE4]/60 px-5 py-20 transition-all duration-1000 sm:py-24 ${
          scratchVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
        }`}
      >
        <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 lg:grid-cols-12">
          {/* Left Column: Gold Foil Scratch Cards */}
          <div className="text-center lg:col-span-6">
            <p className="font-script text-4xl text-[#B89B72] sm:text-5xl">The Date</p>
            <p className="mt-1 font-serif text-base text-[#7A6F64]">ዕለተ ሰርጉ</p>
            <p className="mt-2 inline-flex items-center gap-2 font-sans text-xs uppercase tracking-[0.28em] text-[#7A6F64]">
              <Sparkles className="h-3.5 w-3.5 text-[#B89B72]" />
              Scratch the gold foil to reveal
              <Sparkles className="h-3.5 w-3.5 text-[#B89B72]" />
            </p>
            <p className="mt-1 font-serif text-xs text-[#8E7D6B]">
              ዕለቱን ለማየት ወርቁን ይፋቁ
            </p>

            <div className="mt-10 flex flex-wrap items-center justify-center gap-4 sm:gap-6">
              <GoldScratchCard
                value={WEDDING_CONFIG.date.day}
                label="Day • ቀን"
                forceRevealed={forceRevealAll}
                onReveal={() => setRevealedCount((c) => c + 1)}
              />
              <GoldScratchCard
                value={WEDDING_CONFIG.date.month}
                label="Month • ወር"
                forceRevealed={forceRevealAll}
                onReveal={() => setRevealedCount((c) => c + 1)}
              />
              <GoldScratchCard
                value={WEDDING_CONFIG.date.year}
                label="Year • ዓ.ም"
                forceRevealed={forceRevealAll}
                onReveal={() => setRevealedCount((c) => c + 1)}
              />
            </div>

            <div className="mt-7 flex items-center justify-center gap-4">
              {!forceRevealAll && revealedCount < 3 ? (
                <button
                  type="button"
                  onClick={() => { setForceRevealAll(true); setRevealedCount(3); }}
                  className="font-sans text-[11px] uppercase tracking-[0.24em] text-[#9A7A49] underline decoration-[#B89B72]/50 underline-offset-4 transition hover:text-[#1F1D1B]"
                >
                  Or tap here to reveal all &bull; ወይም ሁሉንም ለማየት እዚህ ይጫኑ
                </button>
              ) : (
                <span className="inline-flex items-center gap-2 rounded-full bg-[#FAF8F5] px-4 py-1.5 font-serif text-sm italic text-[#6E5736] shadow-sm animate-fade-in">
                  <Star className="h-3.5 w-3.5 fill-[#B89B72] text-[#B89B72]" />
                  Save the Date &mdash; {WEDDING_CONFIG.date.weekday}, {WEDDING_CONFIG.date.display} ({WEDDING_CONFIG.date.ethiopianDisplay})
                </span>
              )}
            </div>
          </div>

          {/* Right Column: Clean Borderless Wedding Cars Video */}
          <div className="lg:col-span-6">
            <div className="mx-auto max-w-xl overflow-hidden rounded-2xl">
              <video
                src={weddingCarsVideo}
                autoPlay
                loop
                muted
                playsInline
                preload="metadata"
                className="block aspect-video w-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================
          4. CINEMATIC COUNTDOWN BANNER
         ================================================================ */}
      <section
        id="countdown"
        ref={countdownRef}
        className={`relative overflow-hidden px-5 py-24 text-center text-white transition-all duration-1000 ${
          countdownVisible ? 'opacity-100' : 'opacity-0'
        }`}
        style={{
          backgroundImage: `linear-gradient(to bottom, rgba(31,29,27,0.76), rgba(31,29,27,0.85)), url(${couplePortrait})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center 40%'
        }}
      >
        <GoldDustCanvas intensity={0.6} />

        <div className="relative z-10 mx-auto max-w-4xl">
          <p className="font-sans text-xs uppercase tracking-[0.36em] text-[#D4B47C]">
            Happily Ever After &bull; በደስታ ለዘላለም
          </p>
          <h2 className="mt-3 font-serif text-4xl sm:text-5xl md:text-6xl font-light tracking-wide text-white">
            The Celebration Begins In
          </h2>
          <p className="mt-1.5 font-serif text-lg sm:text-xl text-[#E8D4AE]">
            የደስታው ቀን እስኪደርስ
          </p>

          <div className="mx-auto mt-10 grid max-w-2xl grid-cols-4 gap-3 sm:gap-6">
            {[
              { label: 'Days',    amLabel: 'ቀናት',   val: String(timeLeft.days).padStart(2, '0') },
              { label: 'Hours',   amLabel: 'ሰዓታት',  val: String(timeLeft.hours).padStart(2, '0') },
              { label: 'Minutes', amLabel: 'ደቂቃዎች', val: String(timeLeft.minutes).padStart(2, '0') },
              { label: 'Seconds', amLabel: 'ሰከንዶች', val: String(timeLeft.seconds).padStart(2, '0') }
            ].map((unit, idx) => (
              <div
                key={unit.label}
                className="relative flex flex-col items-center rounded-2xl border border-[#D4B47C]/25 bg-black/35 py-5 px-2 backdrop-blur-md transition-colors hover:border-[#D4B47C]/55 sm:py-7"
              >
                <span className="font-serif text-3xl sm:text-5xl font-light tracking-wider text-[#F2DFC0] tabular-nums">
                  {unit.val}
                </span>
                <span className="mt-2 font-sans text-[10px] uppercase tracking-[0.26em] text-[#C8BEB2]">
                  {unit.label}
                </span>
                <span className="mt-0.5 font-serif text-xs text-[#D4B47C]/90">
                  {unit.amLabel}
                </span>
                {idx < 3 && (
                  <span className="pointer-events-none absolute -right-2.5 top-1/2 hidden -translate-y-1/2 font-serif text-2xl text-white/40 sm:inline sm:-right-4">
                    :
                  </span>
                )}
              </div>
            ))}
          </div>

          <p className="mt-8 font-serif text-sm sm:text-base italic text-[#E2D8CC]">
            and counting &mdash; every second a little more in love
          </p>
          <p className="mt-1 font-serif text-xs sm:text-sm text-[#D4B47C]/90">
            እያንዳንዱ ሰከንድ ወደ ዘለዓለማዊ አንድነታችን ያቀርበናል
          </p>
        </div>
      </section>

      {/* ================================================================
          5. THE DAY — DATE, VENUE, DRESS CODE
         ================================================================ */}
      <section
        id="the-day"
        ref={theDayRef}
        className={`relative border-t border-[#1F1D1B]/10 bg-[#FAF8F5] px-5 py-24 transition-all duration-1000 sm:py-28 ${
          theDayVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
        }`}
      >
        <div className="mx-auto max-w-6xl">
          <div className="text-center">
            <p className="font-sans text-[11px] uppercase tracking-[0.38em] text-[#9A7A49]">
              The Celebration &bull; የሰርጉ ዕለት
            </p>
            <h2 className="mt-2 font-serif text-4xl sm:text-5xl font-light text-[#1F1D1B]">
              The Day
            </h2>
            <p className="mt-1 font-serif text-base text-[#7A6F64]">የደስታው ቀን</p>
            <div className="mx-auto mt-4 h-px w-16 bg-[#B89B72]/50" />
          </div>

          <div className="mt-16 grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            {/* Portrait photo */}
            <div className="lg:col-span-5">
              <div className="relative mx-auto max-w-sm overflow-hidden rounded-[28px] border border-[#B89B72]/40 shadow-xl">
                <img
                  src={couplePortrait}
                  alt={`${WEDDING_CONFIG.couple.names} Portrait`}
                  className="h-full w-full object-cover transition-transform duration-700 hover:scale-105 aspect-[3/4]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent pointer-events-none" />
              </div>
            </div>

            {/* Detail cards */}
            <div className="space-y-6 lg:col-span-7">
              {/* WHEN */}
              <div className="rounded-2xl border border-[#B89B72]/30 bg-[#FAF8F5] p-6 shadow-sm sm:p-7">
                <div className="flex items-start gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#F0ECE4] text-[#8E744A]">
                    <Clock className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="font-sans text-[10px] font-semibold uppercase tracking-[0.28em] text-[#8E744A]">When &bull; ቀንና ሰዓት</p>
                    <h3 className="mt-1 font-serif text-2xl text-[#1F1D1B]">
                      {WEDDING_CONFIG.date.weekday}, {WEDDING_CONFIG.date.shortDisplay}
                    </h3>
                    <p className="mt-1 font-serif text-base text-[#6E7B68] font-medium">
                      {WEDDING_CONFIG.date.ethiopianDisplay}
                    </p>
                    <p className="mt-1 font-sans text-xs text-[#6B6259]">8:00 (Ethiopian time) &bull; {WEDDING_CONFIG.date.time}</p>
                  </div>
                </div>
              </div>

              {/* WHERE */}
              <div className="rounded-2xl border border-[#B89B72]/30 bg-[#FAF8F5] p-6 shadow-sm sm:p-7">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-start gap-4">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#F0ECE4] text-[#8E744A]">
                      <MapPin className="h-5 w-5" />
                    </span>
                    <div>
                      <p className="font-sans text-[10px] font-semibold uppercase tracking-[0.28em] text-[#8E744A]">Where &bull; ቦታ</p>
                      <h3 className="mt-1 font-serif text-2xl text-[#1F1D1B]">
                        {WEDDING_CONFIG.venue.name} &bull; {WEDDING_CONFIG.venue.subTitle}
                      </h3>
                      <p className="mt-1 font-sans text-xs text-[#6B6259]">
                        {WEDDING_CONFIG.venue.city}, {WEDDING_CONFIG.venue.region} &bull; {WEDDING_CONFIG.venue.country} (ሐዋሳ፣ ሲዳማ • ኢትዮጵያ)
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={handleCopyVenueAddress}
                    className="hidden sm:inline-flex shrink-0 items-center gap-1.5 rounded-full border border-[#B89B72]/40 bg-white px-3 py-1.5 font-sans text-[10px] font-medium uppercase tracking-[0.18em] text-[#8E744A] transition hover:border-[#B89B72] hover:text-[#1F1D1B]"
                  >
                    <Copy className="h-3 w-3" />
                    Copy
                  </button>
                </div>
              </div>

              {/* DRESS CODE */}
              <div className="rounded-2xl border border-[#B89B72]/30 bg-[#FAF8F5] p-6 shadow-sm sm:p-7">
                <div className="flex items-start gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#F0ECE4] text-[#8E744A]">
                    <Sparkles className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="font-sans text-[10px] font-semibold uppercase tracking-[0.28em] text-[#8E744A]">Dress Code &bull; የአለባበስ ሥርዓት</p>
                    <h3 className="mt-1 font-serif text-2xl text-[#1F1D1B]">Formal &amp; Habesha</h3>
                    <p className="mt-1 font-sans text-xs text-[#6B6259]">
                      Warm champagne, sage &amp; soft neutrals &bull; የክብር ልብስና የሀበሻ ጥበብ
                    </p>
                  </div>
                </div>
              </div>

              {/* CTA Buttons */}
              <div className="flex flex-wrap items-center gap-3 pt-2">
                <a
                  href={WEDDING_CONFIG.venue.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-full bg-[#4A5A43] px-7 py-3.5 font-sans text-xs font-semibold uppercase tracking-[0.24em] text-white shadow-md transition hover:bg-[#3B4835] hover:scale-105"
                >
                  Get Directions
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>

                <button
                  type="button"
                  onClick={() => {
                    if (downloadCalendarInvite()) {
                      onShowToast?.(`${WEDDING_CONFIG.couple.names} wedding added to calendar!`);
                    }
                  }}
                  className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-full border border-[#B89B72]/60 bg-[#FAF8F5] px-7 py-3.5 font-sans text-xs font-semibold uppercase tracking-[0.24em] text-[#1F1D1B] shadow-sm transition hover:bg-[#F0ECE4] hover:border-[#1F1D1B]"
                >
                  <Calendar className="h-3.5 w-3.5 text-[#B89B72]" />
                  Add to Calendar
                </button>
              </div>
            </div>
          </div>

          {/* Interactive Hawassa Venue Map */}
          <div id="hawassa-map" className="mx-auto mt-14 max-w-3xl">
            <InteractiveVenueMap onCopyAddress={handleCopyVenueAddress} />
          </div>

          {/* Direct Couple Contact & Assistance Cards */}
          <div className="mx-auto mt-8 max-w-3xl">
            <CoupleContacts variant="card" onShowToast={onShowToast} />
          </div>
        </div>
      </section>

      {/* ================================================================
          INTERLUDE — TWO-LINE PHOTO MARQUEE RIBBON (BETWEEN THE DAY & OUR STORY)
         ================================================================ */}
      <section className="border-t border-[#1F1D1B]/10 bg-[#FAF8F5] px-5 py-8 sm:py-10">
        <div className="relative mx-auto max-w-6xl overflow-hidden rounded-3xl border border-[#B89B72]/35 bg-[#F0ECE4]/55 py-4 sm:py-5 space-y-3 sm:space-y-4 shadow-[0_12px_36px_rgba(31,29,27,0.04)]">

          {/* Advanced Left-Side Architectural Frame & Gradient Fade */}
          <div className="pointer-events-none absolute inset-y-0 left-0 z-20 flex items-center">
            <div className="h-full w-12 sm:w-24 bg-gradient-to-r from-[#FAF8F5] via-[#FAF8F5]/85 to-transparent" />
            <div className="absolute left-0 top-0 bottom-0 w-[2px] bg-gradient-to-b from-transparent via-[#B89B72] to-transparent shadow-[0_0_12px_rgba(184,155,114,0.35)]" />
            <div className="absolute left-1.5 top-1/2 -translate-y-1/2 hidden sm:flex flex-col items-center gap-1 opacity-70">
              <span className="h-1.5 w-1.5 rotate-45 bg-[#B89B72]" />
              <span className="h-6 w-[1px] bg-[#B89B72]/60" />
              <span className="h-1.5 w-1.5 rotate-45 bg-[#B89B72]" />
            </div>
          </div>

          {/* Advanced Right-Side Architectural Frame & Gradient Fade */}
          <div className="pointer-events-none absolute inset-y-0 right-0 z-20 flex items-center justify-end">
            <div className="h-full w-12 sm:w-24 bg-gradient-to-l from-[#FAF8F5] via-[#FAF8F5]/85 to-transparent" />
            <div className="absolute right-0 top-0 bottom-0 w-[2px] bg-gradient-to-b from-transparent via-[#B89B72] to-transparent shadow-[0_0_12px_rgba(184,155,114,0.35)]" />
            <div className="absolute right-1.5 top-1/2 -translate-y-1/2 hidden sm:flex flex-col items-center gap-1 opacity-70">
              <span className="h-1.5 w-1.5 rotate-45 bg-[#B89B72]" />
              <span className="h-6 w-[1px] bg-[#B89B72]/60" />
              <span className="h-1.5 w-1.5 rotate-45 bg-[#B89B72]" />
            </div>
          </div>

          {/* LINE 1 — Leftward Continuous Movement */}
          <div className="marquee-track-left items-center gap-3 sm:gap-4">
            {[...allGalleryPhotos, ...allGalleryPhotos, ...allGalleryPhotos, ...allGalleryPhotos].map((photo, idx) => (
              <MarqueePhotoCard key={`line1-${photo.id}-${idx}`} photo={photo} />
            ))}
          </div>

          {/* LINE 2 — Rightward Continuous Movement */}
          <div className="marquee-track-right items-center gap-3 sm:gap-4">
            {[...allGalleryPhotos.slice().reverse(), ...allGalleryPhotos.slice().reverse(), ...allGalleryPhotos.slice().reverse(), ...allGalleryPhotos.slice().reverse()].map((photo, idx) => (
              <MarqueePhotoCard key={`line2-${photo.id}-${idx}`} photo={photo} />
            ))}
          </div>
        </div>
      </section>

      {/* ================================================================
          6. OUR STORY
         ================================================================ */}
      <section
        id="our-story"
        ref={storyRef}
        className={`relative border-t border-[#1F1D1B]/10 bg-[#F0ECE4]/60 px-5 py-24 transition-all duration-1000 sm:py-28 ${
          storyVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
        }`}
      >
        <div className="mx-auto max-w-6xl">
          <div className="text-center">
            <p className="font-sans text-[11px] uppercase tracking-[0.34em] text-[#B89B72]">How It All Began &bull; የፍቅራችን ጉዞ</p>
            <h2 className="mt-2 font-serif text-4xl sm:text-5xl font-light text-[#1F1D1B]">Our Story</h2>
            <p className="mt-1 font-serif text-base text-[#7A6F64]">ታሪካችን</p>
            <div className="mx-auto mt-4 h-px w-16 bg-[#B89B72]/50" />
          </div>

          <div className="mt-16 grid grid-cols-1 gap-10 md:grid-cols-3 md:gap-8">
            {STORY_MILESTONES.map((item) => (
              <TiltCard key={item.title} className="group">
                <StoryArtwork variant={item.variant} />
                <div className="mt-6 px-2 text-center">
                  <p className="font-sans text-[10px] font-medium uppercase tracking-[0.26em] text-[#8E7D6B]">{item.location}</p>
                  <p className="mt-1 font-sans text-xs font-semibold uppercase tracking-[0.2em] text-[#B89B72]">{item.year}</p>
                  <h3 className="mt-2 font-serif text-2xl text-[#1F1D1B]">{item.title}</h3>
                  {item.amharicTitle && (
                    <p className="mt-0.5 font-serif text-sm font-medium text-[#6E7B68]">{item.amharicTitle}</p>
                  )}
                  <p className="mt-2.5 font-sans text-sm leading-relaxed text-[#5C554E]">{item.text}</p>
                  {item.amharicText && (
                    <p className="mt-2 font-serif text-sm leading-relaxed text-[#463F39]">{item.amharicText}</p>
                  )}
                </div>
              </TiltCard>
            ))}
          </div>
        </div>
      </section>

      {/* ================================================================
          7. CAPTURED MOMENTS — INLINE GALLERY GRID
         ================================================================ */}
      <section
        id="gallery"
        ref={galleryRef}
        className={`relative border-t border-[#1F1D1B]/10 bg-[#FAF8F5] px-5 py-20 transition-all duration-1000 sm:py-24 ${
          galleryVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
        }`}
      >
        <div className="mx-auto max-w-6xl">
          <div className="mx-auto max-w-2xl text-center" ref={galleryGridRef}>
            <p className="font-sans text-[11px] uppercase tracking-[0.34em] text-[#B89B72]">
              Captured Moments &bull; የፍቅር ትዝታዎች
            </p>
            <h2 className="mt-2 font-serif text-4xl sm:text-5xl font-light text-[#1F1D1B]">
              Our Gallery
            </h2>
            <p className="mt-1 font-serif text-base text-[#7A6F64]">የተቀረጹ ፎቶዎች</p>
            <div className="mx-auto mt-4 h-px w-16 bg-[#B89B72]/50" />
          </div>

          {/* First 4 photos — always visible, staggered reveal */}
          <div className="mt-14 grid grid-cols-2 gap-4 md:grid-cols-4 lg:gap-6">
            {initialPhotos.map((photo, idx) => (
              <GalleryPhotoCard
                key={photo.id}
                photo={photo}
                revealClass={`card-reveal card-reveal-${idx + 1}`}
              />
            ))}
          </div>

          {/* Hidden 4 photos — inline expansion, smooth max-height + opacity transition */}
          <div
            className="grid grid-cols-2 gap-4 md:grid-cols-4 lg:gap-6 overflow-hidden transition-all duration-700 ease-in-out"
            style={{
              maxHeight: showAllPhotos ? '1200px' : '0px',
              marginTop: showAllPhotos ? '1rem' : '0px',
              opacity: showAllPhotos ? 1 : 0,
              pointerEvents: showAllPhotos ? 'auto' : 'none',
            }}
          >
            {hiddenPhotos.map((photo, idx) => (
              <GalleryPhotoCard
                key={photo.id}
                photo={photo}
                revealClass={showAllPhotos ? `card-reveal card-reveal-${idx + 5}` : ''}
              />
            ))}
          </div>

          {/* Toggle Button */}
          <div className="mt-12 text-center">
            <button
              type="button"
              onClick={handleToggleGallery}
              className="inline-flex items-center gap-2.5 rounded-full border border-[#1F1D1B]/40 px-8 py-3.5 font-sans text-xs uppercase tracking-[0.24em] text-[#1F1D1B] transition hover:border-[#1F1D1B] hover:bg-[#1F1D1B] hover:text-white group"
            >
              {showAllPhotos ? (
                <>
                  Show Fewer Moments &bull; ጥቂት ፎቶዎች
                  <ChevronUp className="h-3.5 w-3.5 transition-transform duration-300" />
                </>
              ) : (
                <>
                  See More Moments &bull; ተጨማሪ ፎቶዎች
                  <ChevronDown className="h-3.5 w-3.5 transition-transform duration-300" />
                </>
              )}
            </button>
          </div>
        </div>
      </section>

      {/* ================================================================
          8. LOVE NEVER FAILS — CLOSING CINEMATIC BANNER
         ================================================================ */}
      <section
        className="relative overflow-hidden py-24 text-center text-white border-t border-[#1F1D1B]/10"
        style={{
          backgroundImage: `linear-gradient(to bottom, rgba(31,29,27,0.72), rgba(31,29,27,0.78)), url(${momentPhoto3})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center'
        }}
      >
        <GoldDustCanvas intensity={0.5} />
        <div className="relative z-10 mx-auto max-w-2xl px-4">
          <p className="font-script text-5xl sm:text-7xl text-[#F5E6CC] drop-shadow-md">
            Love never fails
          </p>
          <p className="mt-2 font-serif text-lg sm:text-2xl text-[#E8D4AE] drop-shadow-sm">
            ፍቅር ለዘወትር አይወድቅም
          </p>
          <p className="mt-4 font-serif text-xs uppercase tracking-[0.32em] text-[#D8CDC0]">
            {WEDDING_CONFIG.couple.names} &bull; {WEDDING_CONFIG.date.ethiopianDisplay}
          </p>
        </div>
      </section>

    </main>
  );
}
