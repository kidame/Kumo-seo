// ═══ KUMO — Case Study Data ═══

import type { CaseStudyMetric } from './types';

// ── Teaser (homepage) ──
export const caseStudyTeaser = {
  sectionLabel: 'Étude de cas réelle',
  heading: "Extrait anonymisé d'un audit réel",
  introHtml: 'Boutique e-commerce francophone &middot; 100 pages &middot; Profil Shopify. Score de santé mesuré : <strong style="color: var(--accent); font-family: var(--font-mono);">29/100</strong>. 318 problèmes identifiés sur 100 pages.',
  linkText: "Voir l'étude complète →",
  linkHref: '/resultats/',
};

// ── Full (resultats page) ──
export const caseStudyFull = {
  sectionLabel: 'Étude de cas réelle',
  heading: "Extrait anonymisé d'un audit réel",
  intro: "Boutique e-commerce francophone · 100 pages · Profil Shopify. Données brutes issues d'un audit réel réalisé avec ma méthode de diagnostic. Aucune estimation, aucune projection. Uniquement ce que le crawl technique et l'analyse concurrentielle ont révélé.",
  metrics: [
    {
      valueHtml: '29<span class="case-unit">/100</span>',
      label: 'Score de santé',
      detail: '318 problèmes identifiés sur 100 pages en moins de 5 minutes de crawl. Classé « Critique ».',
    },
    {
      valueHtml: '33',
      label: 'Problèmes de balise H1',
      detail: 'Sur 100 pages, un tiers avait des H1 absents ou multiples. Les concurrents : moins de 1 problème en moyenne.',
    },
    {
      valueHtml: '10.7<span class="case-unit">s</span>',
      label: 'LCP mobile',
      detail: 'Temps de chargement du contenu principal. Google recommande moins de 2.5 secondes. Ce site est 4× trop lent.',
    },
    {
      valueHtml: '71',
      label: 'Pages sous-performantes',
      detail: "71 pages sur 100 avec un contenu insuffisant pour se positionner. Mots/page client : 381 vs 1'044 chez les concurrents.",
    },
    {
      valueHtml: '121',
      label: 'Mots-clés analysés',
      detail: '21 opportunités prioritaires identifiées (6 haute priorité + 15 moyenne). 15 mots-clés exclusifs aux concurrents découverts.',
    },
    {
      valueHtml: '3',
      label: 'Concurrents comparés',
      detail: 'Crawl complet de 3 concurrents directs. Comparaison sur 7 métriques : pages, contenu, H1, meta, FAQ, backlinks, domain rank.',
    },
  ] as CaseStudyMetric[],
  footerHtml: 'Ce diagnostic a été livré sous forme de rapport HTML interactif de 25 pages avec plan d\'action sur 90 jours. Exactement ce que chaque client reçoit avec l\'<a href="/services/audit-seo/" style="color:var(--accent);border-bottom:1px solid var(--accent-dark)">audit SEO complet à CHF 1\'200</a>.',
};
