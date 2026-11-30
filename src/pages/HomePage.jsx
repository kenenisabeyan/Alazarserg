import React, { useState, useRef } from 'react';
import {
  Calendar,
  MapPin,
  Sparkles,
  ChevronDown,
  ChevronUp,
  Clock,
  ArrowRight,
  Star,
  Heart,
  ExternalLink
} from 'lucide-react';
import { LuminousArchHeroArt } from '../components/art/LuminousArchHeroArt';
import { StoryArtwork } from '../components/art/StoryArtwork';
import { GoldDustCanvas } from '../components/fx/GoldDustCanvas';
import { TiltCard } from '../components/fx/TiltCard';
import { GoldScratchCard } from '../components/fx/GoldScratchCard';
import { Side3DPortraits } from '../components/fx/Side3DPortraits';
import { useInView } from '../hooks/useInView';
import { useCountdown } from '../hooks/useCountdown';
import { downloadCalendarInvite } from '../utils/calendar';
import { WEDDING_CONFIG } from '../config/weddingConfig';
import { STORY_MILESTONES } from '../data/storyData';

// Asset images
import heroPhoto from '../assets/keno.jpg';
import couplePortrait from '../assets/kenoo.jpg';
import momentPhoto3 from '../assets/kenooo.jpg';
import momentPhoto4 from '../assets/about.png';

/**
 * Vintage Ornate Filigree Frame SVG
 */
function VintageOrnateFrame({ children }) {
  return (
    <div className="relative mx-auto my-12 max-w-lg px-4 py-8 text-center sm:px-12 sm:py-10">
      <svg
        className="pointer-events-none absolute inset-0 h-full w-full text-[#B89B72]"
        viewBox="0 0 460 220"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="none"
      >
        <rect x="12" y="12" width="436" height="196" rx="16" stroke="currentColor" strokeWidth="1.2" strokeOpacity="0.45" />
        <rect x="18" y="18" width="424" height="184" rx="12" stroke="currentColor" strokeWidth="0.8" strokeDasharray="3 3" strokeOpacity="0.5" />
        <path d="M12 40 C12 25, 25 12, 40 12 C28 20, 20 28, 12 40 Z" fill="currentColor" fillOpacity="0.75" />
        <path d="M22 22 Q35 15 48 22 Q40 32 22 22 Z" fill="currentColor" fillOpacity="0.65" />
        <circle cx="34" cy="34" r="3" fill="currentColor" fillOpacity="0.8" />
        <path d="M448 40 C448 25, 435 12, 420 12 C432 20, 440 28, 448 40 Z" fill="currentColor" fillOpacity="0.75" />
        <path d="M438 22 Q425 15 412 22 Q420 32 438 22 Z" fill="currentColor" fillOpacity="0.65" />
        <circle cx="426" cy="34" r="3" fill="currentColor" fillOpacity="0.8" />
        <path d="M12 180 C12 195, 25 208, 40 208 C28 200, 20 192, 12 180 Z" fill="currentColor" fillOpacity="0.75" />
        <path d="M22 198 Q35 205 48 198 Q40 188 22 198 Z" fill="currentColor" fillOpacity="0.65" />
        <circle cx="34" cy="186" r="3" fill="currentColor" fillOpacity="0.8" />
        <path d="M448 180 C448 195, 435 208, 420 208 C432 200, 440 192, 448 180 Z" fill="currentColor" fillOpacity="0.75" />
        <path d="M438 198 Q425 205 412 198 Q420 188 438 198 Z" fill="currentColor" fillOpacity="0.65" />
        <circle cx="426" cy="186" r="3" fill="currentColor" fillOpacity="0.8" />
        <path d="M210 12 Q230 4 250 12 Q230 18 210 12 Z" fill="currentColor" fillOpacity="0.7" />
        <circle cx="230" cy="12" r="3.5" fill="currentColor" />
        <path d="M210 208 Q230 216 250 208 Q230 202 210 208 Z" fill="currentColor" fillOpacity="0.7" />
        <circle cx="230" cy="208" r="3.5" fill="currentColor" />
      </svg>
      <div className="relative z-10">{children}</div>
    </div>
  );
}

/**
 * Master Home Page
 */
export function HomePage({ onNavigate, onOpenRsvp, onShowToast }) {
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
    { id: 3, src: momentPhoto3,    title: 'Golden Hour Reflections',  category: 'Lake Kuriftu' },
    { id: 4, src: momentPhoto4,    title: 'Timeless Romance',         category: 'Celebration' },
    { id: 5, src: heroPhoto,       title: 'A Serendipitous Coffee',   category: 'Addis Ababa' },
    { id: 6, src: couplePortrait,  title: 'Rift Valley Road Trip',    category: 'Lake Langano' },
    { id: 7, src: momentPhoto3,    title: 'Under the Acacia Canopy',  category: 'Bishoftu' },
    { id: 8, src: momentPhoto4,    title: 'Joy & Sacred Traditions',  category: 'Cultural Heritage' },
  ];

  // Show 4 initially; reveal remaining 4 inline when toggled
  const displayedPhotos = showAllPhotos ? allGalleryPhotos : allGalleryPhotos.slice(0, 4);
  const hiddenPhotos    = allGalleryPhotos.slice(4);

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
            A Celebration of Love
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

          <a
            href="#reveal-date"
            className="mt-12 sm:mt-16 inline-flex flex-col items-center gap-2 text-[#E8D4AE] transition hover:text-white"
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
          2. BLESSING LETTER — DEAR FRIENDS & FAMILY
         ================================================================ */}
      <section
        ref={blessingRef}
        className={`relative border-t border-[#1F1D1B]/10 bg-[#FAF8F5] px-5 py-24 transition-all duration-1000 sm:py-28 ${
          blessingVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
        }`}
      >
        <div className="mx-auto max-w-3xl text-center">
          <p className="font-sans text-xs uppercase tracking-[0.38em] text-[#9A7A49]">
            &bull; You're Invited &bull;
          </p>

          <p className="mt-6 font-serif text-xl sm:text-2xl italic leading-relaxed text-[#554E46]">
            "With Joyful Hearts &amp; Blessings of Our Families"
          </p>

          <h2 className="mt-6 font-serif text-3xl sm:text-4xl font-light text-[#1F1D1B]">
            Dear Friends &amp; Family
          </h2>

          <div className="mx-auto my-6 flex items-center justify-center gap-3">
            <span className="h-px w-12 bg-[#B89B72]/40" />
            <Heart className="h-4 w-4 text-[#B89B72]" />
            <span className="h-px w-12 bg-[#B89B72]/40" />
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
          </div>

          <p className="mt-8 font-script text-4xl text-[#9A7A49]">
            With all our love, {WEDDING_CONFIG.couple.groom} &amp; {WEDDING_CONFIG.couple.bride}
          </p>

          <VintageOrnateFrame>
            <p className="font-sans text-[11px] uppercase tracking-[0.34em] text-[#9E7E49]">
              Saturday
            </p>
            <p className="mt-1 font-serif text-3xl sm:text-4xl font-light text-[#1F1D1B]">
              24 April 2027
            </p>
            <p className="mt-2 font-serif text-sm italic text-[#72685E]">
              at 8:00 &mdash; Ethiopian time (2:00 PM)
            </p>
          </VintageOrnateFrame>
        </div>
      </section>

      {/* ================================================================
          3. THE DATE (GOLD FOIL SCRATCH CARD REVEAL)
         ================================================================ */}
      <section
        id="reveal-date"
        ref={scratchRef}
        className={`relative border-t border-[#1F1D1B]/10 bg-[#F0ECE4]/60 px-5 py-20 transition-all duration-1000 sm:py-24 ${
          scratchVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
        }`}
      >
        <div className="mx-auto max-w-3xl text-center">
          <p className="font-script text-4xl text-[#B89B72] sm:text-5xl">The Date</p>
          <p className="mt-2 inline-flex items-center gap-2 font-sans text-xs uppercase tracking-[0.28em] text-[#7A6F64]">
            <Sparkles className="h-3.5 w-3.5 text-[#B89B72]" />
            Scratch the gold foil to reveal
            <Sparkles className="h-3.5 w-3.5 text-[#B89B72]" />
          </p>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-5 sm:gap-8">
            <GoldScratchCard
              value={WEDDING_CONFIG.date.day}
              label="Day"
              forceRevealed={forceRevealAll}
              onReveal={() => setRevealedCount((c) => c + 1)}
            />
            <GoldScratchCard
              value={WEDDING_CONFIG.date.month}
              label="Month"
              forceRevealed={forceRevealAll}
              onReveal={() => setRevealedCount((c) => c + 1)}
            />
            <GoldScratchCard
              value={WEDDING_CONFIG.date.year}
              label="Year"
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
                Or tap here to reveal all
              </button>
            ) : (
              <span className="inline-flex items-center gap-2 rounded-full bg-[#FAF8F5] px-4 py-1.5 font-serif text-sm italic text-[#6E5736] shadow-sm animate-fade-in">
                <Star className="h-3.5 w-3.5 fill-[#B89B72] text-[#B89B72]" />
                Save the Date &mdash; Saturday, {WEDDING_CONFIG.date.display}
              </span>
            )}
          </div>
        </div>
      </section>

      {/* ================================================================
          4. CINEMATIC COUNTDOWN BANNER
         ================================================================ */}
      <section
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
            Happily Ever After
          </p>
          <h2 className="mt-3 font-serif text-4xl sm:text-5xl md:text-6xl font-light tracking-wide text-white">
            The Celebration Begins In
          </h2>

          <div className="mx-auto mt-10 grid max-w-2xl grid-cols-4 gap-3 sm:gap-6">
            {[
              { label: 'Days',    val: String(timeLeft.days).padStart(2, '0') },
              { label: 'Hours',   val: String(timeLeft.hours).padStart(2, '0') },
              { label: 'Minutes', val: String(timeLeft.minutes).padStart(2, '0') },
              { label: 'Seconds', val: String(timeLeft.seconds).padStart(2, '0') }
            ].map((unit, idx) => (
              <div
                key={unit.label}
                className="relative flex flex-col items-center rounded-2xl border border-white/20 bg-black/35 py-5 px-2 backdrop-blur-md sm:py-7"
              >
                <span className="font-serif text-3xl sm:text-5xl font-light tracking-wider text-[#F2DFC0]">
                  {unit.val}
                </span>
                <span className="mt-2 font-sans text-[10px] uppercase tracking-[0.26em] text-[#C8BEB2]">
                  {unit.label}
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
              The Celebration
            </p>
            <h2 className="mt-2 font-serif text-4xl sm:text-5xl font-light text-[#1F1D1B]">
              The Day
            </h2>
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
                    <p className="font-sans text-[10px] font-semibold uppercase tracking-[0.28em] text-[#8E744A]">When</p>
                    <h3 className="mt-1 font-serif text-2xl text-[#1F1D1B]">Saturday, 24 April 2027</h3>
                    <p className="mt-1 font-serif text-base text-[#6E7B68] font-medium">ሚያዝያ 16 ቀን 2019 ዓ.ም</p>
                    <p className="mt-1 font-sans text-xs text-[#6B6259]">8:00 (Ethiopian time) &bull; 2:00 PM EAT</p>
                  </div>
                </div>
              </div>

              {/* WHERE */}
              <div className="rounded-2xl border border-[#B89B72]/30 bg-[#FAF8F5] p-6 shadow-sm sm:p-7">
                <div className="flex items-start gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#F0ECE4] text-[#8E744A]">
                    <MapPin className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="font-sans text-[10px] font-semibold uppercase tracking-[0.28em] text-[#8E744A]">Where</p>
                    <h3 className="mt-1 font-serif text-2xl text-[#1F1D1B]">Kuriftu Lakefront</h3>
                    <p className="mt-1 font-sans text-xs text-[#6B6259]">
                      {WEDDING_CONFIG.venue.city}, {WEDDING_CONFIG.venue.region} &bull; {WEDDING_CONFIG.venue.country}
                    </p>
                  </div>
                </div>
              </div>

              {/* DRESS CODE */}
              <div className="rounded-2xl border border-[#B89B72]/30 bg-[#FAF8F5] p-6 shadow-sm sm:p-7">
                <div className="flex items-start gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#F0ECE4] text-[#8E744A]">
                    <Sparkles className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="font-sans text-[10px] font-semibold uppercase tracking-[0.28em] text-[#8E744A]">Dress Code</p>
                    <h3 className="mt-1 font-serif text-2xl text-[#1F1D1B]">Formal &amp; Habesha</h3>
                    <p className="mt-1 font-sans text-xs text-[#6B6259]">
                      Warm champagne, sage &amp; soft neutrals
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
                  className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-full border border-[#B89B72]/60 bg-[#FAF8F5] px-7 py-3.5 font-sans text-xs font-semibold uppercase tracking-[0.24em] text-[#1F1D1B] shadow-xs transition hover:bg-[#F0ECE4] hover:border-[#1F1D1B]"
                >
                  <Calendar className="h-3.5 w-3.5 text-[#B89B72]" />
                  Add to Calendar
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================
          6. OUR STORY
         ================================================================ */}
      <section
        ref={storyRef}
        className={`relative border-t border-[#1F1D1B]/10 bg-[#F0ECE4]/60 px-5 py-24 transition-all duration-1000 sm:py-28 ${
          storyVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
        }`}
      >
        <div className="mx-auto max-w-5xl">
          <div className="text-center">
            <p className="font-sans text-[11px] uppercase tracking-[0.34em] text-[#B89B72]">How It All Began</p>
            <h2 className="mt-2 font-serif text-4xl sm:text-5xl font-light text-[#1F1D1B]">Our Story</h2>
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
                  <p className="mt-2.5 font-sans text-sm leading-relaxed text-[#5C554E]">{item.text}</p>
                </div>
              </TiltCard>
            ))}
          </div>
        </div>
      </section>

      {/* ================================================================
          7. CAPTURED MOMENTS — MARQUEE RIBBON + INLINE GALLERY GRID
         ================================================================ */}

      {/* Seamless Horizontal Photo Marquee Ribbon (Two Lines: Row 1 Moving Left, Row 2 Moving Right) */}
      <div className="relative w-full overflow-hidden border-t border-b border-[#1F1D1B]/10 bg-[#F0ECE4]/60 py-4 sm:py-6 space-y-3 sm:space-y-4">

        {/* Advanced Left-Side Architectural Frame & Gradient Fade */}
        <div className="pointer-events-none absolute inset-y-0 left-0 z-20 flex items-center">
          <div className="h-full w-14 sm:w-32 bg-gradient-to-r from-[#F0ECE4] via-[#F0ECE4]/85 to-transparent" />
          <div className="absolute left-0 top-0 bottom-0 w-[2px] bg-gradient-to-b from-transparent via-[#B89B72] to-transparent shadow-[0_0_12px_rgba(184,155,114,0.35)]" />
          <div className="absolute left-1.5 top-1/2 -translate-y-1/2 hidden sm:flex flex-col items-center gap-1 opacity-70">
            <span className="h-1.5 w-1.5 rotate-45 bg-[#B89B72]" />
            <span className="h-6 w-[1px] bg-[#B89B72]/60" />
            <span className="h-1.5 w-1.5 rotate-45 bg-[#B89B72]" />
          </div>
        </div>

        {/* Advanced Right-Side Architectural Frame & Gradient Fade */}
        <div className="pointer-events-none absolute inset-y-0 right-0 z-20 flex items-center justify-end">
          <div className="h-full w-14 sm:w-32 bg-gradient-to-l from-[#F0ECE4] via-[#F0ECE4]/85 to-transparent" />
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
            <div
              key={`line1-${photo.id}-${idx}`}
              className="group relative h-36 w-28 sm:h-48 sm:w-36 flex-shrink-0 overflow-hidden rounded-2xl border-y border-[#B89B72]/30 border-l-[3px] border-r-[3px] border-l-[#B89B72] border-r-[#B89B72] bg-[#FAF8F5] shadow-sm transition duration-300 hover:scale-105 hover:border-l-[#D4B47C] hover:border-r-[#D4B47C] hover:shadow-lg"
            >
              {/* Left & Right Advanced Gold Bevel Inlay Accents */}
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
          ))}
        </div>

        {/* LINE 2 — Rightward Continuous Movement */}
        <div className="marquee-track-right items-center gap-3 sm:gap-4">
          {[...allGalleryPhotos.slice().reverse(), ...allGalleryPhotos.slice().reverse(), ...allGalleryPhotos.slice().reverse(), ...allGalleryPhotos.slice().reverse()].map((photo, idx) => (
            <div
              key={`line2-${photo.id}-${idx}`}
              className="group relative h-36 w-28 sm:h-48 sm:w-36 flex-shrink-0 overflow-hidden rounded-2xl border-y border-[#B89B72]/30 border-l-[3px] border-r-[3px] border-l-[#B89B72] border-r-[#B89B72] bg-[#FAF8F5] shadow-sm transition duration-300 hover:scale-105 hover:border-l-[#D4B47C] hover:border-r-[#D4B47C] hover:shadow-lg"
            >
              {/* Left & Right Advanced Gold Bevel Inlay Accents */}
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
          ))}
        </div>
      </div>

      {/* Gallery Grid Section */}
      <section
        id="gallery"
        ref={galleryRef}
        className={`relative bg-[#FAF8F5] px-5 py-20 transition-all duration-1000 sm:py-24 ${
          galleryVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
        }`}
      >
        <div className="mx-auto max-w-6xl">
          <div className="mx-auto max-w-2xl text-center" ref={galleryGridRef}>
            <p className="font-sans text-[11px] uppercase tracking-[0.34em] text-[#B89B72]">
              Captured Moments
            </p>
            <h2 className="mt-2 font-serif text-4xl sm:text-5xl font-light text-[#1F1D1B]">
              Our Gallery
            </h2>
            <div className="mx-auto mt-4 h-px w-16 bg-[#B89B72]/50" />
          </div>

          {/* First 4 photos — always visible, staggered reveal */}
          <div className="mt-14 grid grid-cols-2 gap-4 md:grid-cols-4 lg:gap-6">
            {allGalleryPhotos.slice(0, 4).map((photo, idx) => (
              <div
                key={photo.id}
                className={`photo-vignette card-reveal card-reveal-${idx + 1} group relative aspect-[3/4] w-full overflow-hidden rounded-2xl border border-[#B89B72]/30 bg-[#F0ECE4] shadow-sm transition duration-300 hover:-translate-y-2 hover:border-[#B89B72] hover:shadow-xl`}
              >
                <img
                  src={photo.src}
                  alt={photo.title}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-108"
                />
                {/* Gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/10 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100 flex flex-col justify-end p-4 text-left">
                  <span className="font-sans text-[9px] uppercase tracking-wider text-[#E8D4AE]">
                    {photo.category}
                  </span>
                  <p className="font-serif text-sm text-white drop-shadow-sm">{photo.title}</p>
                </div>
                {/* Subtle always-on bottom caption */}
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/40 to-transparent p-3 opacity-70">
                  <p className="font-script text-sm text-[#F5E6CC] leading-tight">{photo.title}</p>
                </div>
              </div>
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
              <div
                key={photo.id}
                className={`photo-vignette ${showAllPhotos ? `card-reveal card-reveal-${idx + 5}` : ''} group relative aspect-[3/4] w-full overflow-hidden rounded-2xl border border-[#B89B72]/30 bg-[#F0ECE4] shadow-sm transition duration-300 hover:-translate-y-2 hover:border-[#B89B72] hover:shadow-xl`}
              >
                <img
                  src={photo.src}
                  alt={photo.title}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-108"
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
                  Show Fewer Moments
                  <ChevronUp className="h-3.5 w-3.5 transition-transform duration-300" />
                </>
              ) : (
                <>
                  See More Moments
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
          <p className="mt-4 font-serif text-xs uppercase tracking-[0.32em] text-[#D8CDC0]">
            {WEDDING_CONFIG.couple.names} &bull; {WEDDING_CONFIG.date.year}
          </p>
        </div>
      </section>

    </main>
  );
}
