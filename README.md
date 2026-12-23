# Comprendre le manche de la guitare

Outil interactif pour apprendre le manche de la guitare : intervalles, octaves, construction des accords, gammes et modes (positions, rectangles et piles, diagonales), barrés, triades et sixtes, arpèges par paires de cordes, CAGED, analyse de grille et improvisation, métronome et accordeur (micro ou à l'oreille).

Site statique, sans build ni dépendance : HTML, CSS et JavaScript vanilla, polices auto-hébergées (aucun appel à un service tiers), vraies notes de guitare enregistrées, servies par le site.

## Structure

```
index.html          page
mentions-legales.html   mentions légales
css/style.css       styles
js/app.js           logique, dessin du manche, son
js/theme.js         bouton thème clair / sombre (choix mémorisé dans le navigateur)
fonts.css, fonts/   police Barlow (licence SIL OFL)
sons/               notes de guitare en MP3 : classique/<corde>-<case>.mp3 (0 = Mi grave), acier et electrique/<note MIDI><prise a ou b>.mp3
sons/clic/          percussions du métronome en WAV (domaine public, CC0), attaque calée à moins de 2 ms du début
img/                matières de la façade d'ampli (vinyle, métal brossé, toile), pièces rendues en 3D (potard, pédale, prises, leviers, bouton de corde), vis et voyants
favicon.svg, favicon.ico, apple-touch-icon.png
og.jpg              image d'aperçu de partage (1200 x 630)
vercel.json         en-têtes de sécurité (CSP, micro réservé au site), cache
.vercelignore       fichiers du dépôt non publiés (outils, README)
outils/og_image.js          régénère og.jpg depuis le site
```

## Tester en local

```
python3 -m http.server 8000
```

puis ouvrir http://localhost:8000.

## Modifier le site

Les fichiers du dépôt sont la seule source : modifier directement `index.html`, `css/style.css`, `js/app.js`, `mentions-legales.html`.

Après un changement de `css/style.css`, `fonts.css`, `js/app.js` ou `js/theme.js`, incrémenter le `?v=` de leur lien dans `index.html` et `mentions-legales.html`, sinon les navigateurs peuvent garder l'ancienne version en cache.

## Image d'aperçu de partage

`og.jpg` est un rendu du vrai manche (Apprendre, chapitre 6, blues mineur de La). Pour la refaire après un changement visuel, avec Node et Playwright installés :

```
python3 -m http.server 8000
node outils/og_image.js
```

## Sons de guitare

Prises sans mention obligatoire : University of Iowa Musical Instrument Samples (classique, une prise par corde et par case, libre sans restriction), Black And Green Guitars de Karoryfer (électrique, une prise par demi-ton, CC0), Shinyguitar de Karoryfer (acier, CC0). Chaque note est débarrassée du grondement grave, accordée, équilibrée en volume et en brillance d'une case à l'autre puis encodée en MP3 mono 96 kbit/s. À la lecture, chaque corde ne joue qu'une note à la fois. Les fichiers sont mis en cache un an : pour en remplacer un, changer son nom ou celui du dossier.

## Changer de domaine

Adresse actuelle : `https://mancheguitare.vercel.app`. Elle est écrite dans `index.html` (canonical, og:url, og:image) et `mentions-legales.html` (canonical).

Pour brancher un domaine perso :

1. Acheter le domaine chez un registrar (ou directement depuis Vercel, qui gère alors le DNS).
2. Vercel, projet, Settings, Domains : ajouter le domaine et sa variante `www`, avec redirection de `www` vers le domaine nu.
3. Chez le registrar, créer les enregistrements DNS que Vercel affiche (en général un `A` sur `@` et un `CNAME` sur `www`). Attendre que Vercel passe le domaine en « Valid Configuration » ; le certificat HTTPS est automatique.
4. Remplacer l'adresse dans les deux fichiers ci-dessus, pousser.
5. Vérifier l'aperçu de partage (og:image) avec l'outil de débogage d'un réseau social.

## Déployer

Vercel : importer le dépôt GitHub, préréglage « Other », aucune commande de build, dossier de sortie à la racine. Chaque push sur `main` met le site à jour, chaque branche a son aperçu.

GitHub Pages : Settings, Pages, source « Deploy from a branch », branche `main`, dossier `/ (root)`.

## Mentions légales

`mentions-legales.html`, liée dans le pied de page, donne l'éditeur (nom et e-mail de contact), l'hébergeur (Vercel Inc.) et indique qu'il n'y a aucun cookie ni mesure d'audience.

Si un jour une mesure d'audience ou un service tiers est ajouté, mettre à jour la section « Données personnelles et cookies » et vérifier le besoin d'un bandeau de consentement.
