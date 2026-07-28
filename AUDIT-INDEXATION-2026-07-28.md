# Audit indexation kumo-seo.ch

Date : 28.07.2026
Perimetre : https://kumo-seo.ch (site en production)
Methode : crawl des 27 URLs du sitemap, analyse des en-tetes HTTP, requetes `site:` sur Google.ch (fr), analyse de duplication phrase a phrase, profil de liens entrants.

**Sans acces Google Search Console.** Les constats d'indexation viennent de l'operateur `site:`, qui est une approximation. Les points marques `[GSC]` doivent etre confirmes dans Search Console avant action.

---

## 0. Prealable bloquant : le repo ne correspond pas au site en ligne

| | Repo `Kumo-seo` | kumo-seo.ch en production |
|---|---|---|
| Stack | Astro 6 (SSG) | HTML statique servi par Apache 2.4.25 (Debian) |
| Pages | 10 | 27 |
| Theme | Fond sombre, accent rouge `#c43e3e` | Fond clair violet `#5B2ECC`, police Sora |
| Auteur cite | Sebastien Vaucher | Thomas Puglisi |
| Sections | pas de blog, pas de pages villes | blog (9 articles) + 6 pages villes |
| Dernier commit | `init: KUMO website - Astro SSG` (unique) | `Last-Modified: 29.05.2026` |

**Aucune correction de ce document ne peut etre appliquee depuis ce repo.** Il faut d'abord identifier le depot reel du site en production.

Action prealable : localiser le code source de production et confirmer le mode de deploiement.

---

## 1. Tableau de priorisation

| # | Priorite | Sujet | Effort | Impact |
|---|----------|-------|--------|--------|
| 1 | P0 | Identifier le repo de production | - | Bloquant |
| 2 | P1 | 15 URLs sur 27 hors index | Moyen | Fort |
| 3 | P1 | Duplication entre les 6 pages villes | Fort | Fort |
| 4 | P1 | Profil de liens quasi inexistant | Fort | Fort |
| 5 | P2 | Redirections 301 https vers http | Faible | Moyen |
| 6 | P2 | `/index.html` accessible en 200 | Faible | Moyen |
| 7 | P2 | `lastmod` identique sur les 27 URLs | Faible | Moyen |
| 8 | P3 | `/consultant-seo/` trop leger (399 mots) | Moyen | Moyen |
| 9 | P3 | `/audit/` et `/kit/` en 403 | Faible | Faible |
| 10 | P3 | `sitemap-index.xml` et `sitemap-0.xml` en 404 | Faible | Faible |

---

## 2. Indexation : 12 URLs sur 27 observees dans l'index

### Observees dans l'index (12)

```
/
/faq/
/resultats/
/consultant-seo/
/services/audit-seo/
/services/accompagnement-seo/
/services/creation-site-web/
/consultant-seo-lausanne/
/consultant-seo-suisse-romande/
/blog/freelance-seo-vs-agence-suisse/
/blog/site-invisible-google-pme-suisse/
/blog/creer-site-internet-pme-suisse-2026/
```

### Non observees (15)

Pages commerciales locales - le plus grave :
```
/consultant-seo-neuchatel/          <- base geographique de l'activite
/consultant-seo-geneve/
/consultant-seo-fribourg/
/consultant-seo-la-chaux-de-fonds/
```

Blog :
```
/blog/                              <- le hub lui-meme
/blog/cout-mandat-seo-suisse-2026/
/blog/audit-seo-pourquoi-indispensable/
/blog/audit-seo-guide-complet-pme-suisse/
/blog/pagespeed-insights-core-web-vitals-guide/
/blog/agence-web-neuchatel-guide-choix-2026/
/blog/mise-a-jour-google-mars-2026-pme-suisse/
```

Pages secondaires :
```
/a-propos/
/contact/
/mentions-legales/
/politique-de-confidentialite/
```

### A verifier `[GSC]`

Dans **Indexation > Pages**, relever le motif exact pour chacune des 15 URLs. Les motifs attendus et leur lecture :

| Motif Search Console | Interpretation | Renvoie vers |
|---|---|---|
| Page en double, Google n'a pas selectionne la meme page canonique | Duplication confirmee | Section 3 |
| Explorée, actuellement non indexée | Qualite ou autorite jugee insuffisante | Sections 3 et 4 |
| Détectée, actuellement non indexée | Budget de crawl insuffisant | Section 4 |
| Autre page avec balise canonique correcte | Erreur de canonical | A investiguer |

Ce releve tranche entre les deux hypotheses concurrentes (duplication vs autorite) et conditionne l'ordre des chantiers 3 et 4.

---

## 3. Duplication entre les pages villes

### Constat

Part de phrases strictement identiques (segments de plus de 60 caracteres, navigation et pied de page exclus) :

| Paire | Phrases communes | Part de la page la plus courte |
|---|---|---|
| Lausanne / Geneve | 58 | **51 %** |
| Neuchatel / Lausanne | 53 | 46 % |
| Neuchatel / Geneve | 51 | 45 % |
| Neuchatel / Suisse romande | 49 | 43 % |
| Lausanne / Suisse romande | 50 | 43 % |
| Geneve / Suisse romande | 49 | 43 % |
| Neuchatel / Fribourg | 48 | 42 % |
| Neuchatel / La Chaux-de-Fonds | 44 | 39 % |
| Lausanne / Fribourg | 44 | 38 % |
| Lausanne / La Chaux-de-Fonds | 44 | 38 % |
| Geneve / La Chaux-de-Fonds | 43 | 38 % |
| Geneve / Fribourg | 42 | 37 % |
| Fribourg / Suisse romande | 45 | 37 % |
| La Chaux-de-Fonds / Suisse romande | 41 | 35 % |
| Fribourg / La Chaux-de-Fonds | 40 | 34 % |

Chaque page compte entre 114 et 126 phrases longues, pour un volume de 2464 a 2725 mots. Le contenu n'est donc pas mince : il est **repete**.

Correlation notable : les deux seules pages du groupe indexees (Lausanne et Suisse romande) forment aussi la paire au recouvrement le plus fort. Google semble avoir retenu un representant et ecarte les variantes.

### A corriger

Reecrire les blocs mutualises pour que chaque page ville porte un contenu propre. Cible : moins de 20 % de phrases communes entre deux pages villes.

Sont legitimement communs et peuvent rester : navigation, pied de page, grille tarifaire, mentions legales, formulaire.

Doivent devenir specifiques :
- Le tissu economique local et les secteurs dominants
- Les references au marche et a la concurrence locale
- Les exemples et scenarios cites
- Les questions frequentes propres a la zone
- Les titres de sections et les intertitres

### A verifier apres correction

- [ ] Recalculer le taux de phrases communes entre chaque paire (cible : sous 20 %)
- [ ] Verifier que chaque page ville a un H1, un `<title>` et une meta description uniques
- [ ] Confirmer dans Search Console que le motif "Page en double" a disparu
- [ ] Demander une reindexation via l'inspection d'URL pour les 4 pages concernees

---

## 4. Autorite du domaine

### Constat

| Indicateur | Valeur |
|---|---|
| Liens entrants | 2 |
| Domaines referents | 2 |
| Adresses IP referentes | 2 |
| Score de spam des liens | **72 / 100** |
| TLD des domaines referents | `.com` (2) |
| Premiere detection du domaine par les crawlers | 03.07.2026 |

Deux liens seulement, provenant de domaines a score de spam eleve. Le domaine est tres jeune du point de vue des crawlers de liens.

C'est la cause racine la plus probable de l'indexation partielle : sans signal externe, Google alloue un budget de crawl minimal et indexe de maniere selective. Les corrections techniques des sections 5 a 10 ne compenseront pas ce deficit.

### A corriger

Ordre de priorite pour un consultant SEO independant en Suisse romande :

1. **Fiche Google Business Profile** verifiee, complete, avec le lien vers le site. Prealable indispensable pour toute requete locale.
2. **Annuaires professionnels suisses** : local.ch, search.ch, registre du commerce, annuaires cantonaux neuchatelois.
3. **Associations professionnelles** et chambres de commerce (CNCI pour Neuchatel).
4. **Citations locales** coherentes : nom, adresse et telephone strictement identiques partout.
5. **Profils sociaux** avec lien : LinkedIn en priorite.

### A verifier

- [ ] Identifier les 2 liens existants et evaluer s'il faut les desavouer (score de spam a 72)
- [ ] Fiche Google Business Profile creee et verifiee
- [ ] Coherence nom / adresse / telephone entre le site, la fiche GBP et les annuaires
- [ ] Suivi mensuel du nombre de domaines referents

---

## 5. Redirections 301 vers http au lieu de https

### Constat

Toute URL sans barre oblique finale renvoie un en-tete `Location` en clair :

```
GET https://kumo-seo.ch/faq
-> 301 Location: http://kumo-seo.ch/faq/
```

Verifie sur `/faq`, `/contact`, `/a-propos`, `/blog`, `/resultats`, `/consultant-seo`, `/services/audit-seo`. Le comportement est systematique.

Cause : la directive `DirectorySlash` d'Apache reconstruit l'URL a partir du protocole vu par le serveur. Le site etant tres probablement derriere une terminaison TLS, Apache se croit en http.

Consequence : chaine de redirection 301 vers 301, avec retrogradation de protocole a chaque URL sans barre oblique. Gaspillage de budget de crawl, deja rare ici.

### A corriger

Generer la redirection avec la barre oblique soi-meme, en https, avant que `DirectorySlash` n'intervienne. Dans `.htaccess` :

```apache
DirectorySlash Off
RewriteEngine On

# Ajouter la barre oblique finale en forcant https
RewriteCond %{REQUEST_FILENAME} -d
RewriteCond %{REQUEST_URI} !/$
RewriteRule ^(.*)$ https://kumo-seo.ch/$1/ [R=301,L]
```

Alternative si l'acces a la configuration Apache est possible : renseigner `ServerName https://kumo-seo.ch` et activer `UseCanonicalName On`.

**Non teste.** Ces directives doivent etre validees en preproduction : `DirectorySlash Off` mal place peut exposer le listing des repertoires.

### A verifier apres correction

- [ ] `curl -sI https://kumo-seo.ch/faq` renvoie `Location: https://kumo-seo.ch/faq/`
- [ ] Meme controle sur `/contact`, `/a-propos`, `/blog`, `/resultats`, `/consultant-seo`, `/services/audit-seo`
- [ ] `curl -sIL https://kumo-seo.ch/faq` ne montre plus qu'une seule redirection
- [ ] Aucun repertoire ne renvoie de listing : tester `https://kumo-seo.ch/assets/`

---

## 6. Doublons d'URL sur index.html

### Constat

```
https://kumo-seo.ch/index.html       -> 200 (canonical vers /)
https://kumo-seo.ch/faq/index.html   -> 200 (canonical vers /faq/)
```

Chaque page est donc accessible sous deux URLs distinctes. Les balises canoniques sont correctes et limitent la casse, mais les URLs restent explorables et consomment du budget de crawl.

### A corriger

```apache
# Rediriger index.html vers le repertoire parent
RewriteCond %{THE_REQUEST} ^[A-Z]{3,}\s(.*/)index\.html [NC]
RewriteRule ^ %1 [R=301,L]
```

**Non teste.** A valider en preproduction : une regle mal ecrite provoque une boucle de redirection.

### A verifier apres correction

- [ ] `https://kumo-seo.ch/index.html` renvoie 301 vers `https://kumo-seo.ch/`
- [ ] `https://kumo-seo.ch/faq/index.html` renvoie 301 vers `https://kumo-seo.ch/faq/`
- [ ] Aucune boucle : `curl -sIL` s'arrete apres une redirection
- [ ] La page d'accueil et les pages internes repondent toujours 200

---

## 7. Dates lastmod du sitemap

### Constat

Les 27 URLs du sitemap portent la meme valeur : `2026-05-09`.

C'est factuellement faux : les articles de blog sont dates de mars 2026 dans leur propre contenu. Une valeur uniforme et incorrecte pousse Google a ignorer le signal.

### A corriger

Generer `lastmod` a partir de la date de derniere modification reelle de chaque fichier. Si le sitemap est ecrit a la main, le passer en generation automatique au moment du build ou du deploiement.

### A verifier apres correction

- [ ] Les dates `lastmod` different d'une URL a l'autre
- [ ] Elles correspondent aux dates de publication ou de mise a jour visibles sur les pages
- [ ] Format valide W3C Datetime
- [ ] Le sitemap se met a jour tout seul apres un deploiement

---

## 8. La page `/consultant-seo/` est trop legere

### Constat

| Indicateur | `/consultant-seo/` | Moyenne des autres pages |
|---|---|---|
| Volume de texte | **399 mots** | 1769 a 2725 mots |
| Liens internes entrants | **8** | 23 a 27 |

Cette page sert de hub vers les 6 pages villes. Elle est la moins fournie et la moins liee du site, alors qu'elle devrait concentrer et redistribuer la valeur vers les pages locales, dont 4 sur 6 ne sont pas indexees.

Pour comparaison, `/mentions-legales/` fait le meme volume (399 mots) et recoit 26 liens internes.

### A corriger

- Etoffer le contenu au niveau des autres pages de service (autour de 1500 mots)
- Ajouter le lien vers cette page dans la navigation principale ou le pied de page, pour passer de 8 a 27 liens entrants
- Structurer explicitement la redistribution vers les 6 pages villes, avec des ancres descriptives et differenciees

### A verifier apres correction

- [ ] Volume de texte superieur a 1200 mots
- [ ] Liens internes entrants superieurs a 20
- [ ] Chaque page ville recoit un lien depuis ce hub, avec une ancre unique
- [ ] La page reste indexee apres modification

---

## 9. Codes de reponse sur `/audit/` et `/kit/`

### Constat

```
https://kumo-seo.ch/audit/  -> 403
https://kumo-seo.ch/kit/    -> 403
```

Les deux chemins sont en `Disallow` dans `robots.txt`, l'impact est donc limite. Mais un 403 signale a Google une ressource existante dont l'acces est refuse : l'URL reste candidate au crawl, contrairement a un 404 ou un 410.

Secondaire : lister ces chemins dans `robots.txt` les rend publics. Pour des repertoires prives, c'est contre-productif.

### A corriger

- Si ces repertoires doivent rester prives : renvoyer 404, et les retirer de `robots.txt`
- S'ils sont destines a des clients : les proteger par authentification et les retirer de `robots.txt`
- Le fichier `robots.txt` liste aussi `/README.md`, `/DEPLOY.md`, `/METHODOLOGIE-SEO.md`, `/DESIGN_SYSTEM.md`, `/kumo-keyword-placement.md`, `/IMAGES-PROMPT.md`. **Verifier si ces fichiers sont reellement accessibles en ligne** : le cas echeant, les supprimer du serveur plutot que de les signaler dans `robots.txt`.

### A verifier apres correction

- [ ] `/audit/` et `/kit/` renvoient 404 ou sont proteges par authentification
- [ ] Aucun fichier `.md` de travail n'est accessible publiquement
- [ ] `robots.txt` ne revele plus de chemins prives
- [ ] `robots.txt` conserve la ligne `Sitemap: https://kumo-seo.ch/sitemap.xml`

---

## 10. Variantes de sitemap en 404

### Constat

```
https://kumo-seo.ch/sitemap.xml        -> 200 (27 URLs)
https://kumo-seo.ch/sitemap-index.xml  -> 404
https://kumo-seo.ch/sitemap-0.xml      -> 404
```

Sans consequence tant que seul `/sitemap.xml` est declare, ce qui est le cas dans `robots.txt`.

### A verifier `[GSC]`

- [ ] Dans **Indexation > Sitemaps**, verifier qu'aucune variante `sitemap-index.xml` ou `sitemap-0.xml` n'a ete soumise par le passe
- [ ] Un seul sitemap soumis, en statut "Reussite", avec 27 URLs decouvertes

---

## 11. Points deja conformes

Verifie et sans probleme :

- Les 27 URLs du sitemap repondent 200
- Balises canoniques auto-referentes correctes sur les 27 pages
- `robots` a `index,follow,max-image-preview:large,max-snippet:-1` sur les 27 pages
- HTTPS actif avec HSTS (`max-age=31536000; includeSubDomains`)
- `http://kumo-seo.ch/` redirige en 301 vers `https://kumo-seo.ch/`
- `https://www.kumo-seo.ch/` redirige en 301 vers `https://kumo-seo.ch/`
- Une URL inexistante renvoie bien 404, avec une page 404 en `noindex,follow`
- URLs en minuscules : `/FAQ/` renvoie 404, pas de doublon de casse
- En-tetes de securite presents : `X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`
- `robots.txt` accessible et declarant le sitemap
- **Aucune page orpheline** : toutes les pages recoivent des liens internes
- Volume de contenu suffisant partout sauf `/consultant-seo/` : de 794 a 2725 mots
- Titres et meta descriptions uniques sur les 27 pages

---

## 12. Ordre d'execution recommande

**Etape 1 - Debloquer**
1. Identifier le repo de production (section 0)
2. Relever les motifs de non-indexation dans Search Console (section 2)

**Etape 2 - Corrections techniques, rapides et sans risque de contenu**
3. Redirections https (section 5)
4. `index.html` (section 6)
5. `lastmod` (section 7)
6. `/audit/`, `/kit/` et fichiers `.md` exposes (section 9)

**Etape 3 - Contenu, selon le verdict de Search Console**
7. Si le motif est "Page en double" : reecriture des pages villes (section 3)
8. Renforcement de `/consultant-seo/` (section 8)

**Etape 4 - Fond, en continu**
9. Google Business Profile et citations locales (section 4)
10. Acquisition de liens et suivi mensuel

---

## 13. Controle final

Apres l'etape 2 :

```bash
# Redirections propres, une seule etape, en https
for p in faq contact a-propos blog resultats consultant-seo services/audit-seo; do
  curl -sI "https://kumo-seo.ch/$p" | grep -i '^location'
done

# index.html redirige
curl -sI https://kumo-seo.ch/index.html | grep -i '^location'
curl -sI https://kumo-seo.ch/faq/index.html | grep -i '^location'

# Chemins prives
for p in audit/ kit/ README.md DEPLOY.md METHODOLOGIE-SEO.md; do
  printf '%-28s ' "$p"; curl -so /dev/null -w '%{http_code}\n' "https://kumo-seo.ch/$p"
done

# Dates lastmod distinctes
curl -s https://kumo-seo.ch/sitemap.xml | grep -o '<lastmod>[^<]*' | sort -u | wc -l
```

Dans Search Console, 2 a 4 semaines apres les corrections :

- [ ] Le nombre de pages indexees a progresse au-dela de 12
- [ ] Les 4 pages villes manquantes sont passees en "Indexée"
- [ ] Le hub `/blog/` est indexe
- [ ] Aucune nouvelle erreur dans **Indexation > Pages**
- [ ] Le sitemap reste en statut "Reussite" avec 27 URLs

---

## Annexe - Volume de contenu par page

| URL | Mots | Liens internes entrants | Index |
|---|---|---|---|
| `/` | 1769 | 27 | oui |
| `/services/audit-seo/` | 2255 | 27 | oui |
| `/services/accompagnement-seo/` | 2309 | 27 | oui |
| `/services/creation-site-web/` | 2497 | 27 | oui |
| `/consultant-seo/` | **399** | **8** | oui |
| `/consultant-seo-suisse-romande/` | 2725 | 26 | oui |
| `/consultant-seo-neuchatel/` | 2464 | 27 | **non** |
| `/consultant-seo-lausanne/` | 2545 | 27 | oui |
| `/consultant-seo-geneve/` | 2544 | 27 | **non** |
| `/consultant-seo-fribourg/` | 2658 | 23 | **non** |
| `/consultant-seo-la-chaux-de-fonds/` | 2506 | 27 | **non** |
| `/a-propos/` | 944 | 27 | **non** |
| `/resultats/` | 1295 | 27 | oui |
| `/faq/` | 1359 | 27 | oui |
| `/contact/` | 878 | 27 | **non** |
| `/blog/` | 832 | 27 | **non** |
| `/blog/cout-mandat-seo-suisse-2026/` | 2446 | 9 | **non** |
| `/blog/audit-seo-pourquoi-indispensable/` | 2192 | 7 | **non** |
| `/blog/audit-seo-guide-complet-pme-suisse/` | 2610 | 6 | **non** |
| `/blog/pagespeed-insights-core-web-vitals-guide/` | 2544 | 8 | **non** |
| `/blog/agence-web-neuchatel-guide-choix-2026/` | 2264 | 3 | **non** |
| `/blog/creer-site-internet-pme-suisse-2026/` | 2624 | 5 | oui |
| `/blog/mise-a-jour-google-mars-2026-pme-suisse/` | 1917 | 3 | **non** |
| `/blog/site-invisible-google-pme-suisse/` | 1913 | 5 | oui |
| `/blog/freelance-seo-vs-agence-suisse/` | 1825 | 6 | oui |
| `/mentions-legales/` | 399 | 26 | **non** |
| `/politique-de-confidentialite/` | 794 | 26 | **non** |

Colonne "Index" : presence observee via `site:` sur Google.ch le 28.07.2026. A confirmer dans Search Console.
