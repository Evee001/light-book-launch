// ─────────────────────────────────────────────────────────────
//  EVENT DETAILS — edit everything about the launch from here.
//  Anything marked TODO is a placeholder waiting for real info.
// ─────────────────────────────────────────────────────────────

export const book = {
  title: 'LIGHT',
  subtitle: 'Finding Your Identity, Purpose & Place in God',
  author: 'Deborah Oladeji',
  authorFull: 'Deborah Oluwatosin Oladeji',
  alias: 'Coach Dee',
  isbn: '978-978-67-0188-2',
  year: 2026,
  slogan: 'Discover. Embrace. Shine.',
  hashtag: '#LIGHTTheBook',
}

export const event = {
  // ISO times in West Africa Time (UTC+1)
  redCarpet: '2026-12-30T13:00:00+01:00',
  start: '2026-12-30T14:00:00+01:00',
  end: '2026-12-30T17:00:00+01:00', // TODO: confirm end time
  dateLong: 'Wednesday, the Thirtieth of December',
  yearWords: 'Two Thousand and Twenty-Six',
  dateShort: '30 · 12 · 2026',
  city: 'Asokoro, Abuja',
  venue: 'Kapital Klub',
  venueAddress: 'Kapital Klub, 3 Gamalabdel Nasser Cl, Asokoro, Abuja',
  mapQuery: 'Kapital Klub, 3 Gamal Abdel Nasser Close, Asokoro, Abuja',
  dressCode: 'Smart casual, with a touch of white',
}

export const programme = [
  { time: '1:00 pm', title: 'Red Carpet', note: 'Arrivals, photographs & the LIGHT photo wall' },
  { time: '2:00 pm', title: 'Main Event', note: 'Welcome, worship & opening prayer' },
  { time: 'TODO: TBC', title: 'Spoken Word & Song Renditions', note: 'Poetry and music inspired by the message of LIGHT' },
  { time: 'TODO: TBC', title: 'Book Presentation', note: 'The story behind LIGHT, told by the author' },
  { time: 'TODO: TBC', title: 'Panel Conversation', note: 'Identity, purpose & faith for a new generation' },
  { time: 'TODO: TBC', title: 'Book Signing & Fellowship', note: 'Meet Coach Dee and get your signed copy' },
]

export const contact = {
  // International format, digits only, for WhatsApp RSVP links. e.g. '2348012345678'
  whatsapp: '2348118662569', // RSVPs go to the contact number below
  phone: '08118662569',
  email: 'doladeji65@gmail.com',
  // Optional: paste a Google Form / Tally / Luma link to use instead of WhatsApp RSVP
  rsvpUrl: '',
}

export const purchase = {
  formats: 'Paperback & e-copy',
  price: '₦5,000',
  note: 'Copies will also be available for purchase and signing at the launch.',
  link: 'https://selar.com/1y774zfo97', // Selar purchase page
}

// Put an mp3 at public/audio/theme.mp3 and the music toggle appears automatically.
export const musicSrc = 'audio/theme.mp3'

// Sponsorship / support for the launch (shown on the Invite and Details pages)
export const sponsorship = {
  bankName: 'FCMB',
  accountName: 'Deborah Oladeji',
  accountNumber: '8661362010',
}
