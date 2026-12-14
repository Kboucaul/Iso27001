# Cahier de l'apprentissage · ISO 27001 Lead Implementer

Application de révision de la certification **PECB ISO/IEC 27001 Lead Implementer** : cours complets, mini-jeux,
ateliers simulés, Bulles de mots, Ascension de 500 questions et examen blanc au format de l'examen (80 QCM à 3 choix, 3 h, 70 %).
Tout tient dans **un seul fichier HTML** (`index.html`), installable sur l'écran d'accueil d'un téléphone et utilisable hors ligne.

Site : https://kboucaul.github.io/iso27001/

## Contenu

- **19 modules** rangés par domaine PECB (1 à 7), chacun avec cours, glossaire et au moins 45 exercices.
- **Référentiel** : les 93 mesures de l'Annexe A (`CTRL`) et les articles 4 à 10 (`CLAUSES`), réutilisés partout.
- **27 générateurs** de calculs (niveau de risque, ALE, ROSI, disponibilité, délais RGPD/NIS2, RPO, MTTR, objectifs…),
  avec l'inconnue qui change (on cherche tantôt le résultat, tantôt la donnée de départ).
- **Ateliers à moteur de calcul** (30 scénarios chacun, solution de référence testée) : analyse de risques,
  Déclaration d'applicabilité, cellule de crise, sauvegardes et continuité, revue des droits d'accès.
- **Audit** (45 constats, 30 missions), **Diagnostic express** (70 situations, 174 appels, 4 niveaux, indices à demander), **Annexe A en 3D** (10 pièces),
  **Procédures** (12 procédures et leurs inverses).
- **Audit éclair** (mini-jeux de réflexes, niveau de maturité de 0 à 5, programme du jour), **Bulles de mots**
  (96 thèmes, 10 mondes, 400 niveaux), **mots croisés** à 3 niveaux, **121 anecdotes** sourcées,
  lecteur YouTube avec mini-lecteur, calculatrice flottante.
- **Repères de la formation** : chaque module se termine par les notions de la formation Lead Implementer (approches de
  mise en œuvre, limites du périmètre, échelle de maturité à 6 niveaux, comités, cycle de vie des politiques et des
  documents, phases des incidents, parcours de certification…), rédigées pour l'application.
- **Quiz par section** : 28 séries qui suivent le découpage des quatre jours de cours (240 questions originales) et
  8 études de cas façon examen, aussi utilisées dans l'examen blanc.
- **Format examen dans chaque module** : la série conseillée enchaîne des QCM à 3 choix (dont des « À la fois A et B »
  à options fixes, des phrases à compléter et des questions négatives), des vrai ou faux, des matrices des risques
  (menace, vulnérabilité, critères C/I/D) et 2 questions d'étude de cas. « Tout mélangé » est surtout au format examen.
- **Le cours toujours sous la main** : le livre de la barre du haut (à la place de la calculatrice) ouvre le cours
  dans une fenêtre flottante, avec le choix du module. Pendant un exercice, le bouton « Aller au cours correspondant »
  la place au début du chapitre proche de la question, sans jamais utiliser la réponse. La calculatrice s'ouvre depuis
  l'en-tête de cette fenêtre.
- **Cas pratiques à rédiger** : 18 exercices et devoirs autour d'une entreprise fictive, avec corrigé type et
  auto-évaluation par points clés.
- **L'Ascension** : 500 questions choisies dans un réservoir de 10 000, du plus simple au plus dur.
- **Compte en ligne** (facultatif) : photo et prénom, progression synchronisée entre appareils via Supabase
  (table `profils_iso`, voir `supabase/installation.sql`). Le même compte sert aussi au Cahier Électricien.

## Organisation du code

```
build.py                 assemble src/ en un seul index.html
index.html               l'application prête à l'emploi (publiée par GitHub Pages)
sw.js                    service worker : fonctionnement hors ligne
manifest.webmanifest     nom, couleurs et icônes pour l'écran d'accueil
tests/                   tests Playwright (contenu, ateliers, parcours, formation et captures)

src/
  00-noyau/              fonctions de contenu : M(), q(), vf(), tr(), rel(), cw(), er(), ord(), tri(), num() + outils
  10-cours/              référentiel Annexe A et articles, les 19 modules, exercices dérivés du glossaire
  20-generateurs/        calculs générés à l'infini (GENS)
  30-application/        état et sauvegarde, accueil, module, moteurs de jeux, correction expliquée,
                         page du jour, examen blanc et études de cas, Annexe A, avatar, icônes
  40-ateliers/           registre des ateliers + un fichier par atelier (moteur, scénarios, interface)
  50-modes/              Ascension, Cerveau, détente et anecdotes, lecteur YouTube
  60-outils/             recherche dans le cours, Mon bilan, sauvegarde, calculatrice, compte en ligne
  99-demarrage/          premier affichage, une fois tout chargé
  styles/                mise en page (papier de cahier, clair et sombre), découpée en plusieurs fichiers
```

`build.py` concatène les `.js` dans l'ordre de leur **nom de fichier** (le préfixe numérique fixe l'ordre),
puis tous les `styles/*.css`. `99_boot.js` reste le dernier : il affiche l'accueil quand toutes les constantes existent.

Toute la progression est dans l'objet `S` (`30a_etat.js`), sauvegardé dans le `localStorage` sous la clé
`iso27001-cahier-v1`. Une nouvelle fonction ajoute sa clé à `S` avec une valeur par défaut.

## Ajouter un exercice

Dans le module voulu (`src/10-cours/`), ajoute une ligne dans `ex: [ … ]` :

```js
q('Question ?', ['Bonne réponse', 'Fausse 1', 'Fausse 2'], 'Explication'),
vf('Affirmation.', true, 'Explication'),
qf('Question ?', ['Option A', 'Option B', 'À la fois A et B'], 2, 'Explication'), // ordre fixe, index de la bonne
mat('Scénario', ['Bonne menace', 'Leurre', 'Leurre'], ['Bonne vulnérabilité', 'Leurre', 'Leurre'], 'CI', 'Explication'),
tr('Texte avec un [mot] à trouver.', ['leurre 1', 'leurre 2'], 'Explication'),
er('Phrase avec une {erreur|correction}.', 'Explication'),
num('Calcul ?', 42, 'unité', 0.02, 'Explication avec le calcul'),
```

La première réponse d'un QCM est toujours la bonne (l'ordre est mélangé à l'affichage). Mets toujours une explication :
elle s'affiche dans la correction, avec le passage du cours retrouvé automatiquement (index TF-IDF).

**L'Ascension garde toujours le même ordre** (graine fixe) : ajouter des exercices change l'ordre. Si tu veux le
conserver, marque les nouveaux exercices avec `_new: true` (ils n'entrent pas dans le réservoir de l'Ascension).

## Ajouter un atelier

Crée `src/40-ateliers/5x_nom.js` et enregistre-le avec `atelReg('cle', { n, s, ic, mods, go })`. Utilise `atelHome()`
pour la liste des scénarios et `atelResult()` pour le score et la correction. Ajoute un test de la solution de
référence dans `tests/test_contenu.py`.

## Mise en ligne

1. Une seule fois : sur GitHub, **Settings › Pages › Build and deployment › Source : GitHub Actions**.
2. Pousse sur `main` : le workflow `.github/workflows/static.yml` publie le dépôt.
3. Sur iPhone : ouvre le site dans Safari, **Partager › Sur l'écran d'accueil**.
4. Après une mise à jour, ferme complètement l'app et rouvre-la.

Contenu basé sur l'ISO/IEC 27001:2022 (et son amendement 2024), l'ISO/IEC 27002:2022, l'ISO/IEC 27005:2022 et le
guide du candidat PECB. Les titres des mesures sont reformulés : la norme officielle et le formateur font foi.

## Droits

© 2026 Kévin Boucault. Tous droits réservés : voir `LICENSE`.
