import React from 'react';
import { Phone, Copy } from 'lucide-react';
import { StationeryCornerFiligree, RoyalSectionDivider } from '../art/RoyalOrnaments';
import { Reveal } from '../fx/Reveal';
import { WEDDING_CONFIG } from '../../config/weddingConfig';
import { copyToClipboard } from '../../utils/clipboard';

/**
 * Reusable Couple Contact Cards / Pills
 * Displays Alazar Asdesach & Hirut Betiso with clickable phone links and copy actions.
 */
export function CoupleContacts({ variant = 'card', onShowToast }) {
  const handleCopy = async (person) => {
    const copied = await copyToClipboard(person.phone);
    if (copied) {
      onShowToast?.(`${person.name} (${person.phone}) copied!`);
    } else {
      onShowToast?.(`${person.name}: ${person.phone}`);
    }
  };

  if (variant === 'pills') {
    return (
      <div className="flex flex-wrap items-center justify-center gap-3">
        {WEDDING_CONFIG.contacts.map((person) => (
          <a
            key={person.phone}
            href={person.tel}
            className="inline-flex items-center gap-2 rounded-full border border-[#B89B72]/50 bg-white px-4 py-2 font-sans text-xs text-[#1F1D1B] shadow-sm transition hover:border-[#B89B72] hover:bg-[#FAF8F5]"
          >
            <Phone className="h-3.5 w-3.5 text-[#B89B72]" />
            <span className="font-medium">{person.name}</span>
            <span className="text-[#8E744A] font-semibold tracking-wide">{person.phone}</span>
          </a>
        ))}
      </div>
    );
  }

  return (
    <Reveal variant="card-rise" delay={80} duration={1000}>
      <div className="relative overflow-hidden border border-[#DFD5C0] bg-gradient-to-b from-white via-[#FCFBF8] to-[#F9F4EA] p-4 shadow-[0_14px_36px_rgba(58,44,28,0.06)] sm:p-9">
        <StationeryCornerFiligree sizeClass="h-9 w-9 sm:h-11 sm:w-11" />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-3 border border-[#B89B72]/15 sm:inset-4"
        />

        <div className="relative z-10 text-center">
          <Reveal variant="letterpress" delay={60}>
            <p className="font-sans text-[10px] font-semibold uppercase tracking-[0.28em] text-[#9A7A49]">
              Direct Contact &amp; Assistance &bull; ለመረጃና ለእርዳታ
            </p>
            <h3 className="mt-1 font-serif text-2xl sm:text-[1.75rem] font-light text-[#1F1D1B]">
              Reach Out to Us Anytime
            </h3>
          </Reveal>
          <Reveal variant="divider-expand" delay={140}>
            <RoyalSectionDivider className="mt-2.5" />
          </Reveal>
        </div>

        <div className="relative z-10 mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
          {WEDDING_CONFIG.contacts.map((person, idx) => (
            <Reveal key={person.phone} variant="card-rise" delay={120 + idx * 100}>
              <div
                className="group flex items-center justify-between gap-2.5 border border-[#DFD5C0] bg-white/90 px-3.5 py-3.5 shadow-[0_6px_18px_rgba(58,44,28,0.03)] transition-all duration-500 hover:-translate-y-0.5 hover:border-[#B89B72]/70 hover:shadow-[0_14px_30px_rgba(58,44,28,0.08)] sm:gap-3 sm:px-5 sm:py-4"
              >
                <div className="text-left">
                  <p className="font-sans text-[10px] uppercase tracking-[0.22em] text-[#8E744A]">
                    {person.role}
                  </p>
                  <p className="mt-0.5 font-serif text-lg font-medium text-[#1F1D1B]">
                    {person.name}
                  </p>
                  <a
                    href={person.tel}
                    className="mt-0.5 inline-flex items-center gap-1.5 font-sans text-xs font-semibold tracking-wider text-[#4A5A43] hover:underline"
                  >
                    <Phone className="h-3 w-3 text-[#B89B72]" />
                    {person.phone}
                  </a>
                </div>

                <div className="flex items-center gap-1.5">
                  <a
                    href={person.tel}
                    aria-label={`Call ${person.name}`}
                    className="flex h-8 w-8 items-center justify-center rounded-full border border-[#4A5542] bg-[#5A6650] text-white shadow-sm transition-transform duration-300 group-hover:scale-105 hover:bg-[#495440]"
                  >
                    <Phone className="h-3 w-3" />
                  </a>
                  {onShowToast && (
                    <button
                      type="button"
                      onClick={() => handleCopy(person)}
                      aria-label={`Copy ${person.name}'s phone number`}
                      className="flex h-8 w-8 items-center justify-center rounded-full border border-[#D4C8B4] bg-[#FAF8F5] text-[#8E744A] transition hover:border-[#9A7A49] hover:text-[#1F1D1B]"
                    >
                      <Copy className="h-3 w-3" />
                    </button>
                  )}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </Reveal>
  );
}
