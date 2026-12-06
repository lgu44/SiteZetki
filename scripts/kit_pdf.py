"""Imprime le kit presse du site construit (_site/kit/) en PDF A4.

Usage : python scripts/kit_pdf.py _site
Résultat : _site/kit-presse-zetki.pdf (le bouton « Télécharger le kit presse » du site pointe dessus).
"""
import functools
import http.server
import sys
import threading
from pathlib import Path

from playwright.sync_api import sync_playwright


def main() -> None:
    site = Path(sys.argv[1] if len(sys.argv) > 1 else "_site").resolve()
    sortie = site / "kit-presse-zetki.pdf"
    if not (site / "kit" / "index.html").exists():
        sys.exit(f"Page du kit introuvable dans {site} : lancez d'abord « npm run build ».")

    class Silencieux(http.server.SimpleHTTPRequestHandler):
        def log_message(self, *args):
            pass

    gestionnaire = functools.partial(Silencieux, directory=str(site))
    serveur = http.server.ThreadingHTTPServer(("127.0.0.1", 0), gestionnaire)
    threading.Thread(target=serveur.serve_forever, daemon=True).start()
    adresse = f"http://127.0.0.1:{serveur.server_address[1]}/kit/"

    try:
        with sync_playwright() as pw:
            navigateur = pw.chromium.launch()
            page = navigateur.new_page()
            page.goto(adresse, wait_until="networkidle")
            page.evaluate("document.fonts.ready")
            page.emulate_media(media="print")
            page.pdf(path=str(sortie), format="A4", print_background=True, prefer_css_page_size=True,
                     margin={"top": "0", "right": "0", "bottom": "0", "left": "0"})
            navigateur.close()
    finally:
        serveur.shutdown()
    print(f"Kit presse : {sortie} ({sortie.stat().st_size // 1024} Ko)")


if __name__ == "__main__":
    main()
