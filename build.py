#!/usr/bin/env python3
"""Regroupe index.html + css/style.css + data/*.js + js/*.js en un seul fichier dist/index.html.
Usage : python build.py [--min-css]
Les langues (lang/*.js) restent des fichiers séparés, chargés à la demande ; dist/lang est copié."""
import re, sys, shutil
from pathlib import Path

ROOT = Path(__file__).resolve().parent
DIST = ROOT / "dist"
MIN_CSS = "--min-css" in sys.argv

def lire(p):
    return (ROOT / p).read_text(encoding="utf-8")

def min_css(c):
    c = re.sub(r"/\*.*?\*/", "", c, flags=re.S)
    c = re.sub(r"\s+", " ", c)
    c = re.sub(r"\s*([{};,>])\s*", r"\1", c)
    return c.replace(";}", "}").strip()


def lire_txt(p):
    out = []
    for l in (ROOT / p).read_text(encoding="utf-8").splitlines():
        l = l.strip()
        if l and not l.startswith("#"):
            out.append(l)
    return out

def bloc_js(nom, items, com):
    import json
    lignes, cur = [], "  "
    for x in items:
        tok = json.dumps(x, ensure_ascii=False) + ","
        if len(cur) + len(tok) + 1 > 100:
            lignes.append(cur.rstrip()); cur = "  "
        cur += tok + " "
    lignes.append(cur.rstrip().rstrip(","))
    return "/* " + com + " */\nvar " + nom + "=[\n" + "\n".join(lignes) + "\n];\n"

def gen_joueurs():
    l44 = lire_txt("data/joueurs/L44.txt")
    l4l = lire_txt("data/joueurs/L4L.txt")
    (ROOT / "data" / "joueurs.js").write_text(
        "/* GÉNÉRÉ par build.py à partir de data/joueurs/L44.txt et L4L.txt : ne pas éditer à la main.\n"
        "   Sert de repli quand la page est ouverte sans serveur (file://). Chargé avant js/*.js. */\n"
        + bloc_js("LISTE_JOUEURS_DEFAUT", l44, "Liste de base (L44)")
        + bloc_js("LISTE_L4L", l4l, "Liste L4L"), encoding="utf-8")
    print("data/joueurs.js :", len(l44), "+", len(l4l), "prénoms")

gen_joueurs()

html = lire("index.html")

def css_sub(m):
    c = lire(m.group(1))
    return "<style>\n" + (min_css(c) if MIN_CSS else c.strip("\n")) + "\n</style>"
html = re.sub(r'<link rel="stylesheet" href="(css/[^"]+)">', css_sub, html)

def js_sub(m):
    j = lire(m.group(1)).strip("\n").replace("</script", "<\\/script")
    if m.group(1).startswith("data/"):
        j = "window.JOUEURS_INLINE=1;\n" + j
    return "<script>\n" + j + "\n</script>"
html = re.sub(r'<script src="((?:js|data)/[^"]+)"></script>', js_sub, html)

DIST.mkdir(exist_ok=True)
(DIST / "index.html").write_text(html, encoding="utf-8")
for d in ("lang",):
    if (ROOT / d).is_dir():
        shutil.rmtree(DIST / d, ignore_errors=True)
        shutil.copytree(ROOT / d, DIST / d)
for f in ROOT.glob("*.svg"):
    shutil.copy(f, DIST / f.name)

# Fichiers PWA : manifeste, service worker et icônes
for nom in ("manifest.webmanifest", "sw.js"):
    if (ROOT / nom).is_file():
        shutil.copy(ROOT / nom, DIST / nom)
if (ROOT / "icons").is_dir():
    shutil.rmtree(DIST / "icons", ignore_errors=True)
    shutil.copytree(ROOT / "icons", DIST / "icons")
print("dist/index.html :", len(html.encode("utf-8")), "octets")
