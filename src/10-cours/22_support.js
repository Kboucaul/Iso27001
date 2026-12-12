/**
 * Module : support — ressources, compétences, sensibilisation, communication (7.1 à 7.4)
 */

M({
  id: 'support',
  t: 'Ressources, compétences, sensibilisation, communication (7.1 à 7.4)',
  ic: 'users',
  col: '#0277bd',
  ep: 'Domaine 4 · Mettre en œuvre',
  gens: ['kpi'],
  cours: `
# 1. 7.1 Ressources
L'organisme **détermine et fournit** les ressources nécessaires pour établir, mettre en œuvre, tenir à jour et améliorer le SMSI : personnes, temps, budget, outils, locaux, prestataires.
- Preuve type : budget sécurité voté, fiches de poste, plan de charge, contrats.

# 2. 7.2 Compétences
L'organisme :
- a) **détermine** les compétences nécessaires des personnes dont le travail influe sur la performance de la sécurité ;
- b) s'assure qu'elles sont **compétentes** (formation initiale, formation, expérience) ;
- c) le cas échéant, mène des actions pour acquérir les compétences manquantes et **évalue l'efficacité** de ces actions ;
- d) **conserve** des informations documentées comme **preuves** des compétences.
|Action possible|Exemple|
|Former|formation Lead Implementer pour le RSSI|
|Accompagner|tutorat d'un administrateur junior par un senior|
|Réaffecter|confier la revue des journaux à une personne qualifiée|
|Recruter ou sous-traiter|SOC externe pour la surveillance 24 h/24|
- Évaluer l'efficacité : quiz après formation, observation sur le terrain, baisse des erreurs.
> Compétence = capacité à **appliquer** des connaissances et aptitudes pour obtenir les résultats attendus. Une attestation de présence ne prouve pas la compétence.

# 3. 7.3 Sensibilisation
Les personnes qui travaillent sous le contrôle de l'organisme doivent être **sensibilisées** :
- a) à la **politique** de sécurité ;
- b) à leur **contribution** à l'efficacité du SMSI, et aux bénéfices d'une meilleure performance ;
- c) aux **conséquences** d'un manquement aux exigences du SMSI.
|Formation|Sensibilisation|
|développe une compétence précise|fait connaître et adopter des comportements|
|public ciblé (administrateurs, développeurs)|tout le personnel, prestataires compris|
|exemple : durcissement Linux|exemple : reconnaître un courriel piégé|
- Méthodes : accueil des nouveaux, e-learning, affiches, quiz, campagnes de faux hameçonnage, retours d'incidents anonymisés, ambassadeurs sécurité.
= Taux de clic d'une campagne = nombre de clics / nombre de courriels reçus × 100

# 4. 7.4 Communication
L'organisme détermine les besoins de communication interne et externe pertinents pour le SMSI :
|Question|Exemple|
|a) sur quoi ?|politique, incidents, résultats d'audit, nouvelles règles|
|b) quand ?|chaque trimestre, à chaque incident majeur|
|c) avec qui ?|personnel, direction, clients, autorités, presse|
|d) comment ?|intranet, réunion, courriel, communiqué|
- (La version 2013 demandait aussi « qui communique » ; la 2022 a retiré ce point, mais il reste une bonne pratique.)
- La **communication de crise** se prépare à l'avance : porte-parole désigné, messages types, canaux de secours.
! Pendant un incident, un salarié ne doit pas commenter l'attaque sur les réseaux sociaux : seuls les porte-parole désignés s'expriment.
`,
  gloss: [
    ['Ressources', 'Personnes, temps, budget, outils et prestataires nécessaires au SMSI'],
    ['Compétence', 'Capacité à appliquer des connaissances et aptitudes pour obtenir des résultats'],
    ['Preuve de compétence', 'Information documentée : diplôme, certification, évaluation, expérience'],
    ['Efficacité d’une formation', 'Mesure de ce que la formation a réellement changé'],
    [
      'Sensibilisation',
      'Action qui fait connaître la politique, la contribution de chacun et les conséquences'
    ],
    ['Formation', 'Action qui développe une compétence précise'],
    ['Ambassadeur sécurité', 'Relais volontaire de la sécurité dans un service'],
    ['Campagne de faux hameçonnage', 'Envoi de faux courriels piégés pour entraîner le personnel'],
    ['Taux de clic', 'Part des destinataires ayant cliqué dans une campagne de test'],
    ['Plan de communication', 'Sur quoi, quand, avec qui et comment communiquer'],
    ['Communication de crise', 'Communication préparée pour un incident majeur'],
    ['Porte-parole', 'Personne autorisée à s’exprimer au nom de l’organisme'],
    ['E-learning', 'Formation en ligne'],
    ['Tutorat', 'Accompagnement d’une personne par un collègue expérimenté'],
    ['Plan de formation', 'Programme des actions de formation sur une période'],
    [
      'Personne sous le contrôle de l’organisme',
      'Salarié, intérimaire ou prestataire travaillant pour l’organisme'
    ]
  ],
  ex: [
    q(
      'Un administrateur a suivi une formation de 2 jours. Que faut-il encore faire selon 7.2 ?',
      [
        'Évaluer l’efficacité de l’action et conserver une preuve',
        'Rien, la présence suffit',
        'Le faire certifier par l’ANSSI'
      ],
      '7.2 c et d : évaluer l’efficacité, conserver des preuves.'
    ),
    q(
      'Sur quoi porte la sensibilisation selon 7.3 ?',
      [
        'La politique, la contribution de chacun et les conséquences d’un manquement',
        'La configuration des pare-feu',
        'Le chiffre d’affaires'
      ],
      'Les trois points a, b, c de 7.3.'
    ),
    q(
      'Quelle question n’apparaît plus dans l’article 7.4 de la version 2022 ?',
      ['Qui communique', 'Sur quoi communiquer', 'Avec qui communiquer'],
      'La 2022 garde : sur quoi, quand, avec qui, comment. « Qui communique » a été retiré, mais reste une bonne pratique.'
    ),
    q(
      'Un prestataire travaille dans les locaux. Doit-il être sensibilisé ?',
      ['Oui, s’il travaille sous le contrôle de l’organisme', 'Non, jamais', 'Seulement s’il est certifié'],
      '7.3 vise les personnes effectuant un travail sous le contrôle de l’organisme.'
    ),
    q(
      'Une campagne de faux hameçonnage : 450 courriels reçus, 36 clics. Quel est le taux de clic ?',
      ['8 %', '36 %', '12,5 %'],
      '36 / 450 × 100 = 8 %.'
    ),
    q(
      'Quelle action permet d’acquérir une compétence manquante en surveillance 24 h/24 ?',
      ['Sous-traiter à un SOC externe', 'Supprimer la surveillance', 'Afficher la politique'],
      '7.2 c : former, accompagner, réaffecter, recruter ou sous-traiter.'
    ),
    q(
      'Quelle est la différence entre formation et sensibilisation ?',
      [
        'La formation développe une compétence ciblée ; la sensibilisation fait adopter des comportements à tous',
        'Aucune',
        'La sensibilisation est réservée aux informaticiens'
      ],
      'Deux exigences distinctes : 7.2 et 7.3.'
    ),
    q(
      'Qui doit communiquer avec la presse pendant une cyberattaque ?',
      [
        'Le porte-parole désigné dans le plan de communication de crise',
        'Le premier salarié contacté',
        'Le stagiaire du service informatique'
      ],
      'Une communication maîtrisée évite les erreurs et les fuites.'
    ),
    q(
      'Quel article exige de déterminer et fournir les ressources du SMSI ?',
      ['7.1', '5.3', '9.3'],
      '7.1 Ressources (lié à l’engagement de la direction en 5.1 c).'
    ),
    vf(
      'Une attestation de présence suffit à prouver une compétence.',
      false,
      'La compétence se démontre par des résultats : évaluation, expérience, observation.'
    ),
    vf('La sensibilisation doit expliquer les conséquences d’un manquement aux règles.', true, '7.3 c.'),
    vf(
      'L’article 7.4 couvre la communication interne et externe.',
      true,
      'Besoins de communication interne et externe pertinents pour le SMSI.'
    ),
    vf(
      'Les preuves de compétence ne sont exigées que pour le RSSI.',
      false,
      'Pour toutes les personnes dont le travail influe sur la performance de la sécurité.'
    ),
    tr(
      'Article 7.4 : communiquer sur [quoi], [quand], avec [qui] et [comment].',
      ['combien', 'pourquoi pas'],
      'Les 4 questions de la communication.'
    ),
    tr(
      'Pour 7.2, on détermine les compétences, on [forme] si besoin, on évalue l’[efficacité] et on conserve des [preuves].',
      ['licencie', 'oublie'],
      'Article 7.2.'
    ),
    rel(
      'Relie le besoin à l’action',
      [
        ['Nouveau salarié', 'Session d’accueil sécurité'],
        ['Administrateur Linux', 'Formation au durcissement'],
        ['Tout le personnel', 'Campagne de faux hameçonnage'],
        ['Direction', 'Briefing sur NIS2 et sa responsabilité'],
        ['Développeurs', 'Formation au codage sécurisé']
      ],
      'Adapter les actions au public.'
    ),
    tri(
      'Formation ou sensibilisation ?',
      {
        Formation: [
          'Cours d’analyse de journaux',
          'Certification Lead Implementer',
          'Atelier de codage sécurisé'
        ],
        Sensibilisation: [
          'Affiche « Verrouille ton écran »',
          'Quiz sur le phishing',
          'Vidéo d’accueil sur la politique'
        ]
      },
      'Compétence ciblée ou comportement général.'
    ),
    ord(
      'Remets dans l’ordre la gestion des compétences',
      [
        'Déterminer les compétences nécessaires par rôle',
        'Évaluer les compétences actuelles',
        'Lancer des actions (formation, tutorat, recrutement)',
        'Évaluer l’efficacité des actions',
        'Conserver les preuves'
      ],
      'Article 7.2.'
    ),
    er('La sensibilisation relève de l’article {7.2|7.3}.', '7.2 = compétences ; 7.3 = sensibilisation.'),
    er(
      'Un salarié témoin d’une attaque {publie un message sur LinkedIn|laisse parler le porte-parole}.',
      'La communication externe est maîtrisée.'
    ),
    num(
      'Une campagne de faux phishing touche 1 200 salariés ; 90 cliquent. Calcule le taux de clic en %.',
      7.5,
      '%',
      0.01,
      '90 / 1 200 × 100 = 7,5 %.'
    ),
    cw(
      'Mots croisés : le support',
      [
        ['COMPETENCE', 'Article 7.2'],
        ['RESSOURCES', 'Article 7.1'],
        ['PHISHING', 'Hameçonnage en anglais'],
        ['PORTEPAROLE', 'Il parle à la presse'],
        ['ELEARNING', 'Formation en ligne']
      ],
      'Article 7.'
    )
  ]
});
