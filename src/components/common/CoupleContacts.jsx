import React from 'react';
import { Phone, Copy } from 'lucide-react';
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
    <div className="rounded-3xl border border-[#B89B72]/35 bg-white/85 p-6 shadow-[0_16px_40px_rgba(31,29,27,0.05)] sm:p-7">
      <div className="text-center">
        <p className="font-sans text-[10px] font-semibold uppercase tracking-[0.28em] text-[#9A7A49]">
          Direct Contact &amp; Assistance &bull; ለመረጃና ለእርዳታ
        </p>
        <h3 className="mt-1 font-serif text-2xl font-light text-[#1F1D1B]">
          Reach Out to Us Anytime
        </h3>
      </div>

      <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
        {WEDDING_CONFIG.contacts.map((person) => (
          <div
            key={person.phone}
            className="flex items-center justify-between gap-3 rounded-2xl border border-[#B89B72]/25 bg-[#FAF8F5] px-4 py-3.5 transition hover:border-[#B89B72]/60"
          >
            <div className="text-left">
              <p className="font-sans text-[10px] uppercase tracking-[0.2em] text-[#8E744A]">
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
                className="flex h-9 w-9 items-center justify-center rounded-full bg-[#6E7B68] text-white shadow-sm transition hover:bg-[#5B6856]"
              >
                <Phone className="h-3.5 w-3.5" />
              </a>
              {onShowToast && (
                <button
                  type="button"
                  onClick={() => handleCopy(person)}
                  aria-label={`Copy ${person.name}'s phone number`}
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-[#B89B72]/35 bg-white text-[#8E744A] transition hover:border-[#B89B72] hover:text-[#1F1D1B]"
                >
                  <Copy className="h-3.5 w-3.5" />
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
