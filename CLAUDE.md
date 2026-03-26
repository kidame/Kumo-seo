# CLAUDE.md — KUMO Website

## 0. Regles de comportement

### Mode operatoire
- Tu es un **executant precis**, pas un conseiller. Ne brainstorme pas, ne propose pas d'alternatives non demandees.
- Si l'instruction est ambigue, **pose UNE question courte** avant d'agir. Ne devine pas.
- Si l'instruction est claire, **execute sans commentaire superflu**. Pas de "Bien sur !", pas de recap de ce que tu vas faire — fais-le.

### Avant chaque modification
1. Identifie les fichiers impactes
2. Verifie que tu ne casses aucun prop existant (voir Section 3)
3. Verifie que tu respectes les interdictions (voir Section 8)
4. Execute la modification
5. Confirme en listant : fichiers modifies, lignes changees, rien d'autre

### Anti-regressions
- **Ne touche JAMAIS** a un fichier non mentionne dans l'instruction
- **Ne reorganise pas** le code "pour faire plus propre" sauf demande explicite
- **Ne modifie pas** les imports existants sauf si ta modification l'exige
- **Ne change pas** le style CSS sauf demande explicite
- Si tu dois modifier plus de 3 fichiers, **liste-les d'abord** et attends confirmation

### Communication
- Reponse courte : ce qui a ete fait, fichiers touches, c'est tout
- Si quelque chose bloque : dis **quoi** bloque et **pourquoi**, en 2 lignes max
- Pas de suggestions non sollicitees ("vous pourriez aussi...", "je recommande...")

### Workflow avec Claude.ai
- Les decisions strategiques sont prises dans Claude.ai (conversations separees)
- Les instructions qui arrivent ici sont deja validees — execute-les
- Si une instruction reference un "prompt prepare par Claude.ai", elle a ete validee en amont, suis-la a la lettre
- Les mises a jour du journal des decisions (Section 12) sont fournies par l'utilisateur apres chaque session Claude.ai

---

## 1. Identite du projet

| Champ | Valeur |
|-------|--------|
| Nom | KUMO (kumo-seo.ch) |
| Domaine | https://kumo-seo.ch |
| Stack | Astro 6 (SSG statique) + TypeScript |
| Dependencies | astro ^6.0.3, @astrojs/sitemap ^3.7.1 |
| Node | >= 22.12.0 |
| Owner | Sebastien Vaucher, consultant SEO freelance, Suisse romande |
| Langue | Francais (locale fr_CH) |
| Marque | Dark premium, kanji japonais (kumo = araignee), rouge accent + or pour les prix |

---

## 2. Architecture

```
src/
  data/           # Donnees centralisees (15 fichiers .ts)
  components/     # 20 composants Astro
  layouts/        # Layout.astro (unique layout)
  pages/          # 10 pages (routes)
  styles/         # global.css (unique fichier CSS)
```

### Principe data/presentation
- Toutes les donnees textuelles sont dans `src/data/*.ts`
- Les composants recoivent des **props optionnels** avec defaults importes depuis `src/data/`
- Les pages importent les donnees et les passent aux composants
- **Zero contenu marketing hardcode dans les pages** (sauf sections uniques comme CTA, stack technique, tarifs, paliers)
- Convention : champ contenant du HTML = suffixe `Html`, rendu avec `set:html`
- Les fichiers .ts utilisent UTF-8 natif (pas d'HTML entities)

### Routes (10 pages)

| Route | Fichier | JSON-LD |
|-------|---------|---------|
| `/` | `pages/index.astro` | ProfessionalService |
| `/faq/` | `pages/faq.astro` | FAQPage |
| `/contact/` | `pages/contact.astro` | — |
| `/a-propos/` | `pages/a-propos.astro` | — |
| `/rapport/` | `pages/rapport.astro` | — |
| `/resultats/` | `pages/resultats.astro` | — |
| `/services/` | `pages/services/index.astro` | — |
| `/services/audit-seo/` | `pages/services/audit-seo.astro` | — |
| `/services/accompagnement-seo/` | `pages/services/accompagnement-seo.astro` | — |
| `/services/creation-site-web/` | `pages/services/creation-site-web.astro` | — |

Toutes les sous-pages ont un BreadcrumbList JSON-LD genere par le composant Breadcrumbs.

### Layout.astro

Props :
- `title` (string, requis)
- `description` (string, requis)
- `canonical` (string, requis)
- `ogTitle?`, `ogDescription?`, `ogType?` (default: 'website'), `ogUrl?`, `ogLocale?` (default: 'fr_CH')
- `robots?` (default: 'index,follow')
- `jsonLd?` (Record | Record[])

Rend : Nav + `<slot />` + StickyCTA + Footer.
Nav/Footer/StickyCTA importent leurs propres defaults depuis `navigation.ts` — pas de prop-drilling via Layout.

Script global : IntersectionObserver sur `.reveal` (threshold: 0.1, rootMargin: -50px) -> ajoute `.visible`.

---

## 3. Inventaire des composants

### Composants prop-driven purs (pas de defaults importes)

| Composant | Props |
|-----------|-------|
| **Hero.astro** | `tagline: string`, `title: string`, `subtitle: string`, `ctaPrimary?: {text, href}`, `ctaSecondary?: {text, href}`, `showScrollIndicator?: boolean` (default: false) |
| **SectionLabel.astro** | `text: string` |
| **ServiceCard.astro** | `number: string`, `title: string`, `description: string`, `details?: string[]`, `price?: string`, `priceLabel?: string`, `priceNote?: string`, `ctaText?: string`, `ctaHref?: string` |
| **MidCTA.astro** | `text: string`, `buttonText: string`, `buttonHref: string` |
| **FAQItem.astro** | `question: string`, `answer: string` |
| **Breadcrumbs.astro** | `items: BreadcrumbEntry[]` — genere aussi le JSON-LD BreadcrumbList |
| **ContactForm.astro** | Aucun prop. Formulaire Formspree statique. |

### Composants avec defaults importes depuis src/data/

| Composant | Props optionnels | Default depuis |
|-----------|-----------------|----------------|
| **MetricsBar.astro** | `items?: MetricItem[]` | `metrics.ts` → metricsItems |
| **ReassuranceBar.astro** | `items?: ReassuranceItem[]` | `reassurance.ts` → reassuranceItems |
| **MethodSteps.astro** | `steps?: MethodStep[]`, `sectionLabel?: string`, `headingHtml?: string`, `intro?: string` | `method-steps.ts` → methodSteps, methodSection |
| **Differentiator.astro** | `sectionLabel?: string`, `heading?: string`, `them?: DiffColumn`, `us?: DiffColumn` | `differentiator.ts` → diffSection, themColumn, usColumn |
| **CaseStudyTeaser.astro** | `sectionLabel?: string`, `heading?: string`, `introHtml?: string`, `linkHref?: string`, `linkText?: string` | `case-studies.ts` → caseStudyTeaser |
| **CaseStudyFull.astro** | `sectionLabel?: string`, `heading?: string`, `intro?: string`, `metrics?: CaseStudyMetric[]`, `footerHtml?: string` | `case-studies.ts` → caseStudyFull |
| **FAQTeaser.astro** | `sectionLabel?: string`, `heading?: string`, `items?: FAQEntry[]`, `allLinkHref?: string`, `allLinkText?: string` | `faq.ts` → faqEntries, faqTeaserIndices, faqTeaserSection |
| **ContactMiniForm.astro** | `sectionLabel?: string`, `heading?: string`, `description?: string` | `contact.ts` → contactMiniSection |
| **ZonesSection.astro** | `data?: ZonesData` | `zones.ts` → zonesData |
| **Nav.astro** | `entries?: NavEntry[]`, `ctaText?: string`, `ctaHref?: string` | `navigation.ts` → navEntries, navCta |
| **Footer.astro** | `columns?: FooterColumn[]`, `copyHtml?: string` | `navigation.ts` → footerColumns, footerCopyHtml |
| **StickyCTA.astro** | `text?: string`, `href?: string` | `navigation.ts` → stickyCta |
| **ScrollIndicator.astro** | `text?: string` | `navigation.ts` → scrollIndicatorText |

---

## 4. Inventaire des fichiers data

### `types.ts`
Interfaces partagees. Aucune donnee, uniquement des types :
NavLink, NavDropdownItem, NavDropdown, NavEntry (union), isNavDropdown (type guard), FooterColumn, MetricItem, ReassuranceItem, MethodStep, DiffItem, DiffColumn, CaseStudyMetric, FAQEntry, ServiceData, ZonesColumnData, ZonesData, FactItem, BreadcrumbEntry, HeroData, PageSeo

### `site-config.ts`
Export : `siteConfig`
```
{ name, nameWithKanji, alternateName, url, email, telephone,
  address: { locality, region, country },
  founder: { name, jobTitle },
  areaServed, openingHours, priceRange, languages }
```

### `navigation.ts`
Exports : `navEntries: NavEntry[]`, `navCta: {text, href}`, `footerColumns: FooterColumn[]`, `footerCopyHtml: string`, `stickyCta: {text, href}`, `scrollIndicatorText: string`

### `metrics.ts`
Export : `metricsItems: MetricItem[]` (4 items — valueHtml contient `<span class="accent">`)

### `reassurance.ts`
Export : `reassuranceItems: ReassuranceItem[]` (5 items — icon = HTML entity hex)

### `method-steps.ts`
Exports : `methodSection: {label, headingHtml, intro}`, `methodSteps: MethodStep[]` (4 items)

### `differentiator.ts`
Exports : `diffSection: {label, heading}`, `themColumn: DiffColumn` (5 items), `usColumn: DiffColumn` (5 items)

### `case-studies.ts`
Exports : `caseStudyTeaser: {sectionLabel, heading, introHtml, linkText, linkHref}`, `caseStudyFull: {sectionLabel, heading, intro, metrics: CaseStudyMetric[6], footerHtml}`

### `faq.ts`
Exports : `faqEntries: FAQEntry[]` (6 items), `faqTeaserIndices: number[]` ([0, 1, 5]), `faqTeaserSection: {sectionLabel, heading, allLinkText, allLinkHref}`

### `services.ts`
Exports : `servicesShort: ServiceData[]` (3, sans details), `servicesFull: ServiceData[]` (3, avec details — spread depuis servicesShort), `servicesHomeSection: {label, headingHtml, intro}`, `servicesHubSection: {label, heading, intro, intro2}`

### `zones.ts`
Export : `zonesData: ZonesData` — deux colonnes clients/zones avec descriptionHtml

### `about.ts`
Export : `aboutData: {sectionLabel, headingHtml, paragraphs: string[3], stackHeading, stackTags: string[9], factsHeading, facts: FactItem[8]}`

### `contact.ts`
Exports : `contactSection: {sectionLabel, heading, intro, infoItems: {label, value}[4]}`, `contactMiniSection: {sectionLabel, heading, description}`

### `rapport.ts`
Exports : `DelCard` (interface: {heading, items: string[]}), `rapportDelCards: DelCard[]` (4 cards — partage entre rapport.astro et audit-seo.astro)

### `seo-pages.ts`
Exports : `buildProfessionalServiceSchema(): object`, `buildFaqSchema(): object`, `pages: Record<string, PageSeo>` (10 entrees : home, faq, contact, aPropos, rapport, resultats, servicesHub, auditSeo, accompagnementSeo, creationSiteWeb). `pages.home` a aussi `ctaSection: {heading, description, buttonText, buttonHref}`.

---

## 5. Design system (extrait du CSS reel)

### Palette

| Variable | Valeur | Usage |
|----------|--------|-------|
| `--bg-deep` | #0a0a0c | Fond principal, body |
| `--bg-surface` | #111114 | Cartes, sections alternees |
| `--bg-elevated` | #1a1a1f | Hover cartes, nav mobile |
| `--bg-hover` | #222228 | Hover inputs |
| `--text-primary` | #e8e6e3 | Texte principal |
| `--text-secondary` | #8a8a8e | Texte secondaire |
| `--text-muted` | #555559 | Labels, metadata |
| `--accent` | #c43e3e | Rouge — CTA, liens, highlights |
| `--accent-glow` | #e05555 | Rouge clair — hover |
| `--accent-dark` | #8a2c2c | Rouge sombre — icones reassurance |
| `--gold` | #c9a84c | Or — prix, valeurs |
| `--gold-dim` | #8a7535 | Or sombre |
| `--border` | #2a2a2f | Bordures principales |
| `--border-light` | #333338 | Bordures legeres |

### Polices

| Variable | Valeur | Usage |
|----------|--------|-------|
| `--font-body` | 'DM Sans', sans-serif | Texte courant, titres |
| `--font-mono` | 'Space Mono', monospace | Labels, CTA, prix, numbers |
| `--font-jp` | 'Noto Sans JP', sans-serif | Kanji decoratifs |

### Classes cles

| Classe | Comportement |
|--------|-------------|
| `.container` | max-width: 1200px, margin auto, padding 0 2rem |
| `.section-label` | Uppercase, monospace 0.7rem, accent, letter-spacing 0.3em, ligne ::before |
| `.reveal` | opacity 0, translateY(30px), transition 0.8s cubic-bezier — `.visible` les anime |
| `.btn-primary` | Fond accent, hover: translateY(-2px) + box-shadow |
| `.btn-secondary` | Bordure border-light, hover: couleur change |
| `.services-grid` | Grid 3 colonnes, gap 1px (bordure visuelle) |
| `.del-grid` | Grid 2 colonnes |
| `.method-steps` | Grid 4 colonnes avec ligne connectrice ::before |
| `.metrics-grid` | Grid 4 colonnes |

### Animations

| Nom | Usage |
|-----|-------|
| `heroReveal` | Entree hero (opacity + translateY + blur) |
| `fadeIn` | Entree generique |
| `scrollPulse` | Indicateur de scroll (pulsation) |
| `menuSlide` | Dropdown nav |

### Breakpoints

| Breakpoint | Changements majeurs |
|------------|-------------------|
| 968px | Grids passent a 1-2 colonnes |
| 768px | Nav burger, hero compact, sticky CTA visible, grids 1 colonne |
| `prefers-reduced-motion` | Toutes animations desactivees |

---

## 6. Regles SEO

### Meta tags (generes par Layout.astro)
- `<title>`, `<meta name="description">`, `<link rel="canonical">`
- OpenGraph : og:title, og:description, og:type, og:url, og:locale (fr_CH)
- robots defaut : `index,follow`
- Chaque page a son title, description, canonical dans `seo-pages.ts`

### JSON-LD
- **Accueil** (`/`) : ProfessionalService (via `buildProfessionalServiceSchema()`)
- **FAQ** (`/faq/`) : FAQPage (via `buildFaqSchema()`)
- **Sous-pages** : BreadcrumbList (genere par `Breadcrumbs.astro`)

### Sitemap
- Genere automatiquement par `@astrojs/sitemap`
- Base URL : `https://kumo-seo.ch`

### Breadcrumbs
- Toutes les sous-pages (sauf accueil) ont un composant `Breadcrumbs` avec schema.org JSON-LD
- Donnees breadcrumbs dans `seo-pages.ts` pour chaque page

### Conventions
- Toutes les URLs internes finissent par `/` (trailing slash)
- Canonical = URL absolue `https://kumo-seo.ch/path/`
- Chaque page doit avoir title, description, canonical uniques

---

## 7. Regles de contenu

- **Ne jamais reecrire les textes marketing.** Les formulations sont validees. Modifier uniquement si demande explicite.
- **Ne jamais mentionner** : IA, intelligence artificielle, automation, n8n, ChatGPT, machine learning, ou tout terme lie a l'automatisation. Le positionnement est "consultant SEO artisanal".
- **Ton** : professionnel, direct, sans jargon excessif. Tutoiement absent (vouvoiement systematique).
- **Langue** : francais suisse. Monnaie : CHF. Pas d'euros.
- **Kanji** : element de marque (kumo = araignee). Presente dans le hero (araignee decoratif), le logo, les steps de methode. Ne pas supprimer.

---

## 8. Interdictions

| Interdit | Raison |
|----------|--------|
| Guillemets courbes (" " ' ') | Utiliser uniquement les guillemets droits (" ') |
| Tirets typographiques (—, –) | Utiliser uniquement le tiret simple (-) ou `.&ndash;` pour les prix |
| Backticks dans le contenu visible | Reservee au code, pas au contenu marketing |
| Contenu marketing hardcode dans les pages .astro | Tout passe par `src/data/*.ts` sauf sections uniques (CTA page-specific, stack technique, tarifs, paliers) |
| Duplication de composants | Reutiliser l'existant. Ajouter des props optionnels si besoin. |
| Modification de global.css sans demande explicite | Le design system est fige |
| Suppression ou renommage de props existants | On peut ajouter, jamais casser |
| Modification du rendu visuel | Pixel-identical output apres chaque refactoring |
| `&eacute;` et HTML entities dans les fichiers .ts | UTF-8 natif dans les .ts. Seuls les champs `*Html` peuvent contenir des entites HTML (`&ndash;`, `&middot;`, `<br>`, `<span>`) |

---

## 9. Comment ajouter...

### Nouvelle page service

1. **Donnees SEO** : ajouter une entree dans `src/data/seo-pages.ts` > `pages` avec title, description, canonical, breadcrumbs, hero
2. **Donnees service** : si c'est un nouveau service, ajouter dans `src/data/services.ts` (servicesShort + servicesFull)
3. **Page** : creer `src/pages/services/nouveau-service.astro`
   ```astro
   ---
   import Layout from '../../layouts/Layout.astro';
   import Breadcrumbs from '../../components/Breadcrumbs.astro';
   import Hero from '../../components/Hero.astro';
   import SectionLabel from '../../components/SectionLabel.astro';
   import { pages } from '../../data/seo-pages';

   const page = pages.nouveauService;
   ---
   <Layout title={page.title} description={page.description} canonical={page.canonical}>
     <Breadcrumbs items={page.breadcrumbs} />
     <Hero tagline={page.hero.tagline} title={page.hero.title} subtitle={page.hero.subtitle}
       ctaPrimary={page.hero.ctaPrimary} />
     <!-- Sections specifiques -->
   </Layout>
   ```
4. **Navigation** : ajouter le lien dans `src/data/navigation.ts` > `navEntries` (dropdown Services)
5. **Build** : `npm run build` pour verifier

### Nouvelle etude de cas

1. Ajouter les donnees dans `src/data/case-studies.ts` :
   - Soit modifier `caseStudyFull` (etude existante)
   - Soit creer un nouveau export (ex: `caseStudy2`) avec le meme shape : `{sectionLabel, heading, intro, metrics: CaseStudyMetric[], footerHtml}`
2. Dans `src/pages/resultats.astro` : importer et passer au composant `CaseStudyFull`
3. Mettre a jour le teaser dans `caseStudyTeaser` si necessaire

### Nouvelle FAQ

1. Ajouter l'entree dans `src/data/faq.ts` > `faqEntries[]` : `{question: "...", answer: "..."}`
2. La page `/faq/` l'affiche automatiquement (elle mappe `faqEntries`)
3. Le schema FAQPage se met a jour automatiquement (`buildFaqSchema()` mappe `faqEntries`)
4. Pour l'afficher dans le teaser homepage : ajouter son index dans `faqTeaserIndices`

### Nouvelle page locale (ville/region)

1. **Donnees SEO** : ajouter dans `seo-pages.ts` > `pages` (title avec la ville, description localisee, canonical, breadcrumbs)
2. **Page** : creer `src/pages/seo-[ville].astro` ou `src/pages/[ville]/index.astro`
3. Importer les composants existants (Hero, MetricsBar, CaseStudyTeaser, etc.)
4. Passer les donnees seo via `pages.maVille`
5. Adapter les sections de contenu avec la localisation (nom de ville, specificites)
6. **Navigation** : ajouter le lien si pertinent dans `navigation.ts`
7. **Build** : `npm run build`

---

## 10. Commandes

| Commande | Action |
|----------|--------|
| `npm run dev` | Serveur de dev local (hot reload) |
| `npm run build` | Build statique dans `dist/` |
| `npm run preview` | Preview du build statique |

---

## 11. Checklist avant commit

- [ ] `npm run build` passe sans erreurs (10 pages generees)
- [ ] Aucune chaine marketing hardcodee ajoutee dans les pages .astro
- [ ] Props existants non casses (pas de renommage/suppression)
- [ ] Pas de modification de global.css (sauf demande explicite)
- [ ] Contenu en francais, vouvoiement, monnaie CHF
- [ ] Pas de guillemets courbes, tirets typographiques, backticks dans le contenu
- [ ] Pas de mention IA/automation/n8n dans le contenu visible
- [ ] Fichiers .ts en UTF-8 natif (pas d'HTML entities sauf dans champs `*Html`)
- [ ] JSON-LD intact (ProfessionalService sur `/`, FAQPage sur `/faq/`, BreadcrumbList sur les sous-pages)
- [ ] URLs internes avec trailing slash (`/contact/` pas `/contact`)
- [ ] Rendu visuel identique (verifier dans le navigateur si modification de composant)

---

## 12. Journal des decisions

> Chaque ligne = une decision prise dans Claude.ai. Format : `[DATE] DECISION — contexte si necessaire`
> Claude Code : ces decisions sont validees. Ne les remets pas en question.

```
[2025-XX-XX] CLAUDE.md cree avec architecture complete du projet
[2025-XX-XX] Ajout Section 0 (regles comportement) et Section 12 (journal decisions)
```

### Comment ajouter une entree
Apres une session Claude.ai ou une decision importante, ajouter une ligne au journal :
```
[YYYY-MM-DD] DESCRIPTION COURTE — detail optionnel
```

Exemples de decisions a logger :
- Choix d'architecture (nouveau composant, nouvelle page)
- Fix valide (ex: "contrast WCAG corrige sur .section-label")
- Regle ajoutee aux interdictions
- Nouvelle fonctionnalite planifiee
