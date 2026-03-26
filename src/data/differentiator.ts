// ═══ KUMO — Differentiator Data ═══

import type { DiffColumn } from './types';

export const diffSection = {
  label: 'Approche',
  heading: "Ce qui me distingue d'une agence SEO classique.",
};

export const themColumn: DiffColumn = {
  heading: 'Agence classique',
  items: [
    { icon: '&#x2715;', text: 'Rapport PDF générique : « améliorez votre contenu »' },
    { icon: '&#x2715;', text: "Facturation à l'heure : plus c'est long, plus ils gagnent" },
    { icon: '&#x2715;', text: 'Un senior en réunion de vente, un stagiaire sur votre dossier' },
    { icon: '&#x2715;', text: 'Sites basés sur des thèmes surchargés de plugins, lents et fragiles' },
    { icon: '&#x2715;', text: 'Résultats vagues : « votre visibilité a augmenté »' },
  ],
};

export const usColumn: DiffColumn = {
  heading: 'KUMO',
  items: [
    { icon: '&rarr;', text: 'Rapport interactif : page X, balise Y, remplacer par Z' },
    { icon: '&rarr;', text: 'Forfait fixe : vous savez exactement ce que vous payez' },
    { icon: '&rarr;', text: "Un seul interlocuteur du diagnostic à la dernière optimisation" },
    { icon: '&rarr;', text: 'Code sur-mesure, léger, objectif 90+ sur PageSpeed' },
    { icon: '&rarr;', text: "Résultats chiffrés : position 14→5, +230% d'impressions, CTR doublé" },
  ],
};
