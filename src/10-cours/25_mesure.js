/**
 * Module : surveillance, mesure, analyse et évaluation (9.1, ISO/IEC 27004)
 */

M({
  id: 'mesure',
  t: 'Surveillance, mesure et indicateurs (9.1, ISO/IEC 27004)',
  ic: 'chart',
  col: '#00838f',
  ep: 'Domaine 5 · Surveiller et mesurer',
  gens: ['kpi', 'tendance'],
  cours: `
# 1. Ce que l'article 9.1 exige
L'organisme détermine :
- a) **ce qu'il faut surveiller et mesurer**, y compris les processus et les mesures de sécurité ;
- b) les **méthodes** de surveillance, de mesure, d'analyse et d'évaluation, pour obtenir des résultats **valides** (comparables et reproductibles) ;
- c) **quand** surveiller et mesurer ;
- d) **qui** surveille et mesure ;
- e) **quand** analyser et évaluer les résultats ;
- f) **qui** analyse et évalue.
- Les résultats sont conservés comme **information documentée**.
- L'organisme évalue la **performance** de la sécurité et l'**efficacité** du SMSI.
> Surveiller = vérifier un état de façon continue ou régulière. Mesurer = déterminer une valeur. Analyser = comprendre. Évaluer = comparer à une cible et en tirer une conclusion.

# 2. Performance et efficacité
|Notion|Question|Exemple|
|Efficacité|la mesure atteint-elle son but ?|les sauvegardes permettent-elles vraiment de restaurer ?|
|Efficience|à quel coût en ressources ?|combien d'heures par mois pour les tests ?|
|Performance|quel résultat mesurable ?|98 % des restaurations testées réussies|

# 3. ISO/IEC 27004 : construire un indicateur
Une fiche d'indicateur précise :
|Champ|Exemple|
|Nom|taux de postes à jour des correctifs critiques|
|Objectif lié|réduire l'exposition aux vulnérabilités|
|Formule|postes à jour / postes total × 100|
|Source des données|outil de gestion des correctifs|
|Fréquence|mensuelle|
|Cible|≥ 95 %|
|Seuils|vert ≥ 95 %, orange 85 à 95 %, rouge < 85 %|
|Responsable de la mesure|administrateur systèmes|
|Destinataire|comité sécurité|
- Indicateurs de **mise en œuvre** (le processus est-il appliqué ?) et d'**efficacité** (atteint-il son objectif ?).
- Un bon indicateur est **simple**, **utile à une décision**, **mesurable automatiquement** si possible, et **stable** dans le temps.

# 4. Exemples d'indicateurs de SMSI
|Domaine|Indicateur|
|Sensibilisation|% du personnel formé dans l'année ; taux de clic au faux phishing|
|Accès|% de revues de droits réalisées à temps ; comptes orphelins détectés|
|Vulnérabilités|délai moyen de correction des failles critiques|
|Incidents|nombre d'incidents par gravité ; délai moyen de détection et de résolution|
|Sauvegardes|% de restaurations testées réussies|
|Fournisseurs|% de fournisseurs critiques évalués dans l'année|
|SMSI|% d'actions correctives clôturées dans les délais ; avancement du plan de traitement|
= Délai moyen = somme des délais / nombre de cas
= Évolution (%) = (nouvelle valeur − ancienne valeur) / ancienne valeur × 100

# 5. Présenter les résultats
- **Tableau de bord** : peu d'indicateurs, des couleurs, une tendance, un commentaire, une décision attendue.
- Les résultats alimentent la **revue de direction** (9.3) et l'**amélioration** (10).
! Mesurer pour mesurer n'apporte rien : chaque indicateur doit répondre à une question que la direction se pose.
`,
  gloss: [
    ['Surveillance', 'Détermination de l’état d’un système, processus ou activité'],
    ['Mesure', 'Processus visant à déterminer une valeur'],
    ['Analyse', 'Examen des données pour en comprendre le sens'],
    ['Évaluation', 'Comparaison des résultats à des critères pour conclure'],
    ['Efficacité', 'Niveau de réalisation des activités planifiées et d’obtention des résultats escomptés'],
    ['Efficience', 'Rapport entre le résultat obtenu et les ressources utilisées'],
    ['Performance', 'Résultat mesurable'],
    ['Indicateur', 'Mesure qui donne une information sur un objectif'],
    ['Fiche d’indicateur', 'Description d’un indicateur : formule, source, fréquence, cible'],
    ['Cible', 'Valeur à atteindre'],
    ['Seuil', 'Valeur qui déclenche un changement de couleur ou une action'],
    ['Tableau de bord', 'Présentation synthétique des indicateurs'],
    ['KPI', 'Indicateur clé de performance'],
    ['Indicateur de mise en œuvre', 'Vérifie que le processus est appliqué'],
    ['Indicateur d’efficacité', 'Vérifie que le processus atteint son objectif'],
    ['Résultat valide', 'Résultat comparable et reproductible'],
    ['Tendance', 'Évolution d’un indicateur dans le temps'],
    ['Compte orphelin', 'Compte actif sans propriétaire (personne partie)']
  ],
  ex: [
    q(
      'Que doit déterminer l’organisme selon 9.1 ?',
      [
        'Quoi mesurer, avec quelles méthodes, quand, qui mesure, quand et qui analyse',
        'Uniquement le budget',
        'Le nombre de pages du tableau de bord'
      ],
      'Les points a à f de 9.1.'
    ),
    q(
      'Quel indicateur mesure l’efficacité des sauvegardes ?',
      [
        'Le pourcentage de restaurations testées réussies',
        'Le nombre de sauvegardes lancées',
        'Le prix des disques'
      ],
      'Lancer une sauvegarde ne prouve pas qu’elle est restaurable.'
    ),
    q(
      'Quelle norme donne des lignes directrices pour la mesure du SMSI ?',
      ['ISO/IEC 27004', 'ISO/IEC 27005', 'ISO/IEC 27007'],
      '27004 = surveillance, mesure, analyse, évaluation.'
    ),
    q(
      '940 postes sur 1 000 ont les correctifs critiques. La cible est ≥ 95 %. Conclusion ?',
      ['94 % : cible non atteinte, à analyser', 'Cible atteinte', 'Indicateur inutilisable'],
      '940 / 1 000 = 94 % < 95 %.'
    ),
    q(
      'Pourquoi des méthodes de mesure valides ?',
      [
        'Pour obtenir des résultats comparables et reproductibles',
        'Pour plaire à l’auditeur',
        'Pour réduire le nombre d’indicateurs'
      ],
      '9.1 b et sa note.'
    ),
    q(
      'Le « nombre de sauvegardes lancées » est un indicateur de :',
      ['mise en œuvre', 'efficacité', 'conformité légale'],
      'Il montre que le processus tourne, pas qu’il atteint son but.'
    ),
    q(
      'Où vont les résultats de la surveillance et de la mesure ?',
      ['En revue de direction et dans l’amélioration', 'Dans un tiroir', 'Uniquement chez l’auditeur'],
      '9.3 utilise les résultats de 9.1.'
    ),
    q(
      'Le délai moyen de correction des failles critiques passe de 20 à 15 jours. Quelle évolution ?',
      ['−25 %', '−5 %', '+25 %'],
      '(15 − 20) / 20 × 100 = −25 %.'
    ),
    q(
      'Qu’est-ce qui caractérise un bon indicateur ?',
      [
        'Simple, utile à une décision, mesurable, stable',
        'Complexe et calculé à la main',
        'Changé chaque mois'
      ],
      'Un indicateur qui ne sert aucune décision est inutile.'
    ),
    vf(
      'L’ISO 27001 impose une liste précise d’indicateurs.',
      false,
      'Elle impose de déterminer quoi mesurer ; le choix revient à l’organisme.'
    ),
    vf(
      'Les résultats de la surveillance et de la mesure doivent être conservés.',
      true,
      'Information documentée exigée en 9.1.'
    ),
    vf(
      'Il faut évaluer à la fois la performance de la sécurité et l’efficacité du SMSI.',
      true,
      'Dernier alinéa de 9.1.'
    ),
    vf(
      'Plus un tableau de bord contient d’indicateurs, meilleur il est.',
      false,
      'Peu d’indicateurs, bien choisis et commentés.'
    ),
    tr(
      'Fiche d’indicateur : nom, [formule], source, [fréquence], [cible], responsable.',
      ['couleur préférée', 'auditeur'],
      'ISO/IEC 27004.'
    ),
    tr(
      'Surveiller, [mesurer], [analyser] et [évaluer] : les quatre verbes de 9.1.',
      ['certifier', 'auditer'],
      'Titre de l’article 9.1.'
    ),
    rel(
      'Relie l’indicateur au domaine',
      [
        ['Taux de clic au faux phishing', 'Sensibilisation'],
        ['Revues de droits faites à temps', 'Contrôle d’accès'],
        ['Délai moyen de correction', 'Vulnérabilités'],
        ['Restaurations réussies', 'Sauvegardes'],
        ['Actions correctives clôturées', 'Amélioration']
      ],
      'Des indicateurs pour chaque domaine.'
    ),
    tri(
      'Indicateur de mise en œuvre ou d’efficacité ?',
      {
        'Mise en œuvre': [
          'Nombre de sessions de sensibilisation tenues',
          'Sauvegardes lancées',
          'Revues de droits réalisées'
        ],
        Efficacité: [
          'Baisse du taux de clic',
          'Restaurations réussies',
          'Comptes orphelins trouvés et supprimés'
        ]
      },
      'Appliqué ou utile ?'
    ),
    ord(
      'Remets dans l’ordre la vie d’un indicateur',
      [
        'Lier l’indicateur à un objectif',
        'Définir formule, source et cible',
        'Collecter les données',
        'Analyser les résultats',
        'Évaluer par rapport à la cible',
        'Présenter en comité et décider'
      ],
      'ISO/IEC 27004.'
    ),
    er('L’efficacité mesure si une mesure {coûte peu|atteint son but}.', 'Coûter peu, c’est l’efficience.'),
    er(
      'La revue de direction utilise les résultats de l’article {7.4|9.1}.',
      '9.1 = surveillance et mesure.'
    ),
    num(
      '52 incidents ont été résolus en 312 heures au total. Calcule le délai moyen de résolution en heures.',
      6,
      'h',
      0.01,
      '312 / 52 = 6 h.'
    ),
    num(
      '410 salariés sur 500 ont suivi la sensibilisation annuelle. Calcule le taux en %.',
      82,
      '%',
      0.01,
      '410 / 500 × 100 = 82 %.'
    ),
    cw(
      'Mots croisés : la mesure',
      [
        ['INDICATEUR', 'Il suit un objectif'],
        ['CIBLE', 'Valeur à atteindre'],
        ['EFFICACITE', 'La mesure atteint-elle son but ?'],
        ['TENDANCE', 'Évolution dans le temps'],
        ['SEUIL', 'Il fait passer au rouge']
      ],
      'Article 9.1.'
    )
  ]
});
