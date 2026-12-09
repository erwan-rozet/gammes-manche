# Gammes et barrés au manche

Outil interactif pour apprendre le manche de la guitare : intervalles, octaves, construction des accords, gammes et modes (positions, rectangles et piles, diagonales), barrés, triades et sixtes, CAGED, analyse de grille et improvisation avec métronome.

Site statique, sans build ni dépendance : HTML, CSS et JavaScript vanilla, polices auto-hébergées (aucun appel à un service tiers), son généré dans le navigateur.

## Structure

```
index.html          page
mentions-legales.html   mentions légales (générée par l'export)
css/style.css       styles
js/app.js           logique, dessin du manche, son
fonts.css, fonts/   polices Bricolage Grotesque, IBM Plex Sans et Mono (licence SIL OFL)
favicon.svg, favicon.ico, apple-touch-icon.png
og.jpg              image d'aperçu de partage (1200 x 630)
vercel.json         en-têtes de sécurité (CSP), cache
.vercelignore       fichiers du dépôt non publiés (outils, README)
outils/export_artefact.py   régénère le site (index et mentions légales) depuis le fichier source HTML
outils/og_image.js          régénère og.jpg depuis le site
```

## Tester en local

```
python3 -m http.server 8000
```

puis ouvrir http://localhost:8000.

## Mettre à jour depuis le fichier source

L'outil est d'abord travaillé dans un seul fichier HTML (le fichier source). Pour reporter une nouvelle version :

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

L'adresse du site est écrite dans `URL_SITE`, en tête de `outils/export_artefact.py` (URL canonique de l'accueil et des mentions légales, og:url, og:image).

Pour brancher un domaine perso (par exemple `gammes-manche.fr`) :

1. Acheter le domaine chez un registrar (ou directement depuis Vercel, qui gère alors le DNS).
2. Vercel, projet, Settings, Domains : ajouter `gammes-manche.fr` et `www.gammes-manche.fr`, avec redirection de `www` vers le domaine nu.
3. Chez le registrar, créer les enregistrements DNS que Vercel affiche (en général un `A` sur `@` et un `CNAME` sur `www`). Attendre que Vercel passe le domaine en « Valid Configuration » ; le certificat HTTPS est automatique.
4. Remplacer `URL_SITE` par `https://gammes-manche.fr`, relancer l'export, pousser.
5. Vérifier l'aperçu de partage (og:image) avec l'outil de débogage d'un réseau social, l'ancienne adresse `vercel.app` continuant de fonctionner.

## Déployer

Vercel : importer le dépôt GitHub, préréglage « Other », aucune commande de build, dossier de sortie à la racine. Chaque push sur `main` met le site à jour, chaque branche a son aperçu.

GitHub Pages : Settings, Pages, source « Deploy from a branch », branche `main`, dossier `/ (root)`.

## Mentions légales

`mentions-legales.html`, liée dans le pied de page, est générée par `outils/export_artefact.py` (constante `MENTIONS`) : la modifier là, pas dans le fichier généré. Elle donne l'éditeur (nom et e-mail de contact), l'hébergeur (Vercel Inc.) et indique qu'il n'y a aucun cookie ni mesure d'audience.

Si un jour une mesure d'audience ou un service tiers est ajouté, mettre à jour la section « Données personnelles et cookies » et vérifier le besoin d'un bandeau de consentement.

## Crédits

Découpage rectangles et piles inspiré de la méthode [Fret Science](https://fretscience.com/tools/scale-visualizer).
