/**
 * Module : audit interne (9.2, ISO 19011) et revue de direction (9.3)
 */

M({
  id: 'audit',
  t: 'Audit interne et revue de direction (9.2, 9.3)',
  ic: 'search',
  col: '#4e342e',
  ep: 'Domaine 5 · Surveiller et mesurer',
  gens: ['echant', 'jours'],
  cours: `
# 1. 9.2 L'audit interne
L'organisme réalise des audits internes **à intervalles planifiés** pour savoir si le SMSI :
- a) est **conforme** aux exigences propres de l'organisme et à celles de l'ISO 27001 ;
- b) est **efficacement mis en œuvre et tenu à jour**.
## 9.2.2 Le programme d'audit
- Il fixe la **fréquence**, les **méthodes**, les **responsabilités**, les exigences de planification et le **compte rendu**.
- Il tient compte de l'**importance des processus** et des **résultats des audits précédents**.
- Pour chaque audit : **critères** et **périmètre** définis.
- Les auditeurs sont choisis pour garantir l'**objectivité** et l'**impartialité** : on n'audite pas son propre travail.
- Les résultats sont rapportés à la **direction concernée**.
- Information documentée : preuves de la mise en œuvre du programme et des résultats.
> Sur un cycle de certification de 3 ans, tout le périmètre et toutes les exigences doivent être audités au moins une fois. Beaucoup d'organismes font un audit complet par an.

# 2. Les principes de l'audit (ISO 19011)
|Principe|Sens|
|Intégrité|honnêteté, diligence, responsabilité|
|Présentation impartiale|rendre compte fidèlement et avec exactitude|
|Conscience professionnelle|diligence et jugement|
|Confidentialité|protéger les informations recueillies|
|Indépendance|base de l'impartialité et de l'objectivité des conclusions|
|Approche fondée sur la preuve|des conclusions vérifiables, fondées sur des échantillons|
|Approche par les risques|concentrer l'audit sur ce qui compte|

# 3. Déroulement d'un audit
|Étape|Contenu|
|Préparer|objectifs, périmètre, critères, plan d'audit, liste de contrôle|
|Réunion d'ouverture|présenter le plan, les règles, confirmer la logistique|
|Collecter les preuves|entretiens, observation, revue documentaire, **échantillonnage**|
|Constats|comparer les preuves aux critères : conformité ou non-conformité|
|Réunion de clôture|présenter les constats et conclusions|
|Rapport|constats, conclusions, éventuellement recommandations|
|Suivi|vérifier les actions correctives|
- Un **constat** compare une **preuve d'audit** à un **critère d'audit**. Une **non-conformité** est le non-respect d'une exigence.
|Classement courant|Sens|
|Non-conformité majeure|absence ou défaillance totale d'une exigence, ou doute sérieux sur la capacité du SMSI à atteindre ses résultats|
|Non-conformité mineure|défaillance ponctuelle qui ne remet pas en cause le système|
|Observation / piste de progrès|pas de non-conformité, mais un risque de dérive ou une amélioration possible|

# 4. 9.3 La revue de direction
La direction revoit le SMSI **à intervalles planifiés** pour s'assurer qu'il reste **pertinent, adapté et efficace**.
## 9.3.2 Éléments d'entrée
- a) l'état des **actions** décidées lors des revues précédentes ;
- b) les modifications des **enjeux externes et internes** ;
- c) les modifications des **besoins et attentes des parties intéressées** (ajout 2022) ;
- d) les retours sur la **performance** : non-conformités et actions correctives, résultats de surveillance et de mesure, résultats d'**audit**, atteinte des **objectifs** ;
- e) les retours des **parties intéressées** ;
- f) les résultats de l'**appréciation des risques** et l'état du **plan de traitement** ;
- g) les **opportunités d'amélioration** continue.
## 9.3.3 Éléments de sortie
- Les **décisions** relatives aux opportunités d'amélioration et à tout besoin de **modifier** le SMSI.
- Information documentée : preuves des **résultats** des revues.
! La revue de direction n'est pas un simple point d'information : elle doit produire des **décisions**, tracées dans un compte rendu.
`,
  gloss: [
    ['Audit', 'Processus méthodique, indépendant et documenté pour obtenir des preuves et les évaluer'],
    ['Audit interne', 'Audit réalisé par ou pour l’organisme lui-même (audit de première partie)'],
    ['Programme d’audit', 'Ensemble des audits planifiés sur une période'],
    ['Plan d’audit', 'Description des activités et de l’organisation d’un audit'],
    ['Critères d’audit', 'Exigences servant de référence (norme, politique, procédure)'],
    ['Preuve d’audit', 'Enregistrement, énoncé de fait ou information vérifiable'],
    ['Constat d’audit', 'Résultat de l’évaluation des preuves par rapport aux critères'],
    ['Conclusion d’audit', 'Résultat de l’audit après prise en compte de tous les constats'],
    ['Non-conformité', 'Non-satisfaction d’une exigence'],
    [
      'Non-conformité majeure',
      'Absence ou défaillance totale d’une exigence, ou doute sérieux sur le système'
    ],
    ['Non-conformité mineure', 'Défaillance ponctuelle sans remise en cause du système'],
    ['Observation', 'Point d’attention sans non-conformité'],
    ['Échantillonnage', 'Sélection d’une partie des éléments pour en tirer une conclusion'],
    ['Réunion d’ouverture', 'Lancement officiel de l’audit avec les audités'],
    ['Réunion de clôture', 'Présentation des constats et conclusions'],
    ['Impartialité', 'Absence de conflit d’intérêts dans le jugement'],
    ['Revue de direction', 'Examen du SMSI par la direction à intervalles planifiés (9.3)'],
    ['Éléments d’entrée', 'Informations présentées à la revue de direction'],
    ['Éléments de sortie', 'Décisions prises lors de la revue de direction'],
    ['Liste de contrôle', 'Questions préparées par l’auditeur'],
    ['ISO 19011', 'Lignes directrices pour l’audit des systèmes de management']
  ],
  ex: [
    q(
      'Le RSSI qui a rédigé toutes les procédures audite lui-même leur application. Quel principe est en défaut ?',
      [
        'L’impartialité et l’objectivité des auditeurs',
        'La confidentialité',
        'La conscience professionnelle'
      ],
      '9.2.2 : on n’audite pas son propre travail.'
    ),
    q(
      'De quoi le programme d’audit doit-il tenir compte ?',
      [
        'De l’importance des processus et des résultats des audits précédents',
        'Uniquement du calendrier des congés',
        'Du chiffre d’affaires'
      ],
      '9.2.2.'
    ),
    q(
      "Quel élément d'entrée de la revue de direction a été ajouté en 2022 ?",
      [
        'Les modifications des besoins et attentes des parties intéressées',
        'Le budget marketing',
        'La liste des fournisseurs'
      ],
      '9.3.2 c.'
    ),
    q(
      'Que doit produire une revue de direction ?',
      [
        'Des décisions sur l’amélioration et les modifications du SMSI',
        'Une simple présentation sans décision',
        'Un certificat'
      ],
      '9.3.3.'
    ),
    q(
      'Un auditeur sélectionne 25 comptes parmi 600 pour vérifier les revues de droits. Comment s’appelle cette méthode ?',
      ['L’échantillonnage', 'L’exhaustivité', 'La réunion de clôture'],
      'On ne peut pas tout vérifier : on échantillonne.'
    ),
    q(
      'Aucune revue des droits n’a été faite depuis 2 ans alors que la politique l’exige tous les 6 mois. Classement probable ?',
      ['Non-conformité majeure', 'Observation', 'Conforme'],
      'Défaillance totale et durable d’une exigence : majeure.'
    ),
    q(
      'Sur 30 départs, 1 compte a été désactivé avec 3 jours de retard. Classement probable ?',
      ['Non-conformité mineure', 'Non-conformité majeure', 'Conforme'],
      'Défaillance ponctuelle, le processus fonctionne globalement.'
    ),
    q(
      'Quel principe d’audit impose des conclusions vérifiables fondées sur des preuves ?',
      ['L’approche fondée sur la preuve', 'L’intégrité', 'La confidentialité'],
      'ISO 19011.'
    ),
    q(
      'Quel est l’objectif de la réunion de clôture ?',
      [
        'Présenter les constats et conclusions aux audités',
        'Signer le contrat d’audit',
        'Choisir le périmètre'
      ],
      'On termine l’audit en expliquant les résultats.'
    ),
    q(
      'Quelle information documentée l’article 9.3 exige-t-il ?',
      [
        'Les résultats des revues de direction',
        'La présentation PowerPoint',
        'La liste des participants uniquement'
      ],
      'Preuves des résultats (décisions).'
    ),
    q(
      'À qui sont rapportés les résultats d’un audit interne ?',
      ['À la direction concernée', 'À l’organisme de certification uniquement', 'À la CNIL'],
      '9.2.2.'
    ),
    vf(
      'L’audit interne vérifie la conformité à la norme et aux exigences propres de l’organisme.',
      true,
      '9.2.1 a.'
    ),
    vf(
      'Un audit interne peut être réalisé par un consultant externe pour le compte de l’organisme.',
      true,
      'Il reste un audit interne (première partie), et c’est une bonne façon de garantir l’impartialité dans une petite structure.'
    ),
    vf(
      'La revue de direction peut ignorer les résultats de l’appréciation des risques.',
      false,
      '9.3.2 f : risques et état du plan de traitement.'
    ),
    vf(
      'Une observation est une non-conformité.',
      false,
      'C’est un point d’attention ou une piste de progrès, sans manquement à une exigence.'
    ),
    vf(
      'L’ISO 19011 fixe des lignes directrices pour auditer tous les systèmes de management.',
      true,
      'La 27007 la complète pour les SMSI.'
    ),
    tr(
      'Un constat compare une [preuve] d’audit à un [critère] d’audit.',
      ['opinion', 'rumeur'],
      'ISO 19011.'
    ),
    tr(
      'Les auditeurs sont choisis pour garantir l’[objectivité] et l’[impartialité] du processus d’audit.',
      ['amitié', 'rapidité'],
      '9.2.2.'
    ),
    rel(
      'Relie l’élément d’entrée de la revue à son exemple',
      [
        ['Actions des revues précédentes', 'Achat du SIEM : terminé'],
        ['Enjeux externes', 'Entrée en vigueur de NIS2'],
        ['Performance', 'Taux de clic au phishing : 4 %'],
        ['Risques', 'Deux risques encore au-dessus du seuil'],
        ['Améliorations', 'Automatiser la revue des droits']
      ],
      'Article 9.3.2.'
    ),
    rel(
      'Relie le principe d’audit à son sens',
      [
        ['Intégrité', 'Honnêteté et diligence'],
        ['Présentation impartiale', 'Rendre compte fidèlement'],
        ['Confidentialité', 'Protéger les informations recueillies'],
        ['Indépendance', 'Pas de conflit d’intérêts'],
        ['Approche par les risques', 'Se concentrer sur ce qui compte']
      ],
      'ISO 19011.'
    ),
    ord(
      'Remets dans l’ordre un audit interne',
      [
        'Préparer le plan d’audit',
        'Tenir la réunion d’ouverture',
        'Collecter et vérifier les preuves',
        'Rédiger les constats',
        'Tenir la réunion de clôture',
        'Diffuser le rapport',
        'Suivre les actions correctives'
      ],
      'ISO 19011.'
    ),
    tri(
      'Majeure, mineure ou observation ?',
      {
        Majeure: [
          'Aucun audit interne réalisé depuis la certification',
          'Pas de DdA',
          'Aucune revue de direction'
        ],
        Mineure: [
          '1 procédure sur 40 non revue à la date prévue',
          'Un registre des visiteurs incomplet un jour'
        ],
        Observation: ['Indicateurs peu lisibles mais suivis', 'Procédure correcte mais un peu longue']
      },
      'Défaillance totale, ponctuelle, ou simple piste de progrès.'
    ),
    er(
      'Les décisions de la revue de direction sont des éléments {d’entrée|de sortie}.',
      '9.3.3 = éléments de sortie.'
    ),
    er('Un auditeur {peut|ne doit pas} auditer son propre travail.', 'Objectivité et impartialité.'),
    num(
      'Un auditeur vérifie 40 dossiers ; 6 ne sont pas conformes. Calcule le taux de conformité de l’échantillon en %.',
      85,
      '%',
      0.01,
      '(40 − 6) / 40 × 100 = 85 %.'
    ),
    cw(
      'Mots croisés : audit et revue',
      [
        ['CONSTAT', 'Preuve comparée au critère'],
        ['ECHANTILLON', 'Partie de la population auditée'],
        ['CLOTURE', 'Réunion de fin d’audit'],
        ['PREUVE', 'Information vérifiable'],
        ['REVUE', 'De direction'],
        ['MAJEURE', 'Non-conformité grave']
      ],
      'Articles 9.2 et 9.3.'
    )
  ]
});
