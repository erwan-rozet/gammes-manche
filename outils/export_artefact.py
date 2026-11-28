#!/usr/bin/env python3
"""Découpe le HTML de l'artefact Claude (un seul fichier) en site statique.

Usage : python3 outils/export_artefact.py chemin/vers/artefact.html
Écrit index.html, css/style.css et js/app.js à la racine du dépôt.
"""
import pathlib, re, sys

# Adresse publique du site, sans barre finale. À changer le jour où un domaine perso est branché.
URL_SITE = "https://gammes-manche.vercel.app"

RACINE = pathlib.Path(__file__).resolve().parent.parent
src = pathlib.Path(sys.argv[1]).read_text(encoding="utf-8")

css = re.search(r"<style>\n?(.*?)</style>", src, re.S).group(1)
js = re.search(r"<script>\n?(.*?)</script>", src, re.S).group(1)
body = re.search(r"<body>\n?(.*?)<script>", src, re.S).group(1).rstrip()

TETE = f"""<!DOCTYPE html>
<html lang="fr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Gammes et barrés au manche</title>
<meta name="description" content="Outil interactif pour apprendre le manche de la guitare : intervalles, gammes et modes, positions, barrés, triades, CAGED, analyse de grille et improvisation.">
<meta name="theme-color" content="#f2f3f6" media="(prefers-color-scheme: light)">
<meta name="theme-color" content="#0e1016" media="(prefers-color-scheme: dark)">
<meta property="og:type" content="website">
<meta property="og:locale" content="fr_FR">
<meta property="og:title" content="Gammes et barrés au manche">
<meta property="og:description" content="Gammes, positions, barrés, triades et CAGED sur un manche interactif, avec le son de chaque note.">
<meta property="og:url" content="{URL_SITE}/">
<meta property="og:image" content="{URL_SITE}/og.jpg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="Manche de guitare : blues mineur de La en position 1, tonique en rouge, tierce en ambre, quinte en vert, septième en rose, blue note en bleu.">
<meta name="twitter:card" content="summary_large_image">
<link rel="canonical" href="{URL_SITE}/">
<link rel="icon" href="favicon.ico" sizes="48x48">
<link rel="icon" href="favicon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="apple-touch-icon.png">
<link rel="preload" href="fonts/ibm-plex-sans-latin.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="fonts.css">
<link rel="stylesheet" href="css/style.css">
</head>
<body>
"""

PIED = """
<footer class="site-foot">
  <p>Découpage rectangles et piles inspiré de la méthode <a href="https://fretscience.com/tools/scale-visualizer">Fret Science</a>.</p>
</footer>
<noscript><p class="noscript">Cet outil a besoin de JavaScript pour dessiner le manche.</p></noscript>
<script src="js/app.js"></script>
</body>
</html>
"""

CSS_SITE = """
.site-foot{max-width:1180px; margin:0 auto; padding:0 20px 40px; color:var(--muted); font-size:13px}
.site-foot a{color:inherit}
.noscript{max-width:1180px; margin:0 auto 40px; padding:0 20px; font-weight:600}
"""

(RACINE / "css").mkdir(exist_ok=True)
(RACINE / "js").mkdir(exist_ok=True)
(RACINE / "css/style.css").write_text(css.rstrip() + "\n" + CSS_SITE, encoding="utf-8")
(RACINE / "js/app.js").write_text(js.rstrip() + "\n", encoding="utf-8")
(RACINE / "index.html").write_text(TETE + body + "\n" + PIED, encoding="utf-8")
print("Site régénéré :", RACINE)
