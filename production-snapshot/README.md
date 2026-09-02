# Snapshot de production - kumo-seo.ch

Copie integrale du site en ligne, recuperee le 2026-09-02 par mirroring HTTPS
depuis https://kumo-seo.ch (le code source d'origine avait ete perdu ; seul le
build restait sur l'hebergement Infomaniak).

## Pourquoi ce dossier existe

Le projet Astro a la racine de ce depot (10 pages) n'est PAS le site en ligne.
Le site en production compte 28 pages et un design different. Sans cette copie,
une mise en ligne du projet Astro aurait supprime 18 pages, dont tout le blog.

Ce dossier est la **reference de ce qui est reellement en ligne**.

## Contenu recupere (68 fichiers, 2.5 Mo)

| Categorie | Detail |
|---|---|
| Pages | 28 fichiers `index.html` |
| Scripts | 14 fichiers `assets/*.js` |
| Images | 17 SVG blog + 3 PNG favicon + 1 SVG favicon |
| Polices | 3 `.woff2` (Sora, Instrument Serif, JetBrains Mono) |
| SEO | `robots.txt`, `sitemap.xml` |

Les 28 pages : accueil, a-propos, resultats, faq, contact, cgv,
mentions-legales, politique-de-confidentialite, 3 pages services,
7 pages locales `consultant-seo-*`, blog + 9 articles.

Le CSS est inline dans chaque page (balise `<style>`), il n'y a aucun `.css`.

## Ce qui n'a PAS pu etre recupere en HTTPS

Ces fichiers existent sur le serveur mais renvoient 403 (bloques publiquement) :
`.htaccess`, `/audit/`, `/kit/`, `design-system.html`, `DESIGN_SYSTEM.md`,
`METHODOLOGIE-SEO.md`, `kumo-keyword-placement.md`, `README.md`, `DEPLOY.md`,
`IMAGES-PROMPT.md`.

Pour les recuperer : telechargement FTP du dossier `web/` depuis le Manager
Infomaniak (FileZilla). Le `.htaccess` compte - il porte les regles de
redirection et les blocages 403.

## Limite

C'est le rendu final, pas le code source d'origine. Le HTML est minifie et
sur une seule ligne. Les pages sont deployables telles quelles, mais peu
maintenables a la main.
