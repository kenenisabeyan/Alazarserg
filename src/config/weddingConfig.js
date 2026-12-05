/**
 * Alazar & Hirut — Global Wedding Configuration
 * Centralized source of truth for dates, location, contacts, and calendar.
 */
export const WEDDING_CONFIG = {
  couple: {
    names: 'Alazar & Hirut',
    fullNames: 'Alazar Asdesach & Hirut Betiso',
    groom: 'Alazar',
    groomFullName: 'Alazar Asdesach',
    groomPhone: '0916065045',
    bride: 'Hirut',
    brideFullName: 'Hirut Betiso',
    bridePhone: '0968656875',
    monogram: 'A&H',
    tagline: 'A Celebration of Love, Heritage & Forever'
  },
  contacts: [
    {
      name: 'Alazar Asdesach',
      role: 'The Groom • ሙሽራው',
      phone: '0916065045',
      tel: 'tel:0916065045',
    },
    {
      name: 'Hirut Betiso',
      role: 'The Bride • ሙሽሪት',
      phone: '0968656875',
      tel: 'tel:0968656875',
    }
  ],
  date: {
    iso: '2026-12-20T14:00:00+03:00', // UTC+3 East Africa Time (ታህሳስ 11 ቀን 2019 ዓ.ም)
    weekday: 'Sunday',
    display: 'December 20, 2026',
    shortDisplay: '20 December 2026',
    ethiopianDisplay: 'ታህሳስ 11 ቀን 2019 ዓ.ም',
    time: '3:00 PM EAT (Villa Alpha Ceremony)',
    ethiopianTime: 'at 8:00 — Ethiopian time (2:00 PM)',
    day: '20',
    month: 'December',
    monthNumber: '12',
    year: '2026',
    rsvpDeadline: 'December 10, 2026'
  },
  hosts: {
    titleAm: 'ጠሪዎች',
    titleEn: 'Hosted With Love By',
    fatherAm: 'አቶ አስደሳች ቱማቻ',
    motherAm: 'ወ/ሮ ሳቅች ጀምበራ',
    parentsEn: 'Mr. Asdesach Tumacha & Mrs. Sakich Jembera',
  },
  scriptureCard: {
    amharic: 'ይህች ከእግዚአብሔር ዘንድ ሆነች÷ ለዓይናችንም ድንቅ ናት።',
    referenceAm: 'መዝሙረ ዳዊት 118:23',
    english: '“This is the LORD’s doing; it is marvelous in our eyes.” — Psalm 118:23',
  },
  venue: {
    name: 'Villa Alpha International Hotel',
    subTitle: 'ቪላ አልፋ ኢንተርናሽናል ሆቴል',
    city: 'Hawassa',
    subcity: 'Haik Dar Subcity',
    region: 'Sidama',
    country: 'Ethiopia',
    fullAddress: 'Villa Alpha International Hotel, Haik Dar Subcity, Hawassa, Sidama, Ethiopia',
    googleMapsUrl: 'https://maps.app.goo.gl/ZQEZSsEKy4EHbFXS8?g_st=ac',
    googleMapsEmbedUrl:
      'https://maps.google.com/maps?q=Villa+Alpha+International+Hotel+Hawassa,+Ethiopia&t=&z=16&ie=UTF8&iwloc=&output=embed',
    appleMapsUrl: 'https://maps.apple.com/?q=Villa+Alpha+International+Hotel+Hawassa+Ethiopia'
  },
  palette: {
    alabaster: '#FAF8F5',
    linen: '#F0ECE4',
    espresso: '#1F1D1B',
    champagneGold: '#B89B72',
    richGold: '#D4B47C',
    oliveSage: '#6E7B68'
  }
};
