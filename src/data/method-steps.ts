// ═══ KUMO — MethodSteps Data ═══

import type { MethodStep } from './types';

export const methodSection = {
  label: 'Méthode',
  headingHtml: 'Pas de magie.<br>De la méthode.',
  intro: "Mon approche est systématique. Je mesure avant d'agir, je priorise avant de corriger, et vous voyez exactement ce qui a changé et ce que ça vous rapporte.",
};

export const methodSteps: MethodStep[] = [
  {
    number: '01',
    kanjiHtml: '&#20998;&#26512; &middot; Analyse',
    title: 'Crawl & Diagnostic',
    description: "Chaque page de votre site est passée en revue : structure, contenu, balises, performance. Votre Google Search Console est intégrée pour croiser ce que Google voit avec la réalité de votre site.",
  },
  {
    number: '02',
    kanjiHtml: '&#28204;&#23450; &middot; Mesure',
    title: 'Concurrence & Marché',
    description: "Vos 3 concurrents directs sont analysés et comparés sur 7 indicateurs clés. Recherche des termes que vos clients tapent sur Google, avec un scoring par priorité. Analyse de votre position sur Google Maps. Identification des recherches que vos concurrents captent et pas vous.",
  },
  {
    number: '03',
    kanjiHtml: '&#20462;&#27491; &middot; Correction',
    title: 'Rapport & Plan 90j',
    description: "Tout est synthétisé dans un rapport HTML interactif. Chaque problème est localisé (quelle page, quel élément) avec sa solution. Le plan d'action sur 90 jours classe chaque intervention par impact et effort pour commencer par ce qui rapporte le plus.",
  },
  {
    number: '04',
    kanjiHtml: '&#26908;&#35388; &middot; Vérification',
    title: 'Exécution & Résultats',
    description: "Si vous choisissez l'accompagnement, j'exécute les corrections moi-même. Suivi mensuel des positions, du trafic, des conversions. Chaque action est validée par ses résultats mesurés. Vous voyez exactement ce qui a changé et pourquoi.",
  },
];
