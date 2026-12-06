import React, { useState, useEffect } from 'react';
import {
  X,
  Copy,
  Check,
  Send,
  MessageCircle,
  Share2,
  Download,
  Calendar,
  Sparkles,
  UserCheck
} from 'lucide-react';
import { StationeryCornerFiligree, RoyalSectionDivider } from '../art/RoyalOrnaments';
import { copyToClipboard } from '../../utils/clipboard';
import { downloadCalendarInvite } from '../../utils/calendar';
import {
  OG_DEFAULT_TITLE,
  OG_DEFAULT_DESCRIPTION,
  OG_IMAGE_PATH,
  buildShareUrl,
  normalizeGuestName,
  getTelegramShareUrl,
  getWhatsAppShareUrl,
  downloadInvitationCard
} from '../../utils/share';

/**
 * Luxury Open Graph Share Studio Modal
 * Shows a live Telegram/WhatsApp link-preview card, personalized guest URL generator,
 * and one-tap platform share + downloadable invitation card actions.
 */
export function ShareModal({ isOpen, onClose, initialGuestName = '', onShowToast }) {
  const [guestInput, setGuestInput] = useState(initialGuestName);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setGuestInput(initialGuestName);
  }, [initialGuestName, isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const cleanGuest = normalizeGuestName(guestInput);
  const shareUrl = buildShareUrl({ guestName: cleanGuest, page: 'Home' });
  const hostname =
    typeof window !== 'undefined' ? window.location.host : 'alazar-hirut.vercel.app';
  const previewTitle = cleanGuest ? `For ${cleanGuest} · ${OG_DEFAULT_TITLE}` : OG_DEFAULT_TITLE;
  const previewDescription = cleanGuest
    ? `Warmly inviting ${cleanGuest} · ${OG_DEFAULT_DESCRIPTION}`
    : OG_DEFAULT_DESCRIPTION;

  const handleCopy = async () => {
    const ok = await copyToClipboard(shareUrl);
    if (ok) {
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
      if (onShowToast) {
        onShowToast(
          cleanGuest
            ? `Personalized link for ${cleanGuest} copied!`
            : 'Wedding invitation link copied!'
        );
      }
    } else if (onShowToast) {
      onShowToast('Unable to copy link automatically.');
    }
  };

  const handleNativeShare = async () => {
    if (typeof navigator !== 'undefined' && navigator.share) {
      try {
        await navigator.share({
          title: previewTitle,
          text: previewDescription,
          url: shareUrl
        });
        return;
      } catch (err) {
        if (err && err.name === 'AbortError') return;
      }
    }
    await handleCopy();
  };

  const handleDownloadCard = () => {
    const ok = downloadInvitationCard();
    if (onShowToast) {
      onShowToast(
        ok ? 'Invitation photo card saved (Alazar-Hirut-Wedding-Invitation.jpg).' : 'Download failed.'
      );
    }
  };

  const handleDownloadIcs = () => {
    const ok = downloadCalendarInvite();
    if (onShowToast) {
      onShowToast(ok ? 'Wedding date saved to your calendar (.ics).' : 'Calendar export failed.');
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Share Wedding Invitation"
      className="backdrop-fade-in fixed inset-0 z-50 flex items-center justify-center bg-[#1F1D1B]/70 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="panel-reveal relative max-h-[92vh] w-full max-w-xl overflow-y-auto border border-[#DFD5C0] bg-gradient-to-b from-white via-[#FCFBF8] to-[#F8F2E7] p-6 shadow-[0_30px_80px_rgba(18,16,14,0.48)] sm:p-9"
      >
        <StationeryCornerFiligree sizeClass="h-9 w-9 sm:h-11 sm:w-11" />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-3 border border-[#B89B72]/20 sm:inset-4"
        />

        <button
          type="button"
          onClick={onClose}
          aria-label="Close Share modal"
          className="absolute right-5 top-5 z-20 flex h-9 w-9 items-center justify-center rounded-full border border-[#D4C8B4] bg-white/85 text-[#1F1D1B]/70 transition hover:border-[#9A7A49] hover:bg-[#FAF8F5] hover:text-[#1F1D1B]"
        >
          <X className="h-4 w-4" />
        </button>

        <div className="relative z-10">
          {/* Header */}
          <div className="text-center">
            <p className="inline-flex items-center gap-1.5 font-sans text-[10px] font-semibold uppercase tracking-[0.34em] text-[#9A7A49]">
              <Sparkles className="h-3 w-3 text-[#B89B72]" />
              Open Graph Share Card
            </p>
            <h3 className="mt-2 font-serif text-2xl sm:text-3xl font-light text-[#1F1D1B]">
              Share Our Wedding Link
            </h3>
            <p className="mt-1 font-serif text-xs sm:text-sm text-[#6B6259]">
              የሰርጋችንን መጋበዣ ሊንክ ለወዳጅ ዘመድዎ ያጋሩ
            </p>
            <RoyalSectionDivider className="my-3.5" />
          </div>

          {/* Live Social Link-Preview Card (Telegram / WhatsApp style) */}
          <div className="mx-auto max-w-md rounded-xl border border-[#2C3A33] bg-[#18221D] p-3.5 text-left text-white shadow-[0_14px_34px_rgba(24,34,29,0.28)]">
            <p className="truncate font-sans text-[11px] text-[#7BB8E6] underline decoration-[#7BB8E6]/40">
              {shareUrl}
            </p>

            <div className="mt-2 border-l-[3px] border-[#66BA6E] pl-3">
              <p className="font-sans text-[11px] font-semibold text-[#66BA6E]">{hostname}</p>
              <p className="mt-0.5 font-sans text-xs font-bold leading-snug text-white">
                {previewTitle}
              </p>
              <p className="mt-0.5 font-sans text-[11px] leading-snug text-[#DDE5DF]">
                {previewDescription}
              </p>

              <div className="mt-2.5 overflow-hidden rounded-lg border border-white/10 bg-[#121916]">
                <img
                  src={OG_IMAGE_PATH}
                  alt="Open Graph link preview of Alazar and Hirut"
                  className="mx-auto max-h-56 w-full object-cover object-top"
                />
              </div>
            </div>
          </div>

          {/* Personalized Guest Name Field */}
          <div className="mt-5">
            <label
              htmlFor="share-guest-name"
              className="flex items-center justify-between font-sans text-[10px] font-medium uppercase tracking-[0.22em] text-[#6B6259]"
            >
              <span className="inline-flex items-center gap-1.5">
                <UserCheck className="h-3.5 w-3.5 text-[#9A7A49]" />
                Personalize For Guest / Family (Optional)
              </span>
              {cleanGuest && (
                <button
                  type="button"
                  onClick={() => setGuestInput('')}
                  className="text-[10px] uppercase tracking-[0.16em] text-[#9A7A49] underline hover:text-[#1F1D1B]"
                >
                  Clear
                </button>
              )}
            </label>
            <input
              id="share-guest-name"
              type="text"
              value={guestInput}
              onChange={(e) => setGuestInput(e.target.value)}
              placeholder="e.g. Selamawit & Family or አቶ በቀለ"
              maxLength={64}
              className="mt-1.5 w-full rounded-lg border border-[#D8CCB7] bg-white px-3.5 py-2.5 font-sans text-sm text-[#1F1D1B] placeholder:text-[#A49A8E] focus:border-[#9A7A49] focus:outline-none focus:ring-1 focus:ring-[#B89B72]"
            />
          </div>

          {/* Copy URL Bar */}
          <div className="mt-3 flex items-center gap-2 rounded-lg border border-[#DFD5C0] bg-[#FAF6EE] p-1.5 pl-3">
            <span className="min-w-0 flex-1 truncate font-sans text-xs text-[#4E4740]">
              {shareUrl}
            </span>
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex shrink-0 items-center gap-1.5 rounded-md bg-[#1F1D1B] px-3 py-2 font-sans text-[10px] font-medium uppercase tracking-[0.18em] text-[#F5ECD9] transition hover:bg-[#35312D]"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5 text-[#9BD18B]" />
                  Copied
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5 text-[#D4B47C]" />
                  Copy Link
                </>
              )}
            </button>
          </div>

          {/* Primary Platform Share Grid */}
          <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-3">
            <a
              href={getTelegramShareUrl(shareUrl, previewDescription)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-lg border border-[#229ED9]/35 bg-[#229ED9]/10 px-3 py-2.5 font-sans text-[11px] font-semibold uppercase tracking-[0.14em] text-[#146C96] transition hover:bg-[#229ED9]/18"
            >
              <Send className="h-3.5 w-3.5" />
              Telegram
            </a>

            <a
              href={getWhatsAppShareUrl(shareUrl, previewDescription)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-lg border border-[#25D366]/40 bg-[#25D366]/10 px-3 py-2.5 font-sans text-[11px] font-semibold uppercase tracking-[0.14em] text-[#17783C] transition hover:bg-[#25D366]/18"
            >
              <MessageCircle className="h-3.5 w-3.5" />
              WhatsApp
            </a>

            <button
              type="button"
              onClick={handleNativeShare}
              className="inline-flex items-center justify-center gap-2 rounded-lg border border-[#B89B72]/50 bg-[#B89B72]/12 px-3 py-2.5 font-sans text-[11px] font-semibold uppercase tracking-[0.14em] text-[#6B5330] transition hover:bg-[#B89B72]/22"
            >
              <Share2 className="h-3.5 w-3.5" />
              More Apps
            </button>
          </div>

          {/* Secondary Utility Row: Download Photo Card & Save Calendar */}
          <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
            <button
              type="button"
              onClick={handleDownloadCard}
              className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-[#D4C8B4] bg-white px-3 py-2 font-sans text-[10px] font-medium uppercase tracking-[0.18em] text-[#4E4740] transition hover:border-[#9A7A49] hover:text-[#1F1D1B]"
            >
              <Download className="h-3.5 w-3.5 text-[#9A7A49]" />
              Save Photo Card (.JPG)
            </button>

            <button
              type="button"
              onClick={handleDownloadIcs}
              className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-[#D4C8B4] bg-white px-3 py-2 font-sans text-[10px] font-medium uppercase tracking-[0.18em] text-[#4E4740] transition hover:border-[#9A7A49] hover:text-[#1F1D1B]"
            >
              <Calendar className="h-3.5 w-3.5 text-[#9A7A49]" />
              Add To Calendar (.ICS)
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
