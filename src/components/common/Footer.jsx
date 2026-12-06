import React from 'react';
import { RotateCcw, Star, Phone, Share2 } from 'lucide-react';
import { StationeryCornerFiligree, RoyalSectionDivider } from '../art/RoyalOrnaments';
import { GoldDustCanvas } from '../fx/GoldDustCanvas';
import { Reveal } from '../fx/Reveal';
import { WEDDING_CONFIG } from '../../config/weddingConfig';

/**
 * Editorial Dark Luxury Footer — Advanced Cinematic Version
 */
export function Footer({ onReplayIntro, onOpenShare }) {
  return (
    <footer className="relative overflow-hidden bg-gradient-to-b from-[#181716] to-[#121110] px-5 pt-20 pb-28 text-center text-[#FAF8F5] sm:pb-16 border-t border-[#D4B47C]/30">
      <StationeryCornerFiligree color="#D4B47C" sizeClass="h-10 w-10 sm:h-14 sm:w-14 opacity-45" />
      <GoldDustCanvas intensity={0.45} />

      <div className="relative z-10 mx-auto flex max-w-4xl flex-col items-center">
        <div className="flex flex-col items-center">
          {/* Top ornament line */}
          <Reveal variant="divider-expand" delay={0}>
            <div className="flex items-center gap-4 mb-8">
              <span className="h-px w-20 bg-gradient-to-r from-transparent to-[#B89B72]/60" />
              <Star className="h-4 w-4 text-[#D4B47C] animate-gold-pulse" />
              <span className="h-px w-20 bg-gradient-to-l from-transparent to-[#B89B72]/60" />
            </div>
          </Reveal>

          {/* Monogram */}
          <Reveal variant="scale-in" delay={60}>
            <span className="relative flex h-24 w-24 items-center justify-center rounded-full border border-[#B89B72]/60 bg-white/5 shadow-[0_0_30px_rgba(212,180,124,0.18)] transition-transform duration-500 hover:scale-105">
              <span className="pointer-events-none absolute inset-1.5 rounded-full border border-[#B89B72]/25" />
              <span className="-translate-x-0.5 font-script text-2xl leading-none text-[#D4B47C]">
                {WEDDING_CONFIG.couple.monogram}
              </span>
            </span>
          </Reveal>

          {/* Couple Names */}
          <Reveal variant="letterpress" delay={120}>
            <h3 className="mt-5 font-serif text-3xl tracking-[0.18em] text-[#FAF8F5] sm:text-4xl font-light">
              {WEDDING_CONFIG.couple.groom} &amp; {WEDDING_CONFIG.couple.bride}
            </h3>
            <p className="mt-1 font-sans text-[11px] uppercase tracking-[0.26em] text-[#C8BEB2]">
              {WEDDING_CONFIG.couple.fullNames}
            </p>
          </Reveal>
        </div>

        <Reveal variant="letterpress" delay={180} className="flex flex-col items-center">
          {/* Script love line */}
          <p className="mt-2 font-script text-2xl text-[#C4A97A]">
            Forever begins {WEDDING_CONFIG.date.month} {WEDDING_CONFIG.date.day}
          </p>
          <p className="mt-1 font-serif text-xs text-[#B89B72]/90">
            ዘለዓለማዊ አንድነታችን ታህሳስ 11 ይጀምራል
          </p>

          {/* Date and Location */}
          <p className="mt-3 font-sans text-xs uppercase tracking-[0.32em] text-[#B89B72]">
            {WEDDING_CONFIG.date.day} . {WEDDING_CONFIG.date.monthNumber} . {WEDDING_CONFIG.date.year} &bull; {WEDDING_CONFIG.venue.name.toUpperCase()}, {WEDDING_CONFIG.venue.city.toUpperCase()}
          </p>

          {/* Direct Phone Contacts */}
          <div className="mt-5 flex flex-wrap items-center justify-center gap-4 text-xs text-[#E8DFD1]">
            {WEDDING_CONFIG.contacts.map((person) => (
              <a
                key={person.phone}
                href={person.tel}
                className="inline-flex items-center gap-1.5 rounded-full border border-[#B89B72]/30 bg-white/5 px-4 py-1.5 font-sans text-[11px] tracking-wider transition hover:border-[#D4B47C] hover:text-white"
              >
                <Phone className="h-3 w-3 text-[#D4B47C]" />
                <span>{person.name}:</span>
                <span className="font-semibold text-[#E8D4AE]">{person.phone}</span>
              </a>
            ))}
          </div>
        </Reveal>

        {/* Royal Gold Filigree Divider */}
        <Reveal variant="divider-expand" delay={210}>
          <RoyalSectionDivider variant="dark" className="my-7" />
        </Reveal>

        {/* Footer Action Pills */}
        <Reveal variant="fade-up" delay={260}>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={onReplayIntro}
              className="inline-flex items-center gap-1.5 rounded-full border border-[#B89B72]/40 bg-white/5 px-4 py-2 font-sans text-[10px] uppercase tracking-[0.22em] text-[#E8DFD1] transition hover:border-[#D4B47C] hover:bg-white/10 hover:text-white"
            >
              <RotateCcw className="h-3 w-3 text-[#D4B47C]" />
              Replay 3D Envelope Opening
            </button>
            <button
              type="button"
              onClick={onOpenShare}
              className="inline-flex items-center gap-1.5 rounded-full border border-[#D4B47C]/50 bg-[#D4B47C]/10 px-4 py-2 font-sans text-[10px] uppercase tracking-[0.22em] text-[#F5ECD9] transition hover:border-[#D4B47C] hover:bg-[#D4B47C]/20 hover:text-white"
            >
              <Share2 className="h-3 w-3 text-[#D4B47C]" />
              Share Invitation Link
            </button>
          </div>
        </Reveal>

        {/* Fine print */}
        <p className="mt-10 font-sans text-[10px] uppercase tracking-[0.2em] text-[#8A8177]">
          With Gratitude &bull; A Celebration of Love, Heritage &amp; Forever
        </p>

        {/* Bottom ornament line */}
        <div className="mt-8 flex items-center gap-4">
          <span className="h-px w-20 bg-gradient-to-r from-transparent to-[#B89B72]/40" />
          <span className="font-script text-sm text-[#B89B72]/60">{WEDDING_CONFIG.couple.monogram}</span>
          <span className="h-px w-20 bg-gradient-to-l from-transparent to-[#B89B72]/40" />
        </div>
      </div>
    </footer>
  );
}
