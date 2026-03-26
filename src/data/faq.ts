// ═══ KUMO — FAQ Data ═══

import type { FAQEntry } from './types';

export const faqEntries: FAQEntry[] = [
  {
    question: "Combien coûte un audit SEO en Suisse ?",
    answer: "Chez KUMO, l'audit complet est à CHF 1'200 forfaitaire. Ce prix inclut le crawl technique (31 points de contrôle), l'analyse de 3 concurrents, la recherche de mots-clés, un rapport HTML interactif avec plan d'action sur 90 jours, et une restitution en visioconférence. Le marché suisse propose des audits entre CHF 500 et CHF 3'000 selon la profondeur d'analyse.",
  },
  {
    question: "Quelle différence entre un audit et un accompagnement SEO ?",
    answer: "L'audit identifie les problèmes : c'est un diagnostic complet de votre site. L'accompagnement les résout : corrections techniques, optimisation de contenu, suivi de positionnement. L'audit est livré en 5 jours. L'accompagnement se déroule sur une mission de 90 jours puis un retainer mensuel (CHF 490 monitoring ou CHF 1'290 premium).",
  },
  {
    question: "Pourquoi pas de WordPress ?",
    answer: "Pour un site vitrine de 5 à 8 pages, le sur-mesure offre un meilleur contrôle sur la performance, la sécurité et le poids des pages. Les thèmes WordPress sont conçus pour couvrir tous les cas de figure, ce qui les rend souvent plus lourds que nécessaire. Mon approche : coder exactement ce dont votre site a besoin, rien de plus. Le résultat est généralement plus rapide et plus simple à maintenir sur la durée.",
  },
  {
    question: "Travaillez-vous uniquement dans le canton de Neuchâtel ?",
    answer: "Non. Basé dans le Val-de-Travers, je travaille avec des PME de toute la Suisse romande : Neuchâtel, Lausanne, Genève, Fribourg, La Chaux-de-Fonds, Yverdon. Tous les échanges se font par visioconférence et email, la localisation n'est pas un frein.",
  },
  {
    question: "Que contient exactement le rapport d'audit ?",
    answer: "Un fichier HTML interactif (pas un PDF statique) contenant : score de santé global sur 100, détail des 31 contrôles techniques, analyse PageSpeed mobile et desktop avec Core Web Vitals (LCP, CLS, TBT), comparaison avec 3 concurrents sur 7 métriques, recherche de mots-clés scorés par priorité, et plan d'action structuré sur 90 jours mois par mois.",
  },
  {
    question: "Pourquoi un forfait plutôt qu'un taux horaire ?",
    answer: "Avec un taux horaire, plus un prestataire est lent, plus il gagne. Avec un forfait, vous savez exactement ce que vous payez avant de commencer. Mon expertise technique me permet de livrer un travail de qualité agence en moins de temps. Le forfait récompense cette efficacité.",
  },
];

/** Indices of faqEntries shown in the homepage teaser (0-based) */
export const faqTeaserIndices = [0, 1, 5]; // Coût, Différence audit/accompagnement, Forfait

export const faqTeaserSection = {
  sectionLabel: 'Questions fréquentes',
  heading: 'Ce que mes prospects demandent.',
  allLinkText: 'Voir toutes les questions →',
  allLinkHref: '/faq/',
};
