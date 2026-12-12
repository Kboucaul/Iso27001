/**
 * Module : leadership, politique, rôles et gouvernance (article 5)
 */

M({
  id: 'leader',
  t: 'Leadership, politique et rôles (article 5)',
  ic: 'crown',
  col: '#f4511e',
  ep: 'Domaine 3 · Planifier la mise en œuvre',
  gens: [],
  cours: `
# 1. 5.1 Leadership et engagement
La **direction** doit démontrer son leadership et son engagement vis-à-vis du SMSI. Elle :
- a) s'assure que la politique et les objectifs de sécurité sont établis et **compatibles avec l'orientation stratégique** ;
- b) **intègre** les exigences du SMSI dans les processus métier ;
- c) s'assure que les **ressources** nécessaires sont disponibles ;
- d) communique sur l'importance d'un management efficace de la sécurité et de la conformité aux exigences ;
- e) s'assure que le SMSI atteint les **résultats attendus** ;
- f) oriente et soutient les personnes qui contribuent à l'efficacité du SMSI ;
- g) promeut l'**amélioration continue** ;
- h) aide les autres managers à démontrer leur leadership dans leurs domaines.
> La direction peut **déléguer** des tâches, mais pas sa **responsabilité** : c'est elle qui rend compte de l'efficacité du SMSI.
- Preuves d'engagement que l'auditeur cherchera : politique signée, budget voté, présence aux revues de direction, décisions d'arbitrage, communication interne.

# 2. 5.2 La politique de sécurité de l'information
La direction établit une politique qui :
- a) est **adaptée à la mission** de l'organisme ;
- b) inclut des **objectifs** de sécurité ou fournit un **cadre** pour les fixer ;
- c) inclut l'engagement de **satisfaire aux exigences applicables** ;
- d) inclut l'engagement d'**amélioration continue** du SMSI.
La politique doit être :
- e) disponible sous forme d'**information documentée** ;
- f) **communiquée** au sein de l'organisme ;
- g) mise à disposition des **parties intéressées**, le cas échéant.
|Bonne politique générale|Mauvaise politique générale|
|2 à 5 pages, claire, signée par la direction|80 pages de détails techniques|
|fixe les principes et le cadre des objectifs|recopie le texte de la norme|
|renvoie vers des politiques thématiques (Annexe A 5.1)|jamais revue depuis 5 ans|
|connue du personnel|rangée dans un dossier que personne n'ouvre|
! La politique **générale** (article 5.2) n'est pas la même chose que les **politiques thématiques** (mesure 5.1 de l'Annexe A : accès, sauvegarde, télétravail…).

# 3. 5.3 Rôles, responsabilités et autorités
La direction s'assure que les responsabilités et autorités des rôles concernant la sécurité sont **attribuées et communiquées**. Elle attribue notamment la responsabilité :
- a) de s'assurer que le SMSI est **conforme** aux exigences de la norme ;
- b) de **rendre compte** à la direction de la **performance** du SMSI.
|Rôle|Responsabilité typique|
|Direction générale|approuve la politique, fournit les ressources, accepte le niveau de risque global|
|Comité sécurité|pilote le SMSI, arbitre, suit les indicateurs|
|RSSI|anime le SMSI, conseille, contrôle, rend compte|
|Propriétaire du risque|décide du traitement et accepte le risque résiduel|
|Propriétaire de l'actif|classe l'information, valide les accès|
|DSI|met en œuvre une grande partie des mesures techniques|
|DPO|veille au respect du RGPD|
|Managers|font appliquer les règles dans leur équipe (Annexe A 5.4)|
|Chaque salarié|applique les règles et signale les événements (6.8)|
- Outil pratique : la **matrice RACI** (Réalise, Approuve, Consulté, Informé) pour chaque processus.
|Lettre|Signification|
|R (Responsible)|celui qui réalise|
|A (Accountable)|celui qui approuve et rend des comptes, **un seul par tâche**|
|C (Consulted)|celui qu'on consulte avant|
|I (Informed)|celui qu'on informe après|

# 4. Gouvernance
- La **gouvernance** de la sécurité fixe la direction et le contrôle (qui décide, qui rend compte). Le **management** organise la mise en œuvre au quotidien.
- Une gouvernance type : comité de direction (stratégie) → comité de sécurité (pilotage) → RSSI et correspondants (opérations).
- NIS2 renforce cette logique : les organes de direction **approuvent** les mesures et peuvent être tenus **responsables**.
`,
  gloss: [
    ['Direction', 'Personne ou groupe qui oriente et dirige l’organisme au plus haut niveau'],
    ['Leadership', 'Capacité de la direction à orienter et soutenir le SMSI (5.1)'],
    [
      'Politique de sécurité',
      'Intentions et orientations de l’organisme, formalisées par la direction (5.2)'
    ],
    ['Engagement d’amélioration', 'Promesse incluse dans la politique d’améliorer le SMSI en continu'],
    ['Cadre des objectifs', 'Principes qui permettent de fixer les objectifs de sécurité'],
    ['Responsabilité', 'Obligation de réaliser une tâche ou d’en rendre compte'],
    ['Autorité', 'Pouvoir de décider et d’agir'],
    ['Matrice RACI', 'Tableau qui précise qui Réalise, Approuve, est Consulté ou Informé'],
    ['Accountable', 'Dans un RACI, celui qui approuve et rend des comptes (un seul)'],
    ['Comité sécurité', 'Instance qui pilote le SMSI et arbitre'],
    ['Gouvernance', 'Système de direction et de contrôle de la sécurité'],
    ['Délégation', 'Transfert d’une tâche, sans transfert de la responsabilité finale'],
    ['Orientation stratégique', 'Grands choix de développement de l’organisme'],
    ['Exemplarité', 'Application des règles par la direction elle-même'],
    ['Organigramme sécurité', 'Schéma des rôles de sécurité et de leurs liens'],
    ['Fiche de poste', 'Document qui décrit les missions, dont les responsabilités de sécurité'],
    ['Rendre compte', 'Informer la direction de la performance du SMSI (5.3 b)'],
    ['Intégration aux processus métier', 'Prise en compte du SMSI dans les activités courantes (5.1 b)']
  ],
  ex: [
    q(
      'Quel élément la politique de sécurité (5.2) doit-elle obligatoirement contenir ?',
      [
        'Un engagement d’amélioration continue du SMSI',
        'La liste des mots de passe par défaut',
        'Le nom de l’organisme de certification'
      ],
      'Elle inclut aussi l’engagement de satisfaire aux exigences et des objectifs (ou un cadre pour les fixer).'
    ),
    q(
      'La direction peut-elle déléguer sa responsabilité dans le SMSI au RSSI ?',
      [
        'Elle peut déléguer des tâches, pas sa responsabilité finale',
        'Oui, entièrement, par simple note interne',
        'Oui, si le RSSI est certifié Lead Implementer'
      ],
      'L’article 5.1 exige que la direction démontre son leadership ; elle reste responsable.'
    ),
    q(
      'Quelle responsabilité l’article 5.3 demande-t-il explicitement d’attribuer ?',
      [
        'Rendre compte à la direction de la performance du SMSI',
        'Rédiger le rapport annuel financier',
        'Choisir l’organisme de certification'
      ],
      '5.3 a) conformité du SMSI à la norme ; 5.3 b) rendre compte de sa performance.'
    ),
    q(
      'Quelle preuve montre le mieux l’engagement de la direction à un auditeur ?',
      [
        'Le compte rendu d’une revue de direction avec des décisions et un budget voté',
        'Une affiche de la politique dans le hall',
        'Un logo ISO sur le site web'
      ],
      'Les décisions et ressources effectives prouvent l’engagement, pas les affichages.'
    ),
    q(
      'Dans une matrice RACI, combien de « A » par tâche ?',
      ['Un seul', 'Au moins deux', 'Autant que de services'],
      'Une seule personne approuve et rend des comptes : sinon personne ne l’est vraiment.'
    ),
    q(
      'La politique générale de sécurité doit être :',
      [
        'documentée, communiquée en interne et mise à disposition des parties intéressées si nécessaire',
        'confidentielle et connue de la seule direction',
        'publiée sur les réseaux sociaux'
      ],
      'Article 5.2 e, f, g.'
    ),
    q(
      'Une politique de 80 pages détaille les ports du pare-feu. Quel est le problème ?',
      [
        'Elle mélange politique générale et règles techniques : illisible et vite obsolète',
        'Elle est trop courte',
        'Il n’y a aucun problème'
      ],
      'La politique générale fixe les principes ; le détail va dans les politiques thématiques et procédures.'
    ),
    q(
      'Qui fait appliquer les règles de sécurité dans chaque équipe (Annexe A 5.4) ?',
      ['Les managers', "L'auditeur externe", 'Le fournisseur d’antivirus'],
      'Responsabilités de la direction : les managers exigent l’application des règles.'
    ),
    q(
      'Que signifie « compatibles avec l’orientation stratégique » pour la politique et les objectifs ?',
      [
        'Ils soutiennent la stratégie de l’organisme au lieu de la freiner',
        'Ils sont copiés sur ceux d’un concurrent',
        'Ils sont fixés par l’ANSSI'
      ],
      '5.1 a : la sécurité sert la stratégie (exemple : ouvrir un service en ligne en sécurité).'
    ),
    q(
      'Qui accepte le niveau de risque résiduel global de l’organisme ?',
      [
        'La direction et les propriétaires des risques',
        'Le technicien du support',
        "L'organisme de certification"
      ],
      'Les propriétaires des risques acceptent leurs risques ; la direction fixe le niveau global acceptable.'
    ),
    vf(
      'L’article 5.1 exige que les exigences du SMSI soient intégrées aux processus métier.',
      true,
      '5.1 b : la sécurité n’est pas un monde à part.'
    ),
    vf(
      'La politique générale (5.2) et les politiques thématiques (Annexe A 5.1) sont la même chose.',
      false,
      'La générale fixe le cadre ; les thématiques traitent un sujet précis.'
    ),
    vf(
      'La politique peut fournir un cadre pour fixer les objectifs au lieu de lister les objectifs eux-mêmes.',
      true,
      '5.2 b : « inclut des objectifs… ou fournit un cadre pour l’établissement des objectifs ».'
    ),
    vf(
      'Le RSSI doit approuver lui-même la politique générale de sécurité.',
      false,
      'C’est la direction qui l’établit et l’approuve ; le RSSI la prépare souvent.'
    ),
    vf('La direction doit promouvoir l’amélioration continue.', true, '5.1 g.'),
    tr(
      'La politique inclut l’engagement de satisfaire aux [exigences] applicables et l’engagement d’[amélioration] continue.',
      ['économies', 'sanctions'],
      'Article 5.2 c et d.'
    ),
    tr(
      'RACI : R = [réalise], A = [approuve], C = consulté, I = [informé].',
      ['audite', 'achète'],
      'Responsible, Accountable, Consulted, Informed.'
    ),
    rel(
      'Relie le rôle à sa responsabilité',
      [
        ['Direction générale', 'Fournit les ressources et approuve la politique'],
        ['RSSI', 'Anime le SMSI et rend compte'],
        ['Propriétaire du risque', 'Accepte le risque résiduel'],
        ['Propriétaire de l’actif', 'Classe l’information'],
        ['Salarié', 'Applique les règles et signale les événements']
      ],
      'Article 5.3 et Annexe A 5.2.'
    ),
    rel(
      'Relie l’article à son sujet',
      [
        ['5.1', 'Leadership et engagement'],
        ['5.2', 'Politique'],
        ['5.3', 'Rôles, responsabilités et autorités']
      ],
      'Les trois sous-articles de l’article 5.'
    ),
    tri(
      'Preuve d’engagement de la direction ou non ?',
      {
        'Preuve solide': [
          'Budget sécurité voté',
          'Participation à la revue de direction',
          'Politique signée et communiquée',
          'Arbitrage tracé en comité'
        ],
        'Preuve faible': [
          'Logo ISO sur les cartes de visite',
          'Affiche jamais commentée',
          'Courriel transféré sans commentaire'
        ]
      },
      'L’auditeur cherche des décisions et des moyens réels.'
    ),
    ord(
      'Remets dans l’ordre la vie de la politique générale',
      [
        'Rédaction par le RSSI avec les métiers',
        'Approbation par la direction',
        'Communication à tout le personnel',
        'Mise à disposition des parties intéressées concernées',
        'Revue à intervalles planifiés'
      ],
      'Établir, approuver, communiquer, revoir.'
    ),
    er(
      'La politique de sécurité est établie par {le RSSI|la direction}.',
      'Article 5.2 : « La direction doit établir une politique… ».'
    ),
    er(
      'Dans un RACI, le « {I|A} » est celui qui approuve et rend des comptes.',
      'A = Accountable ; I = Informed.'
    ),
    cw(
      'Mots croisés : leadership',
      [
        ['DIRECTION', 'Elle établit la politique'],
        ['POLITIQUE', 'Article 5.2'],
        ['RACI', 'Matrice des rôles'],
        ['ENGAGEMENT', 'Ce que la direction démontre'],
        ['RESSOURCES', 'La direction doit les fournir'],
        ['GOUVERNANCE', 'Direction et contrôle']
      ],
      'Article 5.'
    )
  ]
});
