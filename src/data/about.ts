// ═══ KUMO — About Page Data ═══

import type { FactItem } from './types';

export const aboutData = {
  sectionLabel: 'À propos',
  headingHtml: 'Technique par nature.<br>Artisan par conviction.',
  paragraphs: [
    "Je m'appelle Thomas. Plus de 10 ans de développement logiciel et web avant de me spécialiser en référencement. Mon parcours technique me permet de comprendre votre site en profondeur, pas seulement sa surface. Parce que construire un site que personne ne trouve, c'est construire une maison sans porte d'entrée.",
    "Mon approche est technique avant d'être marketing. Je lis le code source, j'analyse les réponses serveur, je décortique les métriques de crawl. Quand je vous dis qu'une page a un problème, je vous montre exactement lequel et exactement comment le corriger.",
    "Basé dans le Val-de-Travers, canton de Neuchâtel. Je travaille avec des PME, artisans et commerçants de toute la Suisse romande. Un seul interlocuteur, du premier appel à la dernière optimisation.",
  ],
  stackHeading: 'Compétences techniques',
  stackTags: [
    'HTML / CSS / JS',
    'React',
    'Astro',
    'Python',
    'C#',
    'SEO technique',
    'Google Search Console',
    'PageSpeed Insights',
    'DataForSEO',
  ],
  factsHeading: 'En bref',
  facts: [
    { key: 'Localisation', value: 'Val-de-Travers, Neuchâtel' },
    { key: 'Statut', value: 'Indépendant · Raison individuelle' },
    { key: 'Langues', value: 'Français · Anglais' },
    { key: 'Spécialité', value: 'SEO technique & sites web sur-mesure' },
    { key: 'Tarification', value: "Forfait uniquement, jamais à l'heure" },
    { key: 'Hébergement', value: 'Serveurs suisses (Infomaniak)' },
    { key: 'Sites web', value: 'Code sur-mesure, pas de WordPress' },
  ] as FactItem[],
};
