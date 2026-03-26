// ═══ KUMO — Rapport (del-cards shared between rapport.astro & audit-seo.astro) ═══

export interface DelCard {
  heading: string;
  items: string[];
}

export const rapportDelCards: DelCard[] = [
  {
    heading: 'Audit technique : 31 contrôles',
    items: [
      'Erreurs 404 et redirections 301 avec pages sources',
      'Problèmes de canonicalisation',
      'Balises title manquantes, trop longues ou dupliquées',
      'Meta descriptions manquantes ou dupliquées',
      'Balises H1 absentes ou multiples',
      'Contenu mince (pages sous le seuil de mots)',
      'Contenu obsolète (dates périmées dans les balises)',
      'Lisibilité du contenu (score Flesch-Kincaid)',
      'Pages orphelines et maillage interne insuffisant',
      'Profondeur de clic excessive',
      'HTML surdimensionné',
      'Sitemap et robots.txt : présence et configuration',
      'Schema local, pages service/ville, FAQ, CTA téléphone/formulaire',
    ],
  },
  {
    heading: 'Performance & Search Console',
    items: [
      'Score PageSpeed mobile & desktop sur vos pages clés',
      'Métriques Core Web Vitals : LCP, CLS, TBT',
      'Pages sous-performantes identifiées via GSC (clics, impressions, CTR)',
      'Top 100 requêtes de recherche de votre site',
      'Anomalies de CTR par position (vous êtes visible mais pas cliqué)',
      'Score de santé global sur 100 avec pondération par gravité',
    ],
  },
  {
    heading: 'Analyse concurrentielle',
    items: [
      'Crawl de 3 concurrents : nombre de pages, mots/page, problèmes H1',
      'Catégorisation des pages concurrentes (service, produit, blog, FAQ…)',
      'Comparaison de backlinks : domaines référents et domain rank',
      'Position Google Maps et fiche GBP (profils locaux)',
      'Tableau comparatif sur 7 métriques avec avantages/désavantages',
      'Synthèse stratégique : forces concurrentes et opportunités client',
    ],
  },
  {
    heading: "Mots-clés & Plan d'action",
    items: [
      'Recherche de mots-clés avec volumes de recherche',
      'Scoring par intention commerciale × potentiel de trafic × accessibilité',
      'Classification en 3 priorités (haute, moyenne, surveillance)',
      'Analyse croisée : mots-clés exclusifs aux concurrents (opportunités)',
      "Plan d'action structuré sur 90 jours, mois par mois",
      'Chaque action priorisée par impact et effort',
    ],
  },
];
