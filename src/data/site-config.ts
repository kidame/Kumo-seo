// ═══ KUMO — Site Configuration ═══

export const siteConfig = {
  name: 'KUMO',
  nameWithKanji: 'KUMO 蜘蛛',
  alternateName: 'KUMO SEO',
  url: 'https://kumo-seo.ch',
  email: 'contact@kumo-seo.ch',
  telephone: '+41 XX XXX XX XX',
  address: {
    locality: 'Val-de-Travers',
    region: 'Neuchâtel',
    country: 'CH',
  },
  founder: {
    name: 'Thomas Puglisi',
    jobTitle: 'Consultant SEO & Développeur Web',
  },
  areaServed: 'Suisse romande',
  openingHours: 'Mo-Fr 09:00-18:00',
  priceRange: 'CHF 490 - 5000',
  languages: ['fr', 'en'] as const,
};
