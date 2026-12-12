/**
 * Module : amélioration continue, non-conformités et actions correctives (article 10)
 */

M({
  id: 'amelio',
  t: 'Amélioration continue, non-conformités et actions correctives (10)',
  ic: 'loop',
  col: '#558b2f',
  ep: 'Domaine 6 · Amélioration continue',
  gens: ['tendance'],
  cours: `
# 1. 10.1 Amélioration continue
L'organisme **améliore en continu** la **pertinence**, l'**adéquation** et l'**efficacité** du SMSI.
- Sources d'amélioration : audits, revues de direction, indicateurs, incidents, retours des parties intéressées, veille, suggestions du personnel.
- Dans la version 2022, l'article 10.1 (amélioration continue) passe **avant** 10.2 (non-conformités).

# 2. 10.2 Non-conformité et action corrective
Quand une non-conformité survient, l'organisme :
- a) **réagit** : agit pour la maîtriser et la **corriger**, et fait face aux **conséquences** ;
- b) **évalue** s'il faut agir pour **éliminer la ou les causes**, afin qu'elle ne se reproduise pas ni ne survienne ailleurs :
  - en examinant la non-conformité ;
  - en recherchant ses **causes** ;
  - en recherchant si des non-conformités **similaires** existent ou pourraient survenir ;
- c) met en œuvre les actions nécessaires ;
- d) **examine l'efficacité** de toute action corrective ;
- e) modifie le SMSI si nécessaire.
- Les actions correctives sont **proportionnées** aux effets des non-conformités.
- Information documentée : **nature** des non-conformités, **actions** entreprises, **résultats** des actions correctives.
|Terme|Exemple : un ex-salarié a encore accès au CRM|
|Correction|désactiver le compte immédiatement|
|Analyse des causes|les RH ne préviennent pas la DSI des départs|
|Action corrective|départ saisi dans le SIRH → désactivation automatique des comptes|
|Vérification d'efficacité|3 mois plus tard, revue : 0 compte actif d'ancien salarié|
! La **correction** traite le symptôme ; l'**action corrective** traite la **cause**. Se contenter de corriger, c'est attendre que le problème revienne.
- La notion d'« action préventive » a disparu de la norme depuis 2013 : l'**approche par les risques** (6.1) joue désormais ce rôle.

# 3. Trouver les causes racines
|Méthode|Principe|
|5 pourquoi|demander « pourquoi ? » plusieurs fois jusqu'à la cause profonde|
|Diagramme d'Ishikawa (5M)|classer les causes : Méthode, Main-d'œuvre, Matériel, Milieu, Matière|
|Pareto (80/20)|traiter d'abord les quelques causes qui expliquent la plupart des problèmes|
|Arbre des causes|remonter l'enchaînement des faits|
- Exemple de 5 pourquoi : la sauvegarde a échoué → le disque était plein → personne ne surveille la capacité → aucune alerte configurée → la supervision n'a pas été incluse dans le projet → **cause racine** : la checklist de mise en production oublie la supervision.

# 4. Suivre les actions
- Un **plan d'actions** unique (registre des NC et actions) : origine, description, cause, action, responsable, échéance, statut, vérification d'efficacité.
= Taux de clôture dans les délais = actions clôturées à temps / actions échues × 100
- Une action n'est **close** qu'après vérification de son **efficacité**, pas quand la tâche est faite.
> L'amélioration continue, c'est le « A » du PDCA : chaque tour de roue rend le SMSI plus solide.
`,
  gloss: [
    ['Amélioration continue', 'Activité récurrente menée pour améliorer les performances'],
    ['Non-conformité', 'Non-satisfaction d’une exigence'],
    ['Correction', 'Action pour éliminer une non-conformité détectée (le symptôme)'],
    [
      'Action corrective',
      'Action pour éliminer la cause d’une non-conformité et éviter qu’elle se reproduise'
    ],
    ['Cause racine', 'Cause profonde à l’origine d’un problème'],
    ['5 pourquoi', 'Méthode qui enchaîne les « pourquoi ? » jusqu’à la cause racine'],
    ['Ishikawa', 'Diagramme en arête de poisson qui classe les causes (5M)'],
    ['5M', 'Méthode, Main-d’œuvre, Matériel, Milieu, Matière'],
    ['Pareto', 'Principe 80/20 : quelques causes expliquent la majorité des effets'],
    ['Vérification d’efficacité', 'Contrôle que l’action corrective a bien supprimé la cause'],
    ['Plan d’actions', 'Registre des non-conformités et des actions engagées'],
    ['Pertinence', 'Le SMSI répond aux besoins de l’organisme'],
    ['Adéquation', 'Le SMSI est suffisant et adapté'],
    ['Action préventive', 'Notion retirée de la norme depuis 2013, remplacée par l’approche par les risques'],
    ['Arbre des causes', 'Représentation de l’enchaînement des faits ayant conduit à un événement'],
    ['Clôture', 'Fin d’une action, après vérification de son efficacité']
  ],
  ex: [
    q(
      'Un ex-salarié se connecte encore au CRM. On désactive son compte. Qu’est-ce que c’est ?',
      ['Une correction', 'Une action corrective', 'Une action préventive'],
      'On traite le symptôme. L’action corrective traitera la cause (le processus de départ).'
    ),
    q(
      'Que faut-il faire après la mise en œuvre d’une action corrective ?',
      ['Examiner son efficacité', 'La classer immédiatement', "L'envoyer à la CNIL"],
      '10.2 d.'
    ),
    q(
      'Quelle méthode classe les causes en Méthode, Main-d’œuvre, Matériel, Milieu, Matière ?',
      ['Le diagramme d’Ishikawa', 'Le diagramme de Gantt', 'La matrice RACI'],
      'Le diagramme en arête de poisson (5M).'
    ),
    q(
      "Qu'est-ce qui remplace l'action préventive depuis la version 2013 ?",
      ['L’approche par les risques (6.1)', 'L’audit de certification', 'La DdA'],
      'Anticiper les problèmes, c’est justement traiter les risques.'
    ),
    q(
      'Selon 10.2 b, après avoir trouvé la cause d’une non-conformité, que faut-il aussi rechercher ?',
      [
        'Si des non-conformités similaires existent ou pourraient survenir',
        'Le coupable pour le sanctionner',
        'Un nouveau fournisseur'
      ],
      'On regarde plus large : la même cause peut produire d’autres problèmes ailleurs.'
    ),
    q(
      'Quelle information documentée l’article 10.2 exige-t-il ?',
      [
        'La nature des NC, les actions entreprises et les résultats des actions correctives',
        'Le nom des personnes fautives',
        'Rien'
      ],
      'Preuves de la nature, des actions et des résultats.'
    ),
    q(
      'Quand une action corrective peut-elle être close ?',
      [
        'Après vérification de son efficacité',
        'Dès que la tâche est réalisée',
        'Au bout d’un an automatiquement'
      ],
      'Close = la cause a disparu, preuve à l’appui.'
    ),
    q(
      'Quelle méthode applique la règle 80/20 ?',
      ['Pareto', 'Les 5 pourquoi', 'PESTEL'],
      'On traite d’abord les causes les plus fréquentes.'
    ),
    q(
      'Dans la version 2022, quel est l’ordre de l’article 10 ?',
      [
        '10.1 Amélioration continue, puis 10.2 Non-conformité et action corrective',
        '10.1 Non-conformité, puis 10.2 Amélioration',
        '10.1 Audit, puis 10.2 Revue'
      ],
      'L’ordre a été inversé par rapport à 2013.'
    ),
    q(
      'Les actions correctives doivent être :',
      [
        'proportionnées aux effets des non-conformités',
        'toujours les plus chères possibles',
        'décidées par l’auditeur'
      ],
      '10.2, dernier alinéa avant l’information documentée.'
    ),
    vf(
      'Corriger une non-conformité suffit toujours.',
      false,
      'Il faut évaluer le besoin d’éliminer la cause pour éviter qu’elle revienne.'
    ),
    vf(
      'L’amélioration continue porte sur la pertinence, l’adéquation et l’efficacité du SMSI.',
      true,
      '10.1.'
    ),
    vf(
      'Les 5 pourquoi servent à trouver une cause racine.',
      true,
      'On remonte jusqu’à une cause sur laquelle on peut agir.'
    ),
    vf(
      'Un incident de sécurité peut être une source d’amélioration.',
      true,
      'Le retour d’expérience alimente l’amélioration continue.'
    ),
    tr(
      'Face à une NC : [réagir] et corriger, rechercher les [causes], agir, puis vérifier l’[efficacité].',
      ['punir', 'oublier'],
      'Article 10.2.'
    ),
    tr(
      'La [correction] traite le symptôme ; l’[action corrective] traite la cause.',
      ['sanction', 'observation'],
      'Différence essentielle.'
    ),
    rel(
      'Relie l’étape à l’exemple (sauvegarde en échec)',
      [
        ['Correction', 'Relancer la sauvegarde manuellement'],
        ['Analyse des causes', 'Personne ne surveille la capacité du disque'],
        ['Action corrective', 'Ajouter une alerte de capacité à la supervision'],
        ['Vérification d’efficacité', '3 mois sans échec de sauvegarde']
      ],
      'Le traitement complet d’une non-conformité.'
    ),
    ord(
      'Remets dans l’ordre les 5 pourquoi (sauvegarde ratée)',
      [
        'La sauvegarde a échoué',
        'Le disque était plein',
        'Personne ne surveillait la capacité',
        'Aucune alerte n’était configurée',
        'La checklist de mise en production oublie la supervision'
      ],
      'La dernière réponse est la cause racine.'
    ),
    ord(
      'Remets dans l’ordre le traitement d’une non-conformité',
      [
        'Maîtriser et corriger',
        'Examiner la non-conformité',
        'Rechercher les causes',
        'Chercher des cas similaires',
        'Mettre en œuvre l’action corrective',
        'Vérifier son efficacité'
      ],
      'Article 10.2.'
    ),
    tri(
      'Correction ou action corrective ?',
      {
        Correction: [
          'Désactiver le compte oublié',
          'Ranger le dossier laissé sur le bureau',
          'Relancer la sauvegarde'
        ],
        'Action corrective': [
          'Automatiser la désactivation à partir du SIRH',
          'Installer des armoires fermant à clé et former',
          'Ajouter une alerte de capacité'
        ]
      },
      'Symptôme ou cause.'
    ),
    er('Une action est close après {sa réalisation|la vérification de son efficacité}.', '10.2 d.'),
    er(
      'Le diagramme d’Ishikawa classe les causes selon les {4P|5M}.',
      'Méthode, Main-d’œuvre, Matériel, Milieu, Matière.'
    ),
    num(
      'Sur 25 actions correctives échues, 19 ont été clôturées à temps. Calcule le taux en %.',
      76,
      '%',
      0.01,
      '19 / 25 × 100 = 76 %.'
    ),
    cw(
      'Mots croisés : l’amélioration',
      [
        ['CORRECTION', 'Elle traite le symptôme'],
        ['ISHIKAWA', 'Diagramme en arête de poisson'],
        ['PARETO', 'Règle des 80/20'],
        ['CAUSE', 'À éliminer'],
        ['EFFICACITE', 'À vérifier avant de clore']
      ],
      'Article 10.'
    )
  ]
});
