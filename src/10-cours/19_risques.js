/**
 * Module : appréciation des risques (6.1.1, 6.1.2, 8.2 et ISO/IEC 27005)
 */

M({
  id: 'risques',
  t: 'Appréciation des risques (6.1.2, ISO/IEC 27005)',
  ic: 'risk',
  col: '#d32f2f',
  ep: 'Domaine 3 · Planifier la mise en œuvre',
  gens: ['risque', 'ale', 'aro', 'matrice'],
  cours: `
# 1. 6.1.1 Risques et opportunités du SMSI
Avant même les risques de sécurité de l'information, l'organisme détermine les **risques et opportunités** à prendre en compte pour que le SMSI atteigne ses résultats, évite les effets indésirables et s'améliore. Puis il planifie les actions et la façon d'évaluer leur efficacité.
- Exemple de risque pour le SMSI : départ du seul RSSI. Exemple d'opportunité : migration vers le cloud qui permet de durcir les configurations.

# 2. 6.1.2 Ce que la norme exige
L'organisme **définit et applique** un processus d'appréciation des risques qui :
- a) établit et tient à jour des **critères de risque** : **critères d'acceptation** des risques et critères pour réaliser les appréciations ;
- b) garantit que des appréciations répétées produisent des résultats **cohérents, valides et comparables** ;
- c) **identifie** les risques liés à la perte de confidentialité, d'intégrité et de disponibilité dans le périmètre, et identifie les **propriétaires des risques** ;
- d) **analyse** les risques : conséquences potentielles, vraisemblance réaliste, **niveaux de risque** ;
- e) **évalue** les risques : comparaison aux critères, **priorisation** pour le traitement.
- Information documentée exigée : le **processus** d'appréciation (6.1.2) et les **résultats** des appréciations (8.2).
> La norme n'impose **aucune méthode**. ISO/IEC 27005, EBIOS Risk Manager (ANSSI), MEHARI, OCTAVE ou une méthode maison conviennent, si elles respectent 6.1.2.

# 3. Le processus ISO/IEC 27005:2022
|Étape|Contenu|
|Établissement du contexte|exigences des parties intéressées, critères de risque, méthode|
|Identification des risques|actifs ou événements, sources de risque, menaces, vulnérabilités, conséquences|
|Analyse des risques|vraisemblance et conséquences, niveau de risque|
|Évaluation des risques|comparaison aux critères, priorités|
|Traitement des risques|options, mesures, plan de traitement, DdA|
|Acceptation des risques|décision des propriétaires sur le risque résiduel|
|Communication et concertation|tout au long du processus|
|Surveillance et revue|à intervalles planifiés et lors des changements|
- La 27005:2022 propose deux approches d'identification : **par les événements** (scénarios stratégiques, sources de risque et leurs objectifs, idéale pour démarrer vite et parler à la direction) et **par les actifs** (actifs, menaces, vulnérabilités, plus détaillée).
- Elle reprend le vocabulaire de l'**ISO 31000:2018**.

# 4. Les critères de risque
- **Échelles** de vraisemblance et de conséquences (souvent 4 niveaux, avec une description concrète de chaque niveau).
- **Critères d'acceptation** : à partir de quel niveau un risque doit être traité, qui peut accepter quel niveau.
|Vraisemblance|Description|
|1 Rare|moins d'une fois tous les 10 ans|
|2 Possible|une fois tous les 3 à 10 ans|
|3 Probable|une fois par an environ|
|4 Quasi certaine|plusieurs fois par an|
|Gravité|Description|
|1 Mineure|gêne interne, sans impact client|
|2 Significative|impact client limité, perte < 50 k€|
|3 Grave|perte de clients, amende, perte < 1 M€|
|4 Critique|survie de l'entreprise en jeu|
= Niveau de risque = vraisemblance × gravité (de 1 à 16)
- Exemple de critère : niveau ≤ 4 acceptable ; 5 à 8 à traiter ou accepter par le propriétaire avec justification ; ≥ 9 traitement obligatoire.
! Si les critères changent à chaque appréciation, les résultats ne sont plus **comparables** : c'est une non-conformité à 6.1.2 b.

# 5. Analyse qualitative ou quantitative
|Approche|Principe|Avantage|Limite|
|Qualitative|échelles descriptives (faible, moyen, élevé)|simple, rapide, compréhensible|subjective|
|Quantitative|valeurs chiffrées (euros, fréquences)|comparable aux coûts|données souvent manquantes|
|Semi-quantitative|échelles numérotées et combinées|bon compromis|fausse précision possible|
= ALE (perte annuelle attendue) = SLE × ARO ; SLE = valeur de l'actif × facteur d'exposition

# 6. Le registre des risques
Pour chaque risque : identifiant, scénario (source, menace, vulnérabilité, actif), conséquences D-I-C, mesures existantes, vraisemblance, gravité, niveau, **propriétaire du risque**, décision de traitement, risque résiduel, date de revue.
- 8.2 : l'appréciation est refaite **à intervalles planifiés** et quand des **changements importants** sont proposés ou surviennent.
> Le **propriétaire du risque** est la personne qui a l'autorité et la responsabilité de gérer le risque : généralement un responsable métier, pas le RSSI.
`,
  gloss: [
    ['Appréciation du risque', 'Processus global d’identification, d’analyse et d’évaluation des risques'],
    ['Identification du risque', 'Recherche, reconnaissance et description des risques'],
    ['Analyse du risque', 'Compréhension de la nature du risque et détermination de son niveau'],
    ['Évaluation du risque', 'Comparaison des résultats de l’analyse aux critères de risque'],
    ['Critères de risque', 'Termes de référence pour apprécier l’importance d’un risque'],
    ['Critères d’acceptation', 'Seuils au-delà desquels un risque doit être traité'],
    ['Propriétaire du risque', 'Personne ayant la responsabilité et l’autorité pour gérer un risque'],
    ['Registre des risques', 'Liste documentée des risques identifiés et de leur traitement'],
    ['Source de risque', 'Élément susceptible de faire naître un risque'],
    ['Scénario de risque', 'Enchaînement source, menace, vulnérabilité, conséquence'],
    [
      'Approche par les événements',
      'Identification à partir de scénarios stratégiques et de sources de risque (ISO 27005)'
    ],
    ['Approche par les actifs', 'Identification à partir des actifs, menaces et vulnérabilités'],
    ['Analyse qualitative', 'Analyse avec des échelles descriptives'],
    ['Analyse quantitative', 'Analyse avec des valeurs chiffrées (montants, fréquences)'],
    ['Matrice des risques', 'Tableau croisant vraisemblance et gravité'],
    ['EBIOS Risk Manager', 'Méthode d’analyse de risques publiée par l’ANSSI'],
    ['MEHARI', 'Méthode d’analyse de risques du CLUSIF'],
    ['ISO 31000', 'Norme générale du management du risque'],
    ['Facteur d’exposition', 'Part de la valeur d’un actif perdue en cas d’incident'],
    ['Risque inhérent', 'Risque avant prise en compte de nouvelles mesures'],
    ['Opportunité', 'Effet positif possible à saisir pour le SMSI (6.1.1)'],
    [
      'Communication et concertation',
      'Échanges avec les parties intéressées tout au long de la gestion des risques'
    ]
  ],
  ex: [
    q(
      "Quelle méthode d'appréciation des risques l'ISO 27001 impose-t-elle ?",
      [
        'Aucune : toute méthode qui respecte 6.1.2 convient',
        'EBIOS Risk Manager obligatoirement',
        'Uniquement une méthode quantitative'
      ],
      'La norme fixe des exigences de résultat (critères, cohérence, identification, analyse, évaluation), pas une méthode.'
    ),
    q(
      'Que garantit l’exigence 6.1.2 b ?',
      [
        'Des résultats cohérents, valides et comparables d’une appréciation à l’autre',
        'Une appréciation par an exactement',
        'Une validation par la CNIL'
      ],
      'Sans critères stables, on ne peut pas comparer deux appréciations.'
    ),
    q(
      'Qui est généralement le propriétaire d’un risque de fraude au paiement ?',
      ['Le directeur administratif et financier', 'Le technicien réseau', "L'auditeur externe"],
      'Le propriétaire a l’autorité et la responsabilité pour gérer le risque : un responsable métier.'
    ),
    q(
      'Quelle étape compare les niveaux de risque aux critères pour fixer des priorités ?',
      ["L'évaluation", "L'identification", "L'acceptation"],
      'Identifier → analyser (niveau) → évaluer (comparaison et priorités).'
    ),
    q(
      'Quand faut-il refaire l’appréciation des risques (8.2) ?',
      [
        'À intervalles planifiés et lors de changements importants',
        'Uniquement avant l’audit de certification',
        'Seulement après un incident grave'
      ],
      'Article 8.2.'
    ),
    q(
      'Un serveur vaut 100 000 € ; un incendie en détruirait 60 %. Quel est le SLE ?',
      ['60 000 €', '100 000 €', '40 000 €'],
      'SLE = valeur × facteur d’exposition = 100 000 × 0,6 = 60 000 €.'
    ),
    q(
      'Avec une matrice 4 × 4, un risque de vraisemblance 2 et de gravité 4 a un niveau de :',
      ['8', '6', '16'],
      '2 × 4 = 8.'
    ),
    q(
      'Quelle information documentée l’article 6.1.2 exige-t-il ?',
      ['Le processus d’appréciation des risques', 'La liste des fournisseurs', 'Le budget du SMSI'],
      'Les résultats des appréciations sont exigés en 8.2.'
    ),
    q(
      'Quelles approches d’identification propose l’ISO/IEC 27005:2022 ?',
      [
        'Par les événements et par les actifs',
        'Par les coûts et par les délais',
        'Par les audits et par les incidents'
      ],
      'Approche par les événements (scénarios stratégiques) et approche par les actifs (détaillée).'
    ),
    q(
      'Quel est le principal défaut de l’analyse purement qualitative ?',
      ['Sa subjectivité', 'Son coût en données chiffrées', 'Elle est interdite par la norme'],
      'Les échelles descriptives dépendent du jugement : on les cadre avec des descriptions précises.'
    ),
    q(
      'Que faut-il identifier pour chaque risque selon 6.1.2 c ?',
      ['Son propriétaire', 'Son auditeur', 'Son prix de vente'],
      'Identification des risques ET des propriétaires des risques.'
    ),
    q(
      'Dans 6.1.1, le départ annoncé du seul administrateur système est :',
      ['un risque pour l’atteinte des résultats du SMSI', 'une opportunité', 'une non-conformité'],
      '6.1.1 traite les risques et opportunités pour le SMSI lui-même.'
    ),
    vf(
      'Les critères d’acceptation des risques doivent être établis avant d’évaluer les risques.',
      true,
      'On ne peut pas comparer à des critères qui n’existent pas encore (6.1.2 a puis e).'
    ),
    vf(
      'Le RSSI doit être le propriétaire de tous les risques.',
      false,
      'Le RSSI conseille et anime. Les propriétaires sont ceux qui ont l’autorité sur l’activité concernée.'
    ),
    vf(
      "L'identification des risques porte sur la perte de confidentialité, d'intégrité et de disponibilité dans le périmètre.",
      true,
      '6.1.2 c 1.'
    ),
    vf(
      'Une appréciation des risques faite une fois au lancement du SMSI suffit pour toujours.',
      false,
      '8.2 : à intervalles planifiés et lors de changements importants.'
    ),
    vf(
      'EBIOS Risk Manager est une méthode compatible avec l’ISO 27001.',
      true,
      "Publiée par l'ANSSI, elle suit une logique par scénarios proche de l'approche par les événements de la 27005."
    ),
    tr(
      "L'appréciation des risques comprend l'[identification], l'[analyse] et l'[évaluation] des risques.",
      ['acceptation', 'certification'],
      'ISO 27005 et article 6.1.2.'
    ),
    tr(
      'ALE = [SLE] × ARO, et SLE = valeur de l’actif × [facteur d’exposition].',
      ['ROSI', 'RTO'],
      'Méthode quantitative classique.'
    ),
    rel(
      'Relie l’étape à son contenu',
      [
        ['Identifier', 'Recenser scénarios, menaces, vulnérabilités'],
        ['Analyser', 'Déterminer vraisemblance, gravité et niveau'],
        ['Évaluer', 'Comparer aux critères et prioriser'],
        ['Traiter', 'Choisir les options et les mesures'],
        ['Accepter', 'Décision du propriétaire sur le résiduel']
      ],
      'Le processus ISO 27005.'
    ),
    tri(
      'Approche qualitative ou quantitative ?',
      {
        Qualitative: [
          'Échelle faible / moyen / élevé',
          'Ateliers à dire d’expert',
          'Descriptions de gravité'
        ],
        Quantitative: ['ALE en euros', 'ARO = 0,25', 'Facteur d’exposition de 40 %']
      },
      'Échelles descriptives ou valeurs chiffrées.'
    ),
    ord(
      'Remets dans l’ordre le processus de gestion des risques',
      [
        'Établir le contexte et les critères',
        'Identifier les risques',
        'Analyser les risques',
        'Évaluer les risques',
        'Traiter les risques',
        'Accepter les risques résiduels'
      ],
      'Avec, en continu, communication et surveillance.'
    ),
    er(
      'Les résultats des appréciations des risques sont exigés à l’article {6.2|8.2}.',
      '6.2 = objectifs ; 8.2 = appréciation des risques en exploitation.'
    ),
    er(
      'Le niveau de risque combine la vraisemblance et la {vulnérabilité|gravité}.',
      'La vulnérabilité est un élément du scénario ; le niveau combine vraisemblance et conséquences.'
    ),
    er('EBIOS Risk Manager est publiée par {la CNIL|l’ANSSI}.', "C'est une méthode de l'ANSSI."),
    num(
      'Un incident coûte 120 000 € et se produit en moyenne une fois tous les 4 ans. Calcule l’ALE en euros.',
      30000,
      '€',
      0.01,
      'ARO = 1/4 = 0,25 ; ALE = 120 000 × 0,25 = 30 000 €.'
    ),
    cw(
      'Mots croisés : les risques',
      [
        ['CRITERES', 'Ils fixent les seuils d’acceptation'],
        ['PROPRIETAIRE', 'Il accepte le risque'],
        ['MATRICE', 'Vraisemblance × gravité'],
        ['EBIOS', 'Méthode de l’ANSSI'],
        ['REGISTRE', 'Liste des risques'],
        ['ANALYSE', 'Étape qui détermine le niveau']
      ],
      'Article 6.1.2.'
    )
  ]
});
