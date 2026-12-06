import React, { useState, useEffect } from 'react';
import { X, Check, Calendar, Music, Send, Edit3 } from 'lucide-react';
import {
  StationeryCornerFiligree,
  RoyalSectionDivider,
  CrestFlourish
} from '../art/RoyalOrnaments';
import { downloadCalendarInvite } from '../../utils/calendar';
import { WEDDING_CONFIG } from '../../config/weddingConfig';

const RSVP_STORAGE_KEY = 'alazar_hirut_rsvp_v1';

const DEFAULT_FORM = {
  fullName: '',
  guests: '2',
  attending: 'yes',
  events: { ceremony: true, reception: true, melse: true },
  meal: 'Traditional & Continental Mix',
  song: '',
  note: ''
};

const WEEKEND_EVENTS = [
  { key: 'ceremony', label: 'Ceremony' },
  { key: 'reception', label: 'Reception' },
  { key: 'melse', label: 'Melse Brunch' }
];

/**
 * Complete Functional RSVP Modal with Local Persistence & Keyboard Support
 */
export function RsvpModal({ isOpen, onClose, onSuccess, defaultGuestName = '' }) {
  const [form, setForm] = useState(() => ({
    ...DEFAULT_FORM,
    fullName: defaultGuestName || ''
  }));
  const [submitted, setSubmitted] = useState(false);

  // Hydrate saved RSVP on mount
  useEffect(() => {
    try {
      const saved = localStorage.getItem(RSVP_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed?.form) {
          setForm({
            ...DEFAULT_FORM,
            ...parsed.form,
            fullName: parsed.form.fullName || defaultGuestName || ''
          });
          setSubmitted(Boolean(parsed.submitted));
          return;
        }
      }
      if (defaultGuestName) {
        setForm((prev) => (prev.fullName ? prev : { ...prev, fullName: defaultGuestName }));
      }
    } catch {
      // Ignore storage errors
    }
  }, [defaultGuestName]);

  // Close on Escape key
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const toggleEvent = (key) => {
    setForm((prev) => ({
      ...prev,
      events: {
        ...prev.events,
        [key]: !prev.events[key]
      }
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmedName = form.fullName.trim();
    if (!trimmedName) return;

    const updatedForm = { ...form, fullName: trimmedName };
    setForm(updatedForm);
    setSubmitted(true);
    try {
      localStorage.setItem(
        RSVP_STORAGE_KEY,
        JSON.stringify({ form: updatedForm, submitted: true, updatedAt: new Date().toISOString() })
      );
    } catch {
      // Ignore storage quota errors
    }
    if (onSuccess) onSuccess(trimmedName);
  };

  const selectedEventLabels = WEEKEND_EVENTS.filter((ev) => form.events[ev.key]).map((ev) => ev.label);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Wedding RSVP"
      className="backdrop-fade-in fixed inset-0 z-50 flex items-center justify-center bg-[#1F1D1B]/65 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="panel-reveal relative max-h-[90vh] w-full max-w-lg overflow-y-auto border border-[#DFD5C0] bg-gradient-to-b from-white via-[#FCFBF8] to-[#F9F4EA] p-7 shadow-[0_30px_80px_rgba(18,16,14,0.42)] sm:p-10"
      >
        <StationeryCornerFiligree sizeClass="h-9 w-9 sm:h-11 sm:w-11" />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-3 border border-[#B89B72]/18 sm:inset-4"
        />

        <button
          type="button"
          onClick={onClose}
          aria-label="Close RSVP modal"
          className="absolute right-5 top-5 z-20 flex h-9 w-9 items-center justify-center rounded-full border border-[#D4C8B4] bg-white/80 text-[#1F1D1B]/70 transition hover:border-[#9A7A49] hover:bg-[#FAF8F5] hover:text-[#1F1D1B]"
        >
          <X className="h-4 w-4" />
        </button>

        {submitted ? (
          <div className="panel-reveal relative z-10 py-6 text-center">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#6E7B68]/15 text-[#6E7B68]">
              <Check className="h-8 w-8" />
            </div>
            <p className="mt-5 font-sans text-[11px] uppercase tracking-[0.3em] text-[#B89B72]">
              RSVP Confirmed
            </p>
            <h3 className="mt-2 font-serif text-3xl text-[#1F1D1B]">
              Thank You, {form.fullName}
            </h3>
            <p className="mx-auto mt-3 max-w-sm font-sans text-sm leading-relaxed text-[#5C554E]">
              {form.attending === 'yes'
                ? `We are overjoyed that you will celebrate ${WEDDING_CONFIG.couple.names} with us. Save the date to your calendar so you never miss a moment.`
                : 'Thank you for letting us know. You will be deeply missed and warmly held in our hearts on our special day.'}
            </p>

            {form.attending === 'yes' && (
              <div className="mx-auto mt-5 max-w-sm rounded-2xl border border-[#B89B72]/30 bg-white/80 px-4 py-3 text-left font-sans text-xs text-[#5C554E] space-y-1">
                <p>
                  <span className="font-semibold text-[#1F1D1B]">Party:</span> {form.guests}{' '}
                  {Number(form.guests) === 1 ? 'Guest' : 'Guests'} &bull; {form.meal}
                </p>
                {selectedEventLabels.length > 0 && (
                  <p>
                    <span className="font-semibold text-[#1F1D1B]">Events:</span>{' '}
                    {selectedEventLabels.join(', ')}
                  </p>
                )}
              </div>
            )}

            <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
              {form.attending === 'yes' && (
                <button
                  type="button"
                  onClick={downloadCalendarInvite}
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-[#B89B72] bg-white px-5 py-2.5 font-sans text-xs font-medium uppercase tracking-[0.2em] text-[#8B6F42] transition hover:bg-[#F0ECE4]"
                >
                  <Calendar className="h-3.5 w-3.5" />
                  Add to Calendar
                </button>
              )}
              <button
                type="button"
                onClick={onClose}
                className="rounded-full bg-[#6E7B68] px-6 py-2.5 font-sans text-xs font-medium uppercase tracking-[0.2em] text-white transition hover:bg-[#5B6856]"
              >
                Return to Invitation
              </button>
            </div>

            <div className="mt-6 rounded-2xl border border-[#B89B72]/25 bg-[#F0ECE4]/55 px-4 py-3 text-xs text-[#5C554E]">
              <p className="font-sans text-[10px] uppercase tracking-[0.2em] text-[#8E744A]">
                Questions or Updates? Contact Us Directly
              </p>
              <p className="mt-1 font-sans">
                {WEDDING_CONFIG.couple.groomFullName}:{' '}
                <a href={`tel:${WEDDING_CONFIG.couple.groomPhone}`} className="font-semibold text-[#4A5A43] hover:underline">
                  {WEDDING_CONFIG.couple.groomPhone}
                </a>
                {' '}&bull;{' '}
                {WEDDING_CONFIG.couple.brideFullName}:{' '}
                <a href={`tel:${WEDDING_CONFIG.couple.bridePhone}`} className="font-semibold text-[#4A5A43] hover:underline">
                  {WEDDING_CONFIG.couple.bridePhone}
                </a>
              </p>
            </div>

            <button
              type="button"
              onClick={() => setSubmitted(false)}
              className="mt-5 inline-flex items-center gap-1.5 font-sans text-[11px] uppercase tracking-[0.2em] text-[#8A7A68] transition hover:text-[#1F1D1B]"
            >
              <Edit3 className="h-3 w-3" />
              Update RSVP Details
            </button>
          </div>
        ) : (
          <div className="relative z-10">
            <div className="text-center">
              <CrestFlourish className="mx-auto mb-2 h-7 w-32" />
              <p className="font-sans text-[11px] uppercase tracking-[0.32em] text-[#9A7A49]">
                Kindly Reply By {WEDDING_CONFIG.date.rsvpDeadline}
              </p>
              <h3 className="mt-2 font-serif text-3xl text-[#1F1D1B] sm:text-4xl font-light">
                Celebrate With Us
              </h3>
              <RoyalSectionDivider className="mt-3" />
            </div>

            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              <div>
                <label className="block font-sans text-xs uppercase tracking-[0.18em] text-[#5C554E]">
                  Full Name(s) *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g., Dawit & Hanna Tadesse"
                  value={form.fullName}
                  onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                  className="mt-1.5 w-full rounded-xl border border-[#1F1D1B]/15 bg-white px-4 py-3 font-sans text-sm text-[#1F1D1B] outline-none transition focus:border-[#B89B72]"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setForm({ ...form, attending: 'yes' })}
                  className={`rounded-xl border px-3 py-3 font-sans text-xs font-medium transition ${
                    form.attending === 'yes'
                      ? 'border-[#6E7B68] bg-[#6E7B68] text-white shadow-sm'
                      : 'border-[#1F1D1B]/15 bg-white text-[#1F1D1B] hover:border-[#B89B72]'
                  }`}
                >
                  Joyfully Accepts
                </button>
                <button
                  type="button"
                  onClick={() => setForm({ ...form, attending: 'no' })}
                  className={`rounded-xl border px-3 py-3 font-sans text-xs font-medium transition ${
                    form.attending === 'no'
                      ? 'border-[#1F1D1B] bg-[#1F1D1B] text-white shadow-sm'
                      : 'border-[#1F1D1B]/15 bg-white text-[#1F1D1B] hover:border-[#B89B72]'
                  }`}
                >
                  Regretfully Declines
                </button>
              </div>

              {form.attending === 'yes' && (
                <>
                  <div>
                    <label className="block font-sans text-xs uppercase tracking-[0.18em] text-[#5C554E]">
                      Weekend Celebrations Attending
                    </label>
                    <div className="mt-1.5 grid grid-cols-3 gap-2">
                      {WEEKEND_EVENTS.map((ev) => {
                        const active = Boolean(form.events[ev.key]);
                        return (
                          <button
                            key={ev.key}
                            type="button"
                            onClick={() => toggleEvent(ev.key)}
                            className={`rounded-xl border px-2.5 py-2 font-sans text-[11px] font-medium transition ${
                              active
                                ? 'border-[#B89B72] bg-[#F5EDE0] text-[#7A5D31]'
                                : 'border-[#1F1D1B]/12 bg-white text-[#7A6F64] hover:border-[#B89B72]/50'
                            }`}
                          >
                            {ev.label}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <div>
                      <label className="block font-sans text-xs uppercase tracking-[0.18em] text-[#5C554E]">
                        Party Size
                      </label>
                      <select
                        value={form.guests}
                        onChange={(e) => setForm({ ...form, guests: e.target.value })}
                        className="mt-1.5 w-full rounded-xl border border-[#1F1D1B]/15 bg-white px-3.5 py-3 font-sans text-sm text-[#1F1D1B] outline-none focus:border-[#B89B72]"
                      >
                        <option value="1">1 Guest</option>
                        <option value="2">2 Guests</option>
                        <option value="3">3 Guests</option>
                        <option value="4">4 Guests</option>
                      </select>
                    </div>
                    <div>
                      <label className="block font-sans text-xs uppercase tracking-[0.18em] text-[#5C554E]">
                        Meal Preference
                      </label>
                      <select
                        value={form.meal}
                        onChange={(e) => setForm({ ...form, meal: e.target.value })}
                        className="mt-1.5 w-full rounded-xl border border-[#1F1D1B]/15 bg-white px-3.5 py-3 font-sans text-sm text-[#1F1D1B] outline-none focus:border-[#B89B72]"
                      >
                        <option>Traditional &amp; Continental Mix</option>
                        <option>Ethiopian Fasting / Vegan</option>
                        <option>Gluten-Free / Special Dietary</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block font-sans text-xs uppercase tracking-[0.18em] text-[#5C554E]">
                      Dance Floor Song Request
                    </label>
                    <div className="relative mt-1.5">
                      <Music className="pointer-events-none absolute left-3.5 top-3.5 h-4 w-4 text-[#B89B72]" />
                      <input
                        type="text"
                        placeholder="What track gets you dancing?"
                        value={form.song}
                        onChange={(e) => setForm({ ...form, song: e.target.value })}
                        className="w-full rounded-xl border border-[#1F1D1B]/15 bg-white py-3 pl-10 pr-4 font-sans text-sm text-[#1F1D1B] outline-none transition focus:border-[#B89B72]"
                      />
                    </div>
                  </div>
                </>
              )}

              <div>
                <label className="block font-sans text-xs uppercase tracking-[0.18em] text-[#5C554E]">
                  Warm Wishes for {WEDDING_CONFIG.couple.names}
                </label>
                <textarea
                  rows={2}
                  placeholder="Leave a blessing or note..."
                  value={form.note}
                  onChange={(e) => setForm({ ...form, note: e.target.value })}
                  className="mt-1.5 w-full resize-none rounded-xl border border-[#1F1D1B]/15 bg-white px-4 py-2.5 font-sans text-sm text-[#1F1D1B] outline-none transition focus:border-[#B89B72]"
                />
              </div>

              <button
                type="submit"
                className="mt-2 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#6E7B68] py-3.5 font-sans text-xs font-medium uppercase tracking-[0.24em] text-white shadow-md transition hover:bg-[#5B6856]"
              >
                <Send className="h-3.5 w-3.5" />
                Confirm Attendance
              </button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}
