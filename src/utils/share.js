import { WEDDING_CONFIG } from '../config/weddingConfig';

export const PAGE_SLUGS = {
  Home: '/',
  'The Day': '/the-day',
  'Travel & Stay': '/travel-stay',
  'Gallery & Gifts': '/gallery-gifts',
  'Q+A': '/q-a'
};

const SLUG_TO_PAGE = {
  '/': 'Home',
  '/eng': 'Home',
  '/am': 'Home',
  '/home': 'Home',
  '/the-day': 'The Day',
  '/travel': 'Travel & Stay',
  '/travel-stay': 'Travel & Stay',
  '/gallery': 'Gallery & Gifts',
  '/gallery-gifts': 'Gallery & Gifts',
  '/qa': 'Q+A',
  '/q-a': 'Q+A'
};

export const OG_DEFAULT_TITLE = `${WEDDING_CONFIG.couple.names} · Wedding`;
export const OG_DEFAULT_DESCRIPTION = `${WEDDING_CONFIG.couple.names} · ${WEDDING_CONFIG.date.shortDisplay} · ${WEDDING_CONFIG.date.ethiopianDisplay} · ${WEDDING_CONFIG.venue.name}, ${WEDDING_CONFIG.venue.city}`;
export const OG_IMAGE_PATH = '/og-teri.jpg?v=1';

/**
 * Sanitizes guest name query parameters into clean displayable text.
 */
export function normalizeGuestName(rawName = '') {
  return String(rawName)
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, 64);
}

/**
 * Parses initial active page, guest invitation name, and anchor hash from URL.
 */
export function parseInitialInviteState() {
  if (typeof window === 'undefined') {
    return { page: 'Home', guestName: '', openRsvp: false, sectionHash: '' };
  }

  const normalizedPath = window.location.pathname.replace(/\/+$/, '').toLowerCase() || '/';
  const params = new URLSearchParams(window.location.search);
  const rawHash = (window.location.hash || '').toLowerCase();

  const guestName = normalizeGuestName(params.get('guest') || params.get('to') || '');
  const openRsvp = normalizedPath === '/rsvp' || rawHash === '#rsvp';
  const page = SLUG_TO_PAGE[normalizedPath] || 'Home';
  const sectionHash = ['#blessing', '#countdown', '#the-day', '#gallery'].includes(rawHash)
    ? rawHash
    : '';

  return { page, guestName, openRsvp, sectionHash };
}

/**
 * Builds a clean, shareable wedding URL optionally personalized for a guest.
 */
export function buildShareUrl({ guestName = '', page = 'Home' } = {}) {
  if (typeof window === 'undefined') return '/';

  const slug = PAGE_SLUGS[page] || '/';
  const url = new URL(slug, window.location.origin);
  const cleanGuest = normalizeGuestName(guestName);
  if (cleanGuest) {
    url.searchParams.set('guest', cleanGuest);
  }
  return url.toString();
}

/**
 * Synchronizes browser URL path/query cleanly without triggering reloads.
 */
export function syncBrowserUrl(page, guestName = '') {
  if (typeof window === 'undefined' || !window.history?.replaceState) return;
  try {
    const nextUrl = new URL(PAGE_SLUGS[page] || '/', window.location.origin);
    const cleanGuest = normalizeGuestName(guestName);
    if (cleanGuest) {
      nextUrl.searchParams.set('guest', cleanGuest);
    }
    const target = `${nextUrl.pathname}${nextUrl.search}${window.location.hash}`;
    const current = `${window.location.pathname}${window.location.search}${window.location.hash}`;
    if (target !== current) {
      window.history.replaceState(null, '', target);
    }
  } catch {
    // Ignore history errors in restricted contexts
  }
}

/**
 * Dynamically updates document title and client-side Open Graph tags for active view.
 */
export function syncDocumentMeta({ activePage = 'Home', guestName = '' } = {}) {
  if (typeof document === 'undefined') return;

  const cleanGuest = normalizeGuestName(guestName);
  const pagePrefix = activePage !== 'Home' ? `${activePage} · ` : '';
  const guestPrefix = cleanGuest ? `For ${cleanGuest} · ` : '';
  const title = `${guestPrefix}${pagePrefix}${OG_DEFAULT_TITLE}`;
  const description = cleanGuest
    ? `Warmly inviting ${cleanGuest} · ${OG_DEFAULT_DESCRIPTION}`
    : OG_DEFAULT_DESCRIPTION;

  document.title = title;

  const setMeta = (selector, attr, value) => {
    const el = document.querySelector(selector);
    if (el) el.setAttribute(attr, value);
  };

  setMeta('meta[name="description"]', 'content', description);
  setMeta('meta[property="og:title"]', 'content', title);
  setMeta('meta[property="og:description"]', 'content', description);
  setMeta('meta[name="twitter:title"]', 'content', title);
  setMeta('meta[name="twitter:description"]', 'content', description);
}

/**
 * Telegram direct share intent link.
 */
export function getTelegramShareUrl(shareUrl, customText = OG_DEFAULT_DESCRIPTION) {
  const params = new URLSearchParams({
    url: shareUrl,
    text: `${OG_DEFAULT_TITLE}\n${customText}`
  });
  return `https://t.me/share/url?${params.toString()}`;
}

/**
 * WhatsApp direct share intent link.
 */
export function getWhatsAppShareUrl(shareUrl, customText = OG_DEFAULT_DESCRIPTION) {
  const message = `${OG_DEFAULT_TITLE}\n${customText}\n${shareUrl}`;
  return `https://wa.me/?text=${encodeURIComponent(message)}`;
}

/**
 * Triggers download of the static Open Graph wedding photo card.
 */
export function downloadInvitationCard() {
  try {
    const link = document.createElement('a');
    link.href = OG_IMAGE_PATH;
    link.setAttribute('download', 'Alazar-Hirut-Wedding-Invitation.jpg');
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    return true;
  } catch {
    return false;
  }
}
