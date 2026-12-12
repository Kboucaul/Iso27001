# Tests automatiques (Playwright, largeur iPhone)

```
pip install playwright && python3 -m playwright install chromium
python3 build.py
python3 tests/test_contenu.py "$PWD"           # intégrité du contenu, rendu de chaque exercice, solutions des ateliers, Ascension
python3 tests/test_ateliers.py "$PWD"          # joue la solution de référence de plusieurs scénarios par l'interface
python3 tests/test_parcours.py "$PWD" captures # parcours complet + captures d'écran (ajouter « dark » pour le mode sombre)
```
