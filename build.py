#!/usr/bin/env python3
"""Regroupe index.html + css/style.css + js/*.js en un seul fichier dist/index.html.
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

html = lire("index.html")

def css_sub(m):
    c = lire(m.group(1))
    return "<style>\n" + (min_css(c) if MIN_CSS else c.strip("\n")) + "\n</style>"
html = re.sub(r'<link rel="stylesheet" href="(css/[^"]+)">', css_sub, html)

def js_sub(m):
    j = lire(m.group(1)).strip("\n").replace("</script", "<\\/script")
    return "<script>\n" + j + "\n</script>"
html = re.sub(r'<script src="(js/[^"]+)"></script>', js_sub, html)

DIST.mkdir(exist_ok=True)
(DIST / "index.html").write_text(html, encoding="utf-8")
for d in ("lang",):
    if (ROOT / d).is_dir():
        shutil.rmtree(DIST / d, ignore_errors=True)
        shutil.copytree(ROOT / d, DIST / d)
for f in ROOT.glob("*.svg"):
    shutil.copy(f, DIST / f.name)
print("dist/index.html :", len(html.encode("utf-8")), "octets")
