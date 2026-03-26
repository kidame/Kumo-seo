// ═══ KUMO — Services Data ═══

import type { ServiceData } from './types';

// ── Short versions (homepage) ──
export const servicesShort: ServiceData[] = [
  {
    number: "01 - DIAGNOSTIC · Offre d'entrée",
    title: 'Audit SEO complet<br>&amp; Santé technique',
    description: "Votre site est passé au crible sur 31 points de contrôle technique : erreurs 404, redirections, balises, contenu dupliqué, performance mobile, et plus.",
    priceHtml: "CHF 1'200.&ndash;",
    priceLabel: 'Forfait diagnostic',
    priceNote: 'Rapport livré sous 5 jours ouvrés',
    ctaText: "Découvrir l'audit SEO complet →",
    ctaHref: '/services/audit-seo/',
  },
  {
    number: '02 - OPTIMISATION',
    title: 'Accompagnement<br>SEO continu',
    description: "Le diagnostic identifie les problèmes. L'accompagnement les résout. Mission 90 jours puis retainer mensuel pour maintenir et amplifier les résultats.",
    priceHtml: 'CHF 490.&ndash; <span style="font-size:0.75rem;color:var(--text-muted)">à</span> 1\'290.&ndash;<span style="font-size:0.75rem;color:var(--text-muted)">/mois</span>',
    priceLabel: 'Deux paliers mensuels',
    priceNote: 'Monitoring ou Premium',
    ctaText: "Voir l'accompagnement SEO →",
    ctaHref: '/services/accompagnement-seo/',
  },
  {
    number: '03 - CRÉATION',
    title: 'Site web<br>sur-mesure',
    description: "Pour les sites vitrines de 5 à 8 pages, je privilégie le code sur-mesure : HTML, CSS et JavaScript natifs, ou React/Astro selon le besoin.",
    priceHtml: 'CHF 3\'000.&ndash; <span style="font-size:0.75rem;color:var(--text-muted)">à</span> 5\'000.&ndash;',
    priceLabel: 'Site vitrine 5-8 pages',
    priceNote: 'Livré sous 4 semaines',
    ctaText: 'Explorer la création web →',
    ctaHref: '/services/creation-site-web/',
  },
];

// ── Full versions (services hub) — same data + details ──
export const servicesFull: ServiceData[] = [
  {
    ...servicesShort[0],
    description: "Votre site est passé au crible sur 31 points de contrôle technique : erreurs 404, redirections, balises title/description/H1, contenu dupliqué, pages orphelines, profondeur de clic, performance mobile, sitemap, robots.txt, schema local, et plus. En parallèle, vos 3 principaux concurrents sont crawlés et comparés sur 7 métriques clés.",
    details: [
      "Analyse technique complète avec scoring de santé pondéré par gravité",
      "Performance PageSpeed mobile & desktop (LCP, CLS, TBT) sur vos pages clés",
      "Intégration Google Search Console : requêtes, positions, anomalies CTR",
      "Analyse de 3 concurrents : crawl, backlinks, catégorisation des pages",
      "Recherche de mots-clés scorés par intention × potentiel × accessibilité",
      "Analyse Google Business Profile (profils locaux)",
      "Rapport HTML interactif + plan d'action 90 jours priorisé",
    ],
    priceNote: 'Rapport livré sous 5 jours ouvrés · Restitution en visioconférence incluse',
  },
  {
    ...servicesShort[1],
    description: "Le diagnostic identifie les problèmes. L'accompagnement les résout. Mission 90 jours avec budget horaire adapté à la complexité de votre site, puis retainer mensuel pour maintenir et amplifier les résultats dans la durée.",
    details: [
      "Mission 90 jours : corrections techniques, optimisation de contenu, maillage interne",
      "Budget calibré sur la complexité réelle (nombre de pages, volume de problèmes)",
      "2 points d'avancement en visioconférence pendant la mission",
      "Suivi de positionnement sur vos mots-clés prioritaires",
      "Rapport de résultats détaillé à 90 jours",
      "Retainer post-mission : reporting mensuel, suivi GSC, optimisations continues",
    ],
    priceNote: 'Monitoring (suivi + alertes) ou Premium (2 actions majeures/mois + reporting interprété)',
  },
  {
    ...servicesShort[2],
    description: "Pour les sites vitrines de 5 à 8 pages, je privilégie le code sur-mesure : HTML, CSS et JavaScript natifs, ou React/Astro selon le besoin. Pas de thème générique ni de constructeur visuel. Le résultat : un site rapide, léger, et optimisé pour le référencement dès la première ligne de code.",
    details: [
      "Design sur-mesure selon votre identité visuelle",
      "Code propre : HTML/CSS/JS natif, React ou Astro selon le besoin",
      "Performance cible 90+ sur Google PageSpeed (mobile & desktop)",
      "SEO technique intégré : balises, structure, schema, sitemap, robots.txt",
      "Responsive mobile-first",
      "Hébergement suisse inclus (serveurs Infomaniak)",
    ],
    priceNote: 'Livré sous 4 semaines · Hébergement à partir de CHF 15.–/mois',
  },
];

// ── Section texts ──
export const servicesHomeSection = {
  label: 'Services',
  headingHtml: 'Trois prestations.<br>Prix fixe, résultats mesurables.',
  intro: "Pas de facturation à l'heure. Chaque prestation est un forfait clair. Vous savez ce que vous payez et ce que vous recevez avant de commencer.",
};

export const servicesHubSection = {
  label: 'Services',
  heading: 'Trois prestations, un objectif : vos résultats.',
  intro: "Pas de facturation à l'heure. Chaque prestation est un forfait clair. Vous savez ce que vous payez et ce que vous recevez avant de commencer.",
  intro2: "Mon approche est simple : mesurer, analyser, corriger. Que vous ayez besoin d'un diagnostic ponctuel, d'un suivi continu ou d'un site web neuf, le prix est fixé à l'avance et le périmètre est clair.",
};
