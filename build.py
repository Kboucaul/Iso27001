"""
Construit index.html : l'application complète en un seul fichier.

    python3 build.py

- Tous les fichiers .js de src/ (sous-dossiers compris) sont assemblés dans
  l'ordre de leur NOM de fichier (00_…, 10_…, 30a_…, 99_…), quel que soit le
  dossier. Le préfixe numérique fixe donc l'ordre de chargement.
- src/styles/*.css est inséré dans la balise <style>.
- Le résultat ne dépend d'aucun outil : pas de bundler, pas de dépendance.
"""
import glob
import os
import sys

ROOT = os.path.dirname(os.path.abspath(__file__))
SRC = os.path.join(ROOT, "src")


def read(path):
    with open(path, encoding="utf-8") as f:
        return f.read()


def js_files():
    files = glob.glob(os.path.join(SRC, "**", "*.js"), recursive=True)
    names = [os.path.basename(f) for f in files]
    doubles = {n for n in names if names.count(n) > 1}
    if doubles:
        sys.exit(f"Noms de fichiers en double (l'ordre serait ambigu) : {sorted(doubles)}")
    return sorted(files, key=os.path.basename)


def bundle_js():
    parts = []
    for f in js_files():
        rel = os.path.relpath(f, ROOT).replace(os.sep, "/")
        parts.append(f"// ─── {rel} ───\n{read(f)}")
    return "\n".join(parts)


def bundle_css():
    files = sorted(glob.glob(os.path.join(SRC, "styles", "*.css")))
    return "\n".join(read(f) for f in files)


HTML = """<!DOCTYPE html>
<!-- © 2026 Kévin Boucault. Tous droits réservés. Reproduction ou réutilisation interdites sans autorisation écrite. -->
<html lang="fr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Cahier de l'apprentissage · ISO 27001 Lead Implementer</title>
<link rel="apple-touch-icon" href="apple-touch-icon.png?v=2">
<link rel="icon" type="image/png" sizes="192x192" href="icon-192.png">
<link rel="manifest" href="manifest.webmanifest">
<meta name="apple-mobile-web-app-title" content="Cahier ISO 27001">
<meta name="apple-mobile-web-app-capable" content="yes">
<meta name="mobile-web-app-capable" content="yes">
<meta name="theme-color" content="#ffcf1a">
<meta name="description" content="Cahier de l'apprentissage pour réussir la certification ISO/IEC 27001 Lead Implementer : cours, mini-jeux, ateliers simulés (risques, DdA, crise, sauvegardes, accès, audit), Annexe A en 3D, Ascension de 500 questions, Bulles de mots et examen blanc de 80 questions.">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Nunito:wght@400;600;700;800&family=Patrick+Hand&display=swap" rel="stylesheet">
<style>
__CSS__
</style>
</head>
<body>
<header class="top"><div class="wrap"><button class="logo" id="logo" aria-label="Accueil"><b><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="#1d2b4f" stroke-width="2.4" stroke-linejoin="round"><path d="M12 2l8 3v6c0 5-3.5 9-8 11-4.5-2-8-6-8-11V5z"/><path d="M9 12l2 2 4-4"/></svg></b><span class="lt1">Cahier de l'apprentissage</span><span class="lt2">ISO 27001</span></button><div class="stats" id="stats"></div></div></header>
<main id="app"><div class="wrap"><p style="margin-top:40px;font-weight:800">Chargement du cahier…</p></div></main>
<script>
__JS__
document.getElementById('logo').onclick = () => go(home);
</script>
</body>
</html>
"""


def main():
    html = HTML.replace("__CSS__", bundle_css()).replace("__JS__", bundle_js())
    out = os.path.join(ROOT, "index.html")
    with open(out, "w", encoding="utf-8") as f:
        f.write(html)
    print(f"index.html : {len(html) // 1024} Ko, {len(js_files())} fichiers JS")


if __name__ == "__main__":
    main()
