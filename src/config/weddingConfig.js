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
    time: '2:00 PM EAT',
    ethiopianTime: 'at 8:00 — Ethiopian time (2:00 PM)',
    day: '20',
    month: 'December',
    monthNumber: '12',
    year: '2026',
    rsvpDeadline: 'December 10, 2026'
  },
  venue: {
    name: 'Hawassa Lakefront',
    subTitle: 'Haile Resort Pavilion',
    city: 'Hawassa',
    region: 'Sidama',
    country: 'Ethiopia',
    fullAddress: 'Haile Resort & Lakefront Pavilion, Hawassa, Sidama, Ethiopia',
    googleMapsUrl: 'https://www.google.com/maps/search/?api=1&query=Haile+Resort+Hawassa+Ethiopia',
    appleMapsUrl: 'https://maps.apple.com/?q=Haile+Resort+Hawassa+Ethiopia'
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
