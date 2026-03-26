// ═══ KUMO — Navigation, Footer, StickyCTA, ScrollIndicator ═══

import type { NavEntry, FooterColumn } from './types';

export const navEntries: NavEntry[] = [
  {
    label: 'Services',
    href: '/services/',
    title: 'Audit SEO, accompagnement et creation web',
    items: [
      { label: 'Audit SEO', href: '/services/audit-seo/' },
      { label: 'Accompagnement SEO', href: '/services/accompagnement-seo/' },
      { label: 'Creation de site web', href: '/services/creation-site-web/' },
    ],
  },
  { label: 'Le rapport', href: '/rapport/' },
  { label: 'Resultats', href: '/resultats/', title: 'Etude de cas SEO reelle avec donnees' },
  { label: 'FAQ', href: '/faq/' },
  { label: 'A propos', href: '/a-propos/' },
];

export const navCta = {
  text: 'Diagnostic gratuit',
  href: '/contact/',
};

export const footerColumns: FooterColumn[] = [
  {
    heading: 'Services',
    links: [
      { label: 'Audit SEO', href: '/services/audit-seo/' },
      { label: 'Accompagnement SEO', href: '/services/accompagnement-seo/' },
      { label: 'Création de site web', href: '/services/creation-site-web/' },
    ],
  },
  {
    heading: 'Ressources',
    links: [
      { label: 'Le rapport', href: '/rapport/' },
      { label: 'Résultats', href: '/resultats/' },
      { label: 'FAQ', href: '/faq/' },
      { label: 'À propos', href: '/a-propos/' },
      { label: 'Contact', href: '/contact/' },
    ],
  },
  {
    heading: 'Légal',
    links: [
      { label: 'Mentions légales', href: '#' },
      { label: 'CGV', href: '#' },
      { label: 'Politique de confidentialité', href: '#' },
    ],
  },
];

export const footerCopyHtml = '&copy; 2026 &middot; Consultant SEO ind&eacute;pendant &middot; Audit SEO &amp; Cr&eacute;ation de sites web &middot; Neuch&acirc;tel &middot; Suisse romande';

export const stickyCta = {
  text: 'Diagnostic gratuit →',
  href: '/contact/',
};

export const scrollIndicatorText = 'Explorer';
