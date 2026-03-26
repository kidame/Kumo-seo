# KUMO — Brief de Migration Multi-Pages (V2 finale)

> **Pour** : Cursor / Claude Code
> **Stack** : Astro (SSG)
> **Date** : 2026-03-12

---

## 0. Sources de vérité (priorité en cas de conflit)

1. **Ce brief** — architecture, SEO, structure, rules → autorité absolue
2. **kumo-seo-v6.html** — design system, CSS, composants, contenu validé → source du code
3. **Analyseconcurentweb.md** — stratégie concurrentielle → référence marketing
4. **Brief_strategique_SEO_et_design_pour_KUMO.md** — SEO/UX additionnel → référence complémentaire

En cas de conflit entre fichiers, ce brief gagne.

---

## 1. Règles absolues — NE PAS VIOLER

### Design system immuable
- Palette : `#0a0a0c`, `#111114`, `#1a1a1f`, `#c43e3e`, `#c9a84c`, `#e8e6e3`
- Typographies : `DM Sans` (body), `Space Mono` (mono/titres tech), `Noto Sans JP` (kanji)
- Animations : `heroReveal`, `scrollPulse`, `menuSlide`, `fadeIn`, classe `.reveal` avec IntersectionObserver
- Composants : service-card, case-card, faq-item, metrics-grid, reassurance-bar, scroll-indicator, sticky-cta
- Style des boutons : `.btn-primary` (rouge) et `.btn-secondary` (bordure)
- Toile d'araignée SVG dans le hero — conserver exactement l'implémentation `hero::after` de la V6, la migrer sans redesign
- Nav shrink on scroll (logique JS dans `Nav.astro`, pas dans un script global séparé)
- Rythme vertical : `padding: 10rem 0` sur les sections principales

Le design system reste identique. La composition éditoriale des pages change. Certaines sections sont raccourcies ou déplacées, sans redéfinir le style des composants.

### Règles anti-erreurs de code
- Ne JAMAIS inclure de triple backticks (```) dans les fichiers Astro/HTML/CSS/JS
- Ne JAMAIS utiliser de tirets typographiques (`–` ou `—`) à la place de `--` dans le CSS
- Ne JAMAIS utiliser de guillemets typographiques courbes dans le code source (Unicode U+2018, U+2019, U+201C, U+201D). Utiliser UNIQUEMENT les guillemets ASCII droits : apostrophe simple (U+0027) et guillemet double (U+0022).
- Ne JAMAIS utiliser `var(–` — toujours `var(--`

### Règles anti-hallucination
- Ne PAS inventer de nouveaux textes marketing — reprendre le wording du brief ou de la V6
- Ne PAS inventer de nouvelles couleurs
- Ne PAS inventer de nouveaux composants si un composant existant peut être réutilisé
- Ne PAS changer la hiérarchie des informations sans justification
- Ne PAS dupliquer du code entre pages — extraire en composant réutilisable
- Ne PAS réécrire le contenu existant de la V6 — le redistribuer dans la nouvelle architecture au maximum. Toute modification de wording doit être justifiée.
- Conserver les noms de classes CSS existants pour éviter toute régression visuelle

---

## 2. Structure de fichiers cible

```
src/
  layouts/
    Layout.astro          ← head (meta, canonical, OG, JSON-LD), Nav, Footer, global.css
  pages/
    index.astro           ← Home
    services/
      index.astro         ← Hub services
      audit-seo.astro
      accompagnement-seo.astro
      creation-site-web.astro
    rapport.astro
    resultats.astro
    a-propos.astro
    faq.astro
    contact.astro
  components/
    Nav.astro             ← Navigation fixe + burger mobile
    Footer.astro          ← Footer enrichi SEO
    Hero.astro            ← Props: tagline, title, subtitle, ctaPrimary, ctaSecondary
    MetricsBar.astro      ← Barre 4 métriques
    ReassuranceBar.astro  ← Barre 5 signaux de confiance
    ServiceCard.astro     ← Props: number, title, description, details[], price, priceNote
    MethodSteps.astro     ← 4 étapes kanji
    Differentiator.astro  ← Comparatif agence vs KUMO
    CaseStudyTeaser.astro ← Version courte pour home (score + lien)
    CaseStudyFull.astro   ← Version complète pour /resultats/
    FAQItem.astro         ← Props: question, answer (accordéon)
    FAQTeaser.astro       ← 2-3 questions + lien "voir tout"
    ContactForm.astro     ← Formulaire complet (Formspree)
    ContactMiniForm.astro ← Formulaire réduit pour home (nom, email, URL, bouton)
    Breadcrumbs.astro     ← Props: items[{name, url}]
    SectionLabel.astro    ← Props: text (le petit label rouge avec trait)
    MidCTA.astro          ← CTA mid-page réutilisable
    StickyCTA.astro       ← Sticky mobile CTA
    ScrollIndicator.astro ← Indicateur "Explorer" en bas du hero
    ZonesSection.astro    ← Section "Pour qui / Zones"
  styles/
    global.css            ← CSS V6 complet migré tel quel
public/
  favicon.ico
  apple-touch-icon.png
  robots.txt
astro.config.mjs
```

---

## 3. Les 10 pages — title / H1 / meta (version propre)

### Page 1 : `/` (Home)

- **Title** : `KUMO — Audit SEO & Création Web sur-mesure (Neuchâtel, Suisse romande)`
- **H1** : `Plus de visibilité Google. Plus de clients. Moins de hasard.`
- **Meta description** : `Audit SEO technique à Neuchâtel — 31 points de contrôle, rapport interactif, plan d'action 90 jours. Création de sites web sur-mesure et accompagnement SEO continu. Forfait fixe pour PME de Suisse romande.`
- **Canonical** : `https://kumo-seo.ch/`

### Page 2 : `/services/` (Hub services)

- **Title** : `Nos services — Audit SEO, Accompagnement & Création Web | KUMO`
- **H1** : `Trois prestations, un objectif : vos résultats.`
- **Meta description** : `Diagnostic SEO complet, suivi continu ou création de site sur-mesure. Forfaits clairs, résultats mesurables. Consultant SEO indépendant à Neuchâtel.`
- **Canonical** : `https://kumo-seo.ch/services/`

### Page 3 : `/services/audit-seo/` (Page money #1)

- **Title** : `Audit SEO complet & Santé technique (Neuchâtel) — KUMO`
- **H1** : `Audit SEO complet & santé technique`
- **Meta description** : `Audit SEO technique (31 points de contrôle) avec rapport interactif et plan d'action 90 jours. Analyse du site et de 3 concurrents. Forfait CHF 1'200 tout inclus.`
- **Canonical** : `https://kumo-seo.ch/services/audit-seo/`

### Page 4 : `/services/accompagnement-seo/`

- **Title** : `Accompagnement SEO continu (Suivi mensuel) — KUMO`
- **H1** : `Accompagnement SEO continu`
- **Meta description** : `Suivi mensuel de votre référencement : corrections techniques, création de contenu, reporting. Forfaits mensuels fixes (CHF 490 à 1'290). Suisse romande.`
- **Canonical** : `https://kumo-seo.ch/services/accompagnement-seo/`

### Page 5 : `/services/creation-site-web/`

- **Title** : `Création de site web sur-mesure — KUMO`
- **H1** : `Création de site web sur-mesure`
- **Meta description** : `Site vitrine 5-8 pages, code propre (HTML/CSS/JS natif, React ou Astro), SEO intégré dès la conception. Hébergement suisse Infomaniak inclus. Dès CHF 3'000.`
- **Canonical** : `https://kumo-seo.ch/services/creation-site-web/`

### Page 6 : `/rapport/`

- **Title** : `Rapport d'audit SEO interactif — KUMO`
- **H1** : `Ce que vous recevez : le rapport SEO interactif`
- **Meta description** : `Rapport d'audit SEO interactif (31 vérifications, performance, concurrents, mots-clés) et plan d'action 90 jours. Pas un PDF statique.`
- **Canonical** : `https://kumo-seo.ch/rapport/`

### Page 7 : `/resultats/`

- **Title** : `Résultats réels — Étude de cas SEO — KUMO`
- **H1** : `Extrait anonymisé d'un audit réel`
- **Meta description** : `Résultats d'un audit SEO complet sur un site e-commerce de 100 pages : score santé, problèmes identifiés, mots-clés analysés. Données brutes, pas des projections.`
- **Canonical** : `https://kumo-seo.ch/resultats/`

### Page 8 : `/a-propos/`

- **Title** : `À propos — Thomas Puglisi, Consultant SEO & Développeur Web | KUMO`
- **H1** : `Ingénieur de formation. Artisan par conviction.`
- **Meta description** : `Thomas Puglisi, consultant SEO indépendant à Neuchâtel (CFC Informatique). Compétences en développement web et SEO technique pour PME de Suisse romande.`
- **Canonical** : `https://kumo-seo.ch/a-propos/`

### Page 9 : `/faq/`

- **Title** : `FAQ — Audit SEO, Création de site, Tarifs | KUMO`
- **H1** : `Questions fréquentes`
- **Meta description** : `Réponses aux questions courantes : coût d'un audit SEO en Suisse, différence audit vs accompagnement, pourquoi le code sur-mesure, zone d'intervention.`
- **Canonical** : `https://kumo-seo.ch/faq/`

### Page 10 : `/contact/`

- **Title** : `Contact — Diagnostic SEO gratuit (Neuchâtel, Suisse romande) | KUMO`
- **H1** : `Parlons de votre site.`
- **Meta description** : `Diagnostic SEO gratuit en 15 minutes. Décrivez votre site, je vous réponds sous 24h avec une première analyse. Consultant SEO Neuchâtel.`
- **Canonical** : `https://kumo-seo.ch/contact/`

---

## 4. Contenu par page — quoi mettre où

### `/` — Home (one-page allégée)

**Garder de la V6 :**
- Hero complet (avec les 6 variantes A-F en commentaires HTML)
- MetricsBar (31 / 3 / 90j / 1:1)
- ReassuranceBar
- Résumé des 3 services (ServiceCard en version courte — sans les listes détaillées, avec lien descriptif vers chaque sous-page — ex: "Découvrir l'audit SEO complet →", pas "En savoir plus")
- MethodSteps (4 étapes kanji)
- Differentiator (KUMO vs agence)
- MidCTA après services
- ScrollIndicator
- StickyCTA mobile
- CTA final

**Ajouter sur la home :**
- CaseStudyTeaser : juste le score 29/100 + phrase + lien "Voir l'étude complète →" vers `/resultats/`
- FAQTeaser : 2-3 questions les plus importantes + lien "Voir toutes les questions →" vers `/faq/`
- ContactMiniForm : nom + email + URL + bouton (pas le formulaire complet)

**Retirer de la home (déplacé vers pages dédiées) :**
- Détail complet des services (listes, prix détaillés) → `/services/`
- Les 4 blocs "ce que vous recevez" → `/rapport/`
- Étude de cas complète (6 métriques) → `/resultats/`
- FAQ complète (6 questions) → `/faq/`
- Formulaire complet + infos contact → `/contact/`
- Section about complète → `/a-propos/`
- Section zones → `/a-propos/` ou `/contact/`

### `/services/` — Hub services
- Intro texte (2-3 paragraphes sur l'approche forfaitaire)
- 3 × ServiceCard complets (avec listes détaillées, prix, tout)
- Chaque carte avec CTA descriptif vers sa sous-page (ex: "Découvrir l'audit SEO →", "Voir l'accompagnement SEO →", "Explorer la création web →")
- MidCTA
- Maillage : liens vers `/rapport/`, `/resultats/`, `/contact/`

### `/services/audit-seo/` — Page pilier
- Hero spécifique (composant Hero avec props)
- Les 31 points de contrôle (liste complète, extraite de la V6 section "Le rapport")
- Ce qui est inclus dans le forfait CHF 1'200
- Contexte marché (Ascense = CHF 3'500/180j, OptionWeb = dès 490 CHF)
- Lien vers `/rapport/` — "Voir un exemple de rapport"
- Lien vers `/resultats/` — "Voir les résultats d'un audit réel"
- CTA vers `/contact/`
- Maillage : lien vers `/services/accompagnement-seo/` — "Étape suivante : l'accompagnement"

### `/services/accompagnement-seo/`
- Mission 90 jours expliquée (budget calibré sur complexité)
- Deux paliers détaillés (Monitoring CHF 490 / Premium CHF 1'290) avec checklists mensuelles
- Ce que le client reçoit chaque mois
- CTA vers `/contact/`
- Maillage : `/services/audit-seo/` (prérequis) + `/services/creation-site-web/`

### `/services/creation-site-web/`
- Pourquoi le sur-mesure (ton nuancé — "je privilégie", pas "WordPress est mauvais")
- Stack technique (HTML/CSS/JS, React, Astro)
- Process (brief → design → dev → livraison → 4 semaines)
- Hébergement Infomaniak inclus
- CTA vers `/contact/`

### `/rapport/`
- Les 4 blocs "ce que vous recevez" (déplacés de la V6 section deliverable)
- Espace prévu pour capture d'écran anonymisée du rapport HTML (placeholder pour maintenant)
- Maillage : `/services/audit-seo/` + `/resultats/`

### `/resultats/`
- CaseStudyFull : les 6 métriques de chat-kawaii (29/100, 33 H1, 10.7s LCP, 71 sous-performantes, 121 mots-clés, 3 concurrents)
- Contexte : "Boutique e-commerce francophone · 100 pages · Profil Shopify"
- Espace pour futures études de cas
- CTA vers `/contact/`

### `/a-propos/`
- Section about complète (texte + parcours)
- Stack tags (compétences techniques)
- Facts panel (CFC, Val-de-Travers, etc.)
- ZonesSection (pour qui + villes)
- Photo placeholder

### `/faq/`
- Les 6 FAQItem de la V6
- JSON-LD FAQPage uniquement sur cette page (PAS sur la home)
- Espace pour ajouter des questions (objectif 15)

### `/contact/`
- Infos contact (email, zone, réponse 24h)
- ContactForm complet (Formspree — voir section 7)
- ZonesSection (si pas déjà sur `/a-propos/`)

---

## 5. Maillage interne

### Navigation principale (toutes pages)

```
KUMO 蜘蛛 | Services ▾ | Rapport | Résultats | FAQ | À propos | [CTA: Diagnostic gratuit → /contact/]
```

Le sous-menu "Services" en hover/click :
- Audit SEO
- Accompagnement SEO
- Création de site web

"Méthode" n'est PAS une page séparée. C'est une section anchor sur la home (`/#methode`). Le lien "Méthode" dans la nav n'apparaît QUE sur la home (ou redirige vers `/#methode` depuis les autres pages).

### Footer (toutes pages)

```
KUMO 蜘蛛
© 2026 · Consultant SEO indépendant · Audit SEO & Création de sites web · Neuchâtel · Suisse romande

[Col 1] Services         [Col 2] Ressources       [Col 3] Légal
Audit SEO                Le rapport               Mentions légales
Accompagnement SEO       Résultats                CGV
Création de site web     FAQ                      Politique de confidentialité
                         À propos
                         Contact
```

### Règles de maillage
- Ancres descriptives : "Diagnostic SEO complet" — JAMAIS "cliquez ici" ou "en savoir plus" seul
- Toute page à maximum 2 clics de l'accueil
- Liens croisés entre services : audit → accompagnement → création
- Chaque page service a un CTA vers `/contact/` en bas
- Fil d'Ariane visible (composant Breadcrumbs) sur toutes les pages SAUF home

### Breadcrumbs — JSON-LD BreadcrumbList

Sur chaque page sauf home. Exemple pour `/services/audit-seo/` :

```json
{
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "itemListElement": [
    { "@type": "ListItem", "position": 1, "name": "Accueil", "item": "https://kumo-seo.ch/" },
    { "@type": "ListItem", "position": 2, "name": "Services", "item": "https://kumo-seo.ch/services/" },
    { "@type": "ListItem", "position": 3, "name": "Audit SEO", "item": "https://kumo-seo.ch/services/audit-seo/" }
  ]
}
```

---

## 6. JSON-LD par page

| Page | Schemas |
|------|---------|
| `/` | ProfessionalService (complet : name, url, description, address, areaServed, founder, openingHours, telephone, email, priceRange, hasOfferCatalog) |
| `/faq/` | FAQPage (toutes les questions) |
| Toutes sauf `/` | BreadcrumbList |

La home ne porte PAS de FAQPage (le teaser FAQ n'est pas un contenu FAQ complet).

---

## 7. Formulaire de contact

### Choix MVP : Formspree

```html
<form action="https://formspree.io/f/{FORM_ID}" method="POST">
```

### Champs
- Nom (required)
- Email (required, type="email")
- URL du site (type="url")
- Service souhaité (select : Audit SEO / Accompagnement SEO / Création de site / Autre)
- Message (textarea, required)
- Honeypot anti-spam : `<input type="text" name="_gotcha" style="display:none">`

### Comportement
- Validation HTML native (required, type)
- État succès visible après envoi (message vert "Merci, je vous réponds sous 24h.")
- État erreur visible (message rouge "Une erreur est survenue, réessayez ou écrivez à contact@kumo-seo.ch")
- Le formulaire doit être remplaçable plus tard par un backend custom sans toucher au HTML

### ContactMiniForm (home)
- Seulement : Nom + Email + URL du site + Bouton
- Même endpoint Formspree
- Message par défaut auto-rempli : "Demande de diagnostic depuis la page d'accueil"

---

## 8. Comportement mobile

- Conserver le burger menu avec `classList.toggle('open')` + animation `menuSlide`
- Conserver la sticky CTA mobile (apparaît après le hero via IntersectionObserver)
- Ne pas casser les espacements mobile existants
- Grilles → colonne unique sur mobile (déjà prévu dans le CSS V6)
- Ne pas multiplier les animations sur mobile si ça dégrade les perfs
- Ajouter : `@media (prefers-reduced-motion: reduce) { *, *::before, *::after { animation-duration: 0.01ms !important; transition-duration: 0.01ms !important; } }`
- Scroll indicator caché sur mobile (déjà dans le CSS V6)

---

## 9. Mots-clés cibles par page

| Page | Mots-clés primaires | Mots-clés secondaires |
|------|--------------------|-----------------------|
| `/` | audit SEO Neuchâtel, consultant SEO Suisse romande | diagnostic SEO, création site web Neuchâtel, KUMO SEO (branded) |
| `/services/` | services SEO Neuchâtel, forfait SEO | prestations référencement, agence SEO Neuchâtel |
| `/services/audit-seo/` | audit SEO, audit SEO technique, diagnostic SEO Neuchâtel | audit site web, analyse SEO, prix audit SEO Suisse |
| `/services/accompagnement-seo/` | accompagnement SEO, consultant SEO, forfait SEO | suivi SEO mensuel, optimisation continue, retainer SEO |
| `/services/creation-site-web/` | création site web Neuchâtel, site web sur-mesure | site vitrine PME, création site internet Suisse romande |
| `/rapport/` | rapport audit SEO, rapport SEO interactif | plan d'action SEO, analyse concurrentielle |
| `/resultats/` | étude de cas SEO, résultats audit SEO | avant après SEO, amélioration référencement |
| `/faq/` | prix audit SEO Suisse, consultant SEO questions | combien coûte audit SEO, différence audit accompagnement |
| `/a-propos/` | consultant SEO indépendant Neuchâtel | développeur web Suisse romande, CFC informatique SEO |
| `/contact/` | diagnostic SEO gratuit, contact consultant SEO | devis SEO Neuchâtel, premier rendez-vous SEO |

---

## 10. SEO technique — Checklist de mise en ligne

### Fichiers à créer
- `public/robots.txt` :
  ```
  User-agent: *
  Allow: /
  Sitemap: https://kumo-seo.ch/sitemap-index.xml
  # Note : vérifier le nom exact du fichier généré par `astro build` et adapter cette ligne en conséquence.
  ```
- Sitemap : généré automatiquement par `@astrojs/sitemap`
- `public/favicon.ico` + `public/apple-touch-icon.png`

### Meta sur chaque page (via Layout.astro props)
```html
<meta name="robots" content="index,follow">
<link rel="canonical" href="https://kumo-seo.ch{path}">
<meta property="og:title" content="{title}">
<meta property="og:description" content="{meta_desc}">
<meta property="og:type" content="website">
<meta property="og:url" content="https://kumo-seo.ch{path}">
<meta property="og:locale" content="fr_CH">
```

### Core Web Vitals — Objectifs
- LCP < 2.5s
- INP < 200ms
- CLS < 0.1

### Astro config
```js
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://kumo-seo.ch',
  integrations: [sitemap()],
  output: 'static',
});
```

---

## 12. Phases de lancement

### Phase 1 — MVP (1 semaine)
1. `Layout.astro` + `global.css` + `Nav.astro` + `Footer.astro`
2. `/` (home allégée)
3. `/services/audit-seo/` (page money)
4. `/contact/` (avec Formspree fonctionnel)
5. `robots.txt` + sitemap

### Phase 2 — Expansion (semaine 2-3)
6. `/services/` (hub)
7. `/services/accompagnement-seo/`
8. `/services/creation-site-web/`
9. `/rapport/`

### Phase 3 — Contenu (semaine 3-4)
10. `/resultats/`
11. `/faq/`
12. `/a-propos/`

### Phase 4 — Post-lancement (continu)
- Soumettre sitemap à Google Search Console
- Monitorer Core Web Vitals via PageSpeed Insights
- Créer fiche Google Business Profile "KUMO"
- Inscription annuaires locaux Neuchâtel
- Ajouter études de cas avec vrais clients
- Enrichir FAQ (objectif 15 questions)

---

## 13. Definition of Done

Le travail est terminé UNIQUEMENT si :

- [ ] Les 10 pages existent et buildent sans erreur (`astro build`)
- [ ] Toutes les pages utilisent `Layout.astro` partagé
- [ ] Le CSS V6 a été migré intégralement dans `src/styles/global.css`
- [ ] Aucun triple backtick n'existe dans le code source
- [ ] Aucune variable CSS avec tiret typographique (`–`) n'existe
- [ ] Aucun guillemet typographique n'existe dans le code source
- [ ] Les titles correspondent EXACTEMENT à la section 3 de ce brief
- [ ] Les H1 correspondent EXACTEMENT à la section 3 de ce brief
- [ ] Les meta descriptions correspondent EXACTEMENT à la section 3 de ce brief
- [ ] `<meta name="robots" content="index,follow">` présent sur chaque page
- [ ] `<link rel="canonical">` correct sur chaque page
- [ ] Open Graph tags présents sur chaque page
- [ ] Breadcrumbs visibles + BreadcrumbList JSON-LD sur toutes les pages sauf home
- [ ] ProfessionalService JSON-LD sur la home
- [ ] FAQPage JSON-LD uniquement sur `/faq/`
- [ ] Sitemap se génère correctement
- [ ] `robots.txt` présent dans `/public/`
- [ ] Formulaire de contact fonctionne réellement (Formspree)
- [ ] Un seul `<h1>` par page (hors commentaires HTML)
- [ ] `<main>` englobant le contenu principal sur chaque page
- [ ] Aucun composant majeur dupliqué entre pages (extraction en composant)
- [ ] Navigation cohérente sur toutes les pages
- [ ] Footer identique sur toutes les pages
- [ ] `prefers-reduced-motion` respecté
- [ ] Lighthouse mobile >= 90 en performance sur home + audit-seo + contact

---


---

## 14. Ordre d'implémentation technique

L'agent DOIT suivre cet ordre :

1. Créer le projet Astro (`npm create astro@latest`) + installer `@astrojs/sitemap`
2. Migrer le CSS V6 intégralement dans `src/styles/global.css`
3. Créer `Layout.astro` (head avec meta/canonical/OG/JSON-LD en props + import global.css)
4. Créer `Nav.astro` (navigation + burger + nav shrink JS) et `Footer.astro`
5. Créer la home `index.astro` — valider que le rendu est identique à la V6
6. Extraire les composants réutilisables (Hero, ServiceCard, MetricsBar, etc.) au fur et à mesure
7. Créer `/services/audit-seo.astro` (page money) + `Breadcrumbs.astro`
8. Créer `/contact.astro` + brancher Formspree — valider que le formulaire fonctionne
9. Créer les pages restantes dans l'ordre des phases (section 11)
10. Ajouter les meta/schema/breadcrumbs/OG sur chaque page
11. Créer `public/robots.txt` + vérifier le sitemap généré
12. Run `astro build` — zéro erreur
13. Lighthouse mobile sur home + audit-seo + contact — objectif >= 90
## 15. Output attendu

À la fin du travail, fournir :
1. Le code Astro complet et fonctionnel
2. La liste des fichiers créés avec leur rôle
3. Les dépendances à installer (`package.json`)
4. Les commandes pour lancer (`npm run dev`) et build (`npm run build`)
5. Les variables d'environnement nécessaires (ex: FORMSPREE_ID)
6. Un court changelog listant chaque décision prise pendant l'implémentation
