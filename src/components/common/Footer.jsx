import React from 'react';
import { RotateCcw, Heart, Star, Phone } from 'lucide-react';
import { GoldDustCanvas } from '../fx/GoldDustCanvas';
import { WEDDING_CONFIG } from '../../config/weddingConfig';

/**
 * Editorial Dark Luxury Footer — Advanced Cinematic Version
 */
export function Footer({ onReplayIntro }) {
  return (
    <footer className="relative overflow-hidden bg-[#181716] px-5 pt-20 pb-28 text-center text-[#FAF8F5] sm:pb-16 border-t border-[#B89B72]/20">
      <GoldDustCanvas intensity={0.45} />

      <div className="relative z-10 mx-auto flex max-w-4xl flex-col items-center">

        {/* Top ornament line */}
        <div className="flex items-center gap-4 mb-8">
          <span className="h-px w-20 bg-gradient-to-r from-transparent to-[#B89B72]/60" />
          <Star className="h-4 w-4 text-[#D4B47C] animate-gold-pulse" />
          <span className="h-px w-20 bg-gradient-to-l from-transparent to-[#B89B72]/60" />
        </div>

        {/* Monogram */}
        <span className="flex h-16 w-16 items-center justify-center rounded-full border border-[#B89B72]/60 font-script text-3xl text-[#D4B47C] shadow-[0_0_30px_rgba(212,180,124,0.18)] bg-white/5">
          {WEDDING_CONFIG.couple.monogram}
        </span>

        {/* Couple Names */}
        <h3 className="mt-5 font-serif text-3xl tracking-[0.18em] text-[#FAF8F5] sm:text-4xl font-light">
          {WEDDING_CONFIG.couple.groom} &amp; {WEDDING_CONFIG.couple.bride}
        </h3>
        <p className="mt-1 font-sans text-[11px] uppercase tracking-[0.26em] text-[#C8BEB2]">
          {WEDDING_CONFIG.couple.fullNames}
        </p>

        {/* Script love line */}
        <p className="mt-2 font-script text-2xl text-[#C4A97A]">
          Forever begins {WEDDING_CONFIG.date.month} {WEDDING_CONFIG.date.day}
        </p>
        <p className="mt-1 font-serif text-sm text-[#B89B72]/90">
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

        {/* Gold divider */}
        <div className="my-8 flex items-center gap-3">
          <span className="h-px w-10 bg-[#B89B72]/30" />
          <Heart className="h-3.5 w-3.5 text-[#B89B72]/60" />
          <span className="h-px w-10 bg-[#B89B72]/30" />
        </div>

        {/* Replay 3D Envelope Trigger */}
        <button
          type="button"
          onClick={onReplayIntro}
          className="inline-flex items-center gap-2 rounded-full border border-[#B89B72]/40 bg-white/5 px-5 py-2.5 font-sans text-[11px] uppercase tracking-[0.24em] text-[#E8DFD1] transition hover:border-[#D4B47C] hover:bg-white/10 hover:text-white"
        >
          <RotateCcw className="h-3.5 w-3.5 text-[#D4B47C]" />
          Replay 3D Envelope Opening
        </button>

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
