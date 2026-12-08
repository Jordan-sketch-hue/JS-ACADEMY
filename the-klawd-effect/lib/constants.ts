export const BRAND = {
  name: 'The Klawd Effect',
  tagline: 'Nail Art, With Intention.',
  location: 'Montego Bay, Jamaica',
  acuityUrl: process.env.NEXT_PUBLIC_ACUITY_URL ?? 'https://theklawdeffect.as.me',
  instagram: 'https://instagram.com/theklawdeffect',
  phone: '[TO CONFIRM]',
  email: '[TO CONFIRM]',
}

export const PALETTE = {
  porcelain: '#F8F5F0',
  warmIvory: '#EEE8DF',
  softNude: '#D8C1B2',
  mutedBlush: '#C99D9D',
  roseBronze: '#A77C70',
  espresso: '#302522',
  softCharcoal: '#514844',
}

export const SERVICES = [
  {
    slug: 'gel-x',
    name: 'Gel-X',
    tagline: 'Soft flex. Lasting colour.',
    color: '#D8C1B2',
  },
  {
    slug: 'biab',
    name: 'BIAB',
    tagline: 'Builder in a bottle.',
    color: '#C99D9D',
  },
  {
    slug: 'polygel',
    name: 'Polygel',
    tagline: 'Sculpted precision.',
    color: '#A77C70',
  },
]

export const NAV_LINKS = [
  { href: '/', label: 'Home' },
  { href: '/the-nail-edit', label: 'The Nail Edit' },
  { href: '/services', label: 'Services' },
  { href: '/about', label: 'About' },
  { href: '/policies', label: 'Policies & Prep' },
  { href: '/contact', label: 'Contact' },
]
