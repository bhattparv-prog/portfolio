/* =====================================================================
   PARV BHATT PORTFOLIO — EASY DATA CONFIG
   Jab aap Instagram Reel links, Post links, email, ya client names
   bhejna chahein, bas yahan update kar dein. Website apne aap updates
   dikhayegi (counts, cards, filters, aur embeds sab auto-sync hain).
   ===================================================================== */

const SITE_CONFIG = {
  name: 'Parv Bhatt',
  firstName: 'PARV',
  lastName: 'BHATT',
  monogram: 'PB',
  roleShort: 'Video Editor · Graphic Designer',
  taglineSerif: 'turns raw footage & ideas into reels, motion & design',
  headerStatus: 'VIDEO EDITOR · GRAPHIC DESIGNER · AI-READY WORKFLOW',
  metaSubtitle: 'VIDEO EDITING · MOTION GRAPHICS · BRAND & SOCIAL DESIGN',
  experience: '1 YEAR',
  experienceLabel: 'VIDEO & DESIGN EXPERIENCE',
  clientsCount: '7+',
  clientsLabel: 'CLIENTS & CREATOR ACCOUNTS',
  toolsCount: '8+',
  toolsLabel: 'EDITING, DESIGN & AI TOOLS',
  phoneDisplay: '+91 7055391014',
  phoneDial: '+917055391014',
  whatsappNumber: '917055391014', // digits only, with country code
  // Email aur Instagram handle
  email: 'creativebaithak@gmail.com',
  instagramHandle: '@creative__baithak',
  instagramUrl: 'https://www.instagram.com/creative__baithak/',
};

/* ---------------------------------------------------------------------
   FEATURED INSTAGRAM REELS (9:16 Vertical)
   Har item me `url` ke andar Instagram Reel link paste kar dein, e.g.:
   'https://www.instagram.com/reel/XXXXXXXXXXX/'
   --------------------------------------------------------------------- */
const REELS = [
  {
    title: 'Beauty Villa #01',
    tag: '@beautyvilla_by_maahii',
    note: '9:16 Vertical',
    url: 'https://www.instagram.com/reel/DI-1ltnpefw/?knvt=MzRlODBiNWFlZA==&avpt=MzRlODBiNWFlZA==',
  },
  {
    title: 'Beauty Villa #02',
    tag: '@beautyvilla_by_maahii',
    note: '9:16 Vertical',
    url: 'https://www.instagram.com/reel/DI0j9CPJlS9/?fqnt=MzRlODBiNWFlZA==&avpt=MzRlODBiNWFlZA==',
  },
  {
    title: 'Short & Curly Salon',
    tag: '@shortandcurlysalon',
    note: '9:16 Vertical',
    url: 'https://www.instagram.com/reel/DMtzdrqsRri/?gwpx=MzRlODBiNWFlZA==&avpt=MzRlODBiNWFlZA==',
  },
  {
    title: 'Ranjan Mehta #01',
    tag: '@ranjanmehta21',
    note: '9:16 Vertical',
    url: 'https://www.instagram.com/reel/Dd_oNpKvI8o/?gwpx=MzRlODBiNWFlZA==&avpt=MzRlODBiNWFlZA==',
  },
  {
    title: 'Ranjan Mehta #02',
    tag: '@ranjanmehta21',
    note: '9:16 Vertical',
    url: 'https://www.instagram.com/reel/Dgjhj33TDJK/?bqrl=MzRlODBiNWFlZA==&avpt=MzRlODBiNWFlZA==',
  },
  {
    title: 'Legal Window #01',
    tag: '@legalwindow.in',
    note: '9:16 Vertical',
    url: 'https://www.instagram.com/reel/DaI-DqCTi-k/?dmpr=MzRlODBiNWFlZA==&avpt=MzRlODBiNWFlZA==',
  },
  {
    title: 'Legal Window #02',
    tag: '@legalwindow.in',
    note: '9:16 Vertical',
    url: 'https://www.instagram.com/reel/DanfzvDR7xu/?hvrq=MzRlODBiNWFlZA==&avpt=MzRlODBiNWFlZA==',
  },
  {
    title: 'Soul Nakshatra #01',
    tag: '@soulnakshatra',
    note: '9:16 Vertical',
    url: 'https://www.instagram.com/reel/DZ0N_0Gy8fc/?lqvp=MzRlODBiNWFlZA==&avpt=MzRlODBiNWFlZA==',
  },
  {
    title: 'Soul Nakshatra #02',
    tag: '@soulnakshatra',
    note: '9:16 Vertical',
    url: 'https://www.instagram.com/reel/DY40l_DSuSN/?fqnt=MzRlODBiNWFlZA==&avpt=MzRlODBiNWFlZA==',
  },
];

/* ---------------------------------------------------------------------
   CLIENTS & BRANDS (Accounts from Featured Reels)
   categories: 'beauty' | 'creator' | 'brand' | 'wellness'
   --------------------------------------------------------------------- */
const CLIENTS = [
  {
    name: 'Beauty Villa by Maahii',
    handle: '@beautyvilla_by_maahii',
    category: 'beauty',
    scope: 'Beauty & Salon · Reels Editing',
    url: 'https://www.instagram.com/beautyvilla_by_maahii/',
  },
  {
    name: 'Short & Curly Salon',
    handle: '@shortandcurlysalon',
    category: 'beauty',
    scope: 'Hair & Salon · Reels Editing',
    url: 'https://www.instagram.com/shortandcurlysalon/',
  },
  {
    name: 'Ranjan Mehta',
    handle: '@ranjanmehta21',
    category: 'creator',
    scope: 'Creator · Short-Form Reels',
    url: 'https://www.instagram.com/ranjanmehta21/',
  },
  {
    name: 'Legal Window',
    handle: '@legalwindow.in',
    category: 'brand',
    scope: 'Legal & Brand · Reels Editing',
    url: 'https://www.instagram.com/legalwindow.in/',
  },
  {
    name: 'Soul Nakshatra',
    handle: '@soulnakshatra',
    category: 'wellness',
    scope: 'Wellness & Lifestyle · Reels Editing',
    url: 'https://www.instagram.com/soulnakshatra/',
  },
];

/* ---------------------------------------------------------------------
   SPOTLIGHT CARDS (Top 2 Highlighted Collaborations)
   --------------------------------------------------------------------- */
const SPOTLIGHTS = [
  {
    kicker: 'SPOTLIGHT 01 // BEAUTY & SALON',
    headline: 'BEAUTY<br />VILLA',
    handle: '@BEAUTYVILLA_BY_MAAHII',
    title: 'Beauty Villa by Maahii',
    category: 'BEAUTY & SALON',
    desc: 'High-impact beauty & salon Instagram Reels with clean transitions, crisp pacing, and polished visuals.',
    url: 'https://www.instagram.com/beautyvilla_by_maahii/',
    external: true,
  },
  {
    kicker: 'SPOTLIGHT 02 // LEGAL & BRAND',
    headline: 'LEGAL<br />WINDOW',
    handle: '@LEGALWINDOW.IN',
    title: 'Legal Window',
    category: 'BRAND CONTENT',
    desc: 'Sharp, retention-focused Reels and engaging social storytelling designed for brand clarity and reach.',
    url: 'https://www.instagram.com/legalwindow.in/',
    external: true,
  },
];
