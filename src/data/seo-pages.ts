// ═══ KUMO — SEO Data per Page (title, description, canonical, breadcrumbs, hero, jsonLd) ═══

import type { PageSeo, BreadcrumbEntry } from './types';
import { siteConfig } from './site-config';
import { faqEntries } from './faq';

const SITE = siteConfig.url;

// ── JSON-LD builders ──

export function buildProfessionalServiceSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    name: 'KUMO — Audit SEO & Création Web',
    alternateName: siteConfig.alternateName,
    url: siteConfig.url,
    description: 'Audit SEO technique, accompagnement SEO continu et création de sites web sur-mesure pour PME de Suisse romande.',
    areaServed: {
      '@type': 'AdministrativeArea',
      name: siteConfig.areaServed,
    },
    address: {
      '@type': 'PostalAddress',
      addressLocality: siteConfig.address.locality,
      addressRegion: siteConfig.address.region,
      addressCountry: siteConfig.address.country,
    },
    founder: {
      '@type': 'Person',
      name: siteConfig.founder.name,
      jobTitle: siteConfig.founder.jobTitle,
    },
    priceRange: siteConfig.priceRange,
    openingHours: siteConfig.openingHours,
    telephone: siteConfig.telephone,
    email: siteConfig.email,
    knowsLanguage: [...siteConfig.languages],
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Services SEO & Web',
      itemListElement: [
        {
          '@type': 'Offer',
          name: 'Audit SEO complet',
          description: "Crawl technique, analyse concurrentielle, recherche de mots-clés, rapport interactif avec plan d'action 90 jours.",
          price: '1200',
          priceCurrency: 'CHF',
        },
        {
          '@type': 'Offer',
          name: 'Accompagnement SEO continu — Monitoring',
          description: 'Suivi mensuel, reporting, alertes GSC, suivi de positionnement.',
          price: '490',
          priceCurrency: 'CHF',
        },
        {
          '@type': 'Offer',
          name: 'Création de site web sur-mesure',
          description: 'Site vitrine 5-8 pages, code sur-mesure, SEO intégré, hébergement suisse.',
          price: '3000',
          priceCurrency: 'CHF',
        },
      ],
    },
  };
}

export function buildFaqSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqEntries.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  };
}

// ── Page SEO configs ──

export const pages = {
  home: {
    title: 'KUMO — Audit SEO & Création Web sur-mesure (Neuchâtel, Suisse romande)',
    description: "Audit SEO technique à Neuchâtel — 31 points de contrôle, rapport interactif, plan d'action 90 jours. Création de sites web sur-mesure et accompagnement SEO continu. Forfait fixe pour PME de Suisse romande.",
    canonical: `${SITE}/`,
    hero: {
      tagline: 'Diagnostic SEO · Neuchâtel, Suisse',
      title: 'Plus de visibilité Google.<br>Plus de clients. <em>Moins de hasard.</em>',
      subtitle: "J'identifie ce qui bloque votre visibilité sur Google et je le transforme en plan d'action concret. Diagnostic complet (technique, contenu, concurrence) et plan détaillé sur 90 jours, prêt à appliquer en interne ou à me confier pour la mise en oeuvre. Un site sain, c'est un site que Google montre à vos futurs clients. Pour les PME, artisans et commerçants de Suisse romande.",
      ctaPrimary: { text: 'Demander un diagnostic SEO gratuit →', href: '/contact/' },
      ctaSecondary: { text: 'Comment ça marche', href: '/#methode' },
      showScrollIndicator: true,
    },
    ctaSection: {
      label: 'Premier pas',
      headingHtml: 'Un appel de 15 minutes.<br>Je vous dis ce qui ne va pas.',
      description: "Premier diagnostic gratuit par téléphone. Je regarde votre site en direct et vous montre les 3 problèmes les plus urgents à corriger.",
      ctaText: 'Réserver un appel diagnostic →',
      ctaHref: '/contact/',
    },
  } as PageSeo & { ctaSection: Record<string, string> },

  faq: {
    title: 'FAQ — Audit SEO, Création de site, Tarifs | KUMO',
    description: "Réponses aux questions courantes : coût d'un audit SEO en Suisse, différence audit vs accompagnement, pourquoi le code sur-mesure, zone d'intervention.",
    canonical: `${SITE}/faq/`,
    breadcrumbs: [
      { name: 'Accueil', url: `${SITE}/` },
      { name: 'FAQ', url: `${SITE}/faq/` },
    ],
  } as PageSeo,

  contact: {
    title: 'Contact — Diagnostic SEO gratuit (Neuchâtel, Suisse romande) | KUMO',
    description: 'Diagnostic SEO gratuit en 15 minutes. Décrivez votre site, je vous réponds sous 24h avec une première analyse. Consultant SEO Neuchâtel.',
    canonical: `${SITE}/contact/`,
    breadcrumbs: [
      { name: 'Accueil', url: `${SITE}/` },
      { name: 'Contact', url: `${SITE}/contact/` },
    ],
  } as PageSeo,

  aPropos: {
    title: 'À propos — Thomas Puglisi, Consultant SEO & Développeur Web | KUMO',
    description: 'Thomas Puglisi, consultant SEO indépendant à Neuchâtel. Compétences en développement web et SEO technique pour PME de Suisse romande.',
    canonical: `${SITE}/a-propos/`,
    breadcrumbs: [
      { name: 'Accueil', url: `${SITE}/` },
      { name: 'À propos', url: `${SITE}/a-propos/` },
    ],
  } as PageSeo,

  rapport: {
    title: "Rapport d'audit SEO interactif — KUMO",
    description: "Rapport d'audit SEO interactif (31 vérifications, performance, concurrents, mots-clés) et plan d'action 90 jours. Pas un PDF statique.",
    canonical: `${SITE}/rapport/`,
    breadcrumbs: [
      { name: 'Accueil', url: `${SITE}/` },
      { name: 'Le rapport', url: `${SITE}/rapport/` },
    ],
  } as PageSeo,

  resultats: {
    title: 'Résultats réels — Étude de cas SEO — KUMO',
    description: "Résultats d'un audit SEO complet sur un site e-commerce de 100 pages : score santé, problèmes identifiés, mots-clés analysés. Données brutes, pas des projections.",
    canonical: `${SITE}/resultats/`,
    breadcrumbs: [
      { name: 'Accueil', url: `${SITE}/` },
      { name: 'Résultats', url: `${SITE}/resultats/` },
    ],
  } as PageSeo,

  servicesHub: {
    title: 'Nos services — Audit SEO, Accompagnement & Création Web | KUMO',
    description: 'Diagnostic SEO complet, suivi continu ou création de site sur-mesure. Forfaits clairs, résultats mesurables. Consultant SEO indépendant à Neuchâtel.',
    canonical: `${SITE}/services/`,
    breadcrumbs: [
      { name: 'Accueil', url: `${SITE}/` },
      { name: 'Services', url: `${SITE}/services/` },
    ],
  } as PageSeo,

  auditSeo: {
    title: 'Audit SEO complet & Santé technique (Neuchâtel) — KUMO',
    description: "Audit SEO technique (31 points de contrôle) avec rapport interactif et plan d'action 90 jours. Analyse du site et de 3 concurrents. Forfait CHF 1'200 tout inclus.",
    canonical: `${SITE}/services/audit-seo/`,
    breadcrumbs: [
      { name: 'Accueil', url: `${SITE}/` },
      { name: 'Services', url: `${SITE}/services/` },
      { name: 'Audit SEO', url: `${SITE}/services/audit-seo/` },
    ],
    hero: {
      tagline: 'Service · Diagnostic SEO',
      title: 'Audit SEO complet<br>&amp; santé technique',
      subtitle: "Votre site est passé au crible sur 31 points de contrôle technique. Vos 3 principaux concurrents sont crawlés et comparés. Vous recevez un rapport HTML interactif avec un plan d'action sur 90 jours.",
      ctaPrimary: { text: 'Demander un diagnostic gratuit →', href: '/contact/' },
      ctaSecondary: { text: 'Voir un exemple de rapport', href: '/rapport/' },
    },
  } as PageSeo,

  accompagnementSeo: {
    title: 'Accompagnement SEO continu (Suivi mensuel) — KUMO',
    description: "Suivi mensuel de votre référencement : corrections techniques, création de contenu, reporting. Forfaits mensuels fixes (CHF 490 à 1'290). Suisse romande.",
    canonical: `${SITE}/services/accompagnement-seo/`,
    breadcrumbs: [
      { name: 'Accueil', url: `${SITE}/` },
      { name: 'Services', url: `${SITE}/services/` },
      { name: 'Accompagnement SEO', url: `${SITE}/services/accompagnement-seo/` },
    ],
    hero: {
      tagline: 'Service · Optimisation continue',
      title: 'Accompagnement<br>SEO continu',
      subtitle: "Le diagnostic identifie les problèmes. L'accompagnement les résout. Mission 90 jours avec budget adapté à la complexité de votre site, puis retainer mensuel.",
      ctaPrimary: { text: 'Demander un diagnostic gratuit →', href: '/contact/' },
      ctaSecondary: { text: "Voir l'audit SEO (prérequis)", href: '/services/audit-seo/' },
    },
  } as PageSeo,

  creationSiteWeb: {
    title: 'Création de site web sur-mesure — KUMO',
    description: "Site vitrine 5-8 pages, code propre (HTML/CSS/JS natif, React ou Astro), SEO intégré dès la conception. Hébergement suisse Infomaniak inclus. Dès CHF 3'000.",
    canonical: `${SITE}/services/creation-site-web/`,
    breadcrumbs: [
      { name: 'Accueil', url: `${SITE}/` },
      { name: 'Services', url: `${SITE}/services/` },
      { name: 'Création de site web', url: `${SITE}/services/creation-site-web/` },
    ],
    hero: {
      tagline: 'Service · Création web',
      title: 'Création de site web<br>sur-mesure',
      subtitle: "Pour les sites vitrines de 5 à 8 pages, je privilégie le code sur-mesure. Pas de thème générique ni de constructeur visuel. Le résultat : un site rapide, léger, et optimisé pour le référencement dès la première ligne de code.",
      ctaPrimary: { text: 'Demander un devis →', href: '/contact/' },
    },
  } as PageSeo,
};
