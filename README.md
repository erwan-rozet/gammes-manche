# Gammes et barrés au manche

Outil interactif pour apprendre le manche de la guitare : intervalles, octaves, construction des accords, gammes et modes (positions, rectangles et piles, diagonales), barrés, triades, CAGED, analyse de grille et improvisation avec métronome.

Site statique, sans build ni dépendance : HTML, CSS et JavaScript vanilla, polices auto-hébergées (aucun appel à un service tiers), son généré dans le navigateur.

## Structure

```
index.html          page
css/style.css       styles
js/app.js           logique, dessin du manche, son
fonts.css, fonts/   polices Bricolage Grotesque, IBM Plex Sans et Mono (licence SIL OFL)
favicon.svg, favicon.ico, apple-touch-icon.png
og.jpg              image d'aperçu de partage (1200 x 630)
vercel.json         en-têtes de sécurité (CSP), cache
.vercelignore       fichiers du dépôt non publiés (outils, README)
outils/export_artefact.py   régénère le site depuis le HTML de l'artefact Claude
outils/og_image.js          régénère og.jpg depuis le site
```

## Tester en local

```
python3 -m http.server 8000
```

puis ouvrir http://localhost:8000.

## Mettre à jour depuis l'artefact

L'outil est d'abord travaillé comme artefact Claude (un seul fichier HTML). Pour reporter une nouvelle version :

```
python3 outils/export_artefact.py ~/Téléchargements/index.html
```

## Image d'aperçu de partage

`og.jpg` est un rendu du vrai manche (Apprendre, chapitre 6, blues mineur de La). Pour la refaire après un changement visuel, avec Node et Playwright installés :

```
python3 -m http.server 8000
node outils/og_image.js
```

## Changer de domaine

L'adresse du site est écrite dans `URL_SITE`, en tête de `outils/export_artefact.py` (URL canonique, og:url, og:image).

Pour brancher un domaine perso (par exemple `gammes-manche.fr`) :

1. Acheter le domaine chez un registrar (ou directement depuis Vercel, qui gère alors le DNS).
2. Vercel, projet, Settings, Domains : ajouter `gammes-manche.fr` et `www.gammes-manche.fr`, avec redirection de `www` vers le domaine nu.
3. Chez le registrar, créer les enregistrements DNS que Vercel affiche (en général un `A` sur `@` et un `CNAME` sur `www`). Attendre que Vercel passe le domaine en « Valid Configuration » ; le certificat HTTPS est automatique.
4. Remplacer `URL_SITE` par `https://gammes-manche.fr`, relancer l'export, pousser.
5. Vérifier l'aperçu de partage (og:image) avec l'outil de débogage d'un réseau social, l'ancienne adresse `vercel.app` continuant de fonctionner.

## Déployer

Vercel : importer le dépôt GitHub, préréglage « Other », aucune commande de build, dossier de sortie à la racine. Chaque push sur `main` met le site à jour, chaque branche a son aperçu.

GitHub Pages : Settings, Pages, source « Deploy from a branch », branche `main`, dossier `/ (root)`.

## Avant l'ouverture au public

- Mentions légales : obligatoires en France pour un site public (éditeur, hébergeur). Un particulier peut ne publier que les coordonnées de l'hébergeur s'il a communiqué son identité à celui-ci.
- Aucun cookie ni mesure d'audience pour l'instant : pas de bandeau de consentement nécessaire.

## Crédits

Découpage rectangles et piles inspiré de la méthode [Fret Science](https://fretscience.com/tools/scale-visualizer).
