#!/usr/bin/env python3
"""
A megosztasi kep (og-kep.png, 1200x630) ujrarajzolasa, Kocka-arculat.
A kep forrasa a scripts/og_kep.html (sima HTML, a Rubik betuvel az assets mappabol);
ezt egy fej nelkuli bongeszo lefotozza.
Futtatas (csak ha a kep tartalma valtozik):
    python -m pip install playwright && python -m playwright install chromium
    python scripts/og_kep.py
Ha a kep valtozik, a build.py-ban az og-kep.png?v=... szamat is emeld meg,
kulonben a Facebook es az uzenetkuldok meg a regit mutatjak.
"""
import os
from playwright.sync_api import sync_playwright

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
FORRAS = os.path.join(ROOT, "scripts", "og_kep.html")

with sync_playwright() as p:
    b = p.chromium.launch()
    pg = b.new_page(viewport={"width": 1200, "height": 630})
    pg.goto("file:///" + FORRAS.replace("\\", "/"))
    pg.wait_for_timeout(500)
    pg.screenshot(path=os.path.join(ROOT, "og-kep.png"))
    b.close()
print("   og-kep.png")
