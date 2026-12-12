/**
 * Module : préparer l'audit de certification (domaine 7) — ISO/IEC 17021-1, ISO/IEC 27006-1
 */

M({
  id: 'certif',
  t: 'Préparer l’audit de certification',
  ic: 'medal',
  col: '#f9a825',
  ep: 'Domaine 7 · Audit de certification',
  gens: ['cycle'],
  cours: `
# 1. Les trois types d'audit
|Type|Qui audite ?|Exemple|
|Première partie (interne)|l'organisme lui-même, ou un tiers pour son compte|audit interne 9.2|
|Seconde partie|un client ou une partie intéressée|une banque audite son prestataire|
|Tierce partie|un organisme indépendant|audit de certification|
- L'**organisme de certification** (OC) doit respecter l'ISO/IEC **17021-1** et l'ISO/IEC **27006-1**. Il est **accrédité** par un organisme d'accréditation (en France, le **COFRAC**), membre de l'**IAF**.
- Un certificat émis par un OC non accrédité a beaucoup moins de valeur : vérifie toujours l'accréditation.
! L'OC n'a pas le droit de **conseiller** l'organisme qu'il certifie : ce serait un conflit d'intérêts. Le consultant qui a aidé à mettre en place le SMSI ne peut pas non plus l'auditer pour la certification.

# 2. Le cycle de certification (3 ans)
|Année|Audit|
|Année 0|audit initial : **étape 1** puis **étape 2**, décision de certification|
|Année 1|audit de **surveillance** (le premier dans les 12 mois après la décision de certification)|
|Année 2|audit de **surveillance**|
|Année 3|audit de **renouvellement** avant l'expiration du certificat|
- Le certificat est valable **3 ans**.
- Les audits de surveillance portent sur une partie du système (avec toujours audit interne, revue de direction, actions correctives, incidents) ; le renouvellement revoit l'ensemble.

# 3. Étape 1 et étape 2
|Étape 1|Étape 2|
|revue de la **documentation** (périmètre, politique, risques, DdA)|évaluation de la **mise en œuvre** et de l'**efficacité**|
|compréhension du contexte et du périmètre|entretiens, observations, échantillons de preuves|
|vérifie que l'organisme est **prêt** pour l'étape 2|vérifie la conformité à toutes les exigences|
|planifie l'étape 2|conclut par une recommandation (ou non) de certification|
- Un délai sépare souvent les deux étapes pour laisser le temps de corriger les points relevés à l'étape 1.
- La **décision de certification** est prise par l'OC, par une personne ou un comité **qui n'a pas réalisé l'audit**.

# 4. Les non-conformités en audit de certification
|Type|Conséquence|
|NC majeure|pas de certification tant que les corrections et actions correctives ne sont pas vérifiées ; si l'OC ne peut pas les vérifier dans les **6 mois** suivant la fin de l'étape 2, il doit refaire une étape 2|
|NC mineure|plan d'actions accepté par l'OC, vérification lors de l'audit suivant|
|Observation / piste de progrès|pas d'obligation, mais à étudier|
- En surveillance, une NC majeure non traitée peut mener à la **suspension** puis au **retrait** du certificat.

# 5. Se préparer (rôle du Lead Implementer)
- Le SMSI doit avoir **fonctionné** : au moins un cycle complet avec audit interne et revue de direction.
- Faire un **audit à blanc** (pré-audit) avec un auditeur indépendant.
- Choisir l'OC : accréditation, expérience du secteur, disponibilité, prix (jours d'audit calculés selon l'effectif et la complexité, suivant l'ISO/IEC 27006-1).
- Préparer la **logistique** : salle, planning des entretiens, accès aux preuves, accompagnateur (guide) pour l'auditeur.
- **Briefer** les personnes interrogées : répondre honnêtement, montrer les preuves, dire « je ne sais pas, je vous oriente vers… » plutôt qu'inventer.
- Rassembler les documents clés : périmètre, politique, processus de risques, rapport de risques, DdA, plan de traitement, objectifs, preuves de compétence, résultats de mesure, rapports d'audit interne, CR de revue de direction, registre des NC.
> Après la certification : utiliser la marque de certification selon les règles de l'OC (jamais sur un **produit** comme s'il était certifié), maintenir le SMSI vivant, préparer la surveillance.
`,
  gloss: [
    ['Audit de première partie', 'Audit interne réalisé par ou pour l’organisme'],
    ['Audit de seconde partie', 'Audit réalisé par un client ou une partie intéressée'],
    ['Audit de tierce partie', 'Audit indépendant, par exemple de certification'],
    ['Organisme de certification', 'Organisme indépendant qui audite et certifie les systèmes de management'],
    ['Accréditation', 'Reconnaissance de la compétence d’un organisme de certification'],
    ['COFRAC', 'Comité français d’accréditation'],
    ['IAF', 'Forum international de l’accréditation'],
    ['Étape 1', 'Première partie de l’audit initial : documentation et préparation'],
    ['Étape 2', 'Deuxième partie de l’audit initial : mise en œuvre et efficacité'],
    ['Audit de surveillance', 'Audit annuel entre deux renouvellements'],
    ['Audit de renouvellement', 'Audit complet avant l’expiration du certificat'],
    ['Décision de certification', 'Décision prise par l’OC par une personne non impliquée dans l’audit'],
    ['Suspension', 'Mise en pause temporaire de la validité du certificat'],
    ['Retrait', 'Annulation du certificat'],
    ['Audit à blanc', 'Pré-audit pour tester sa préparation'],
    ['Marque de certification', 'Logo que l’organisme certifié peut utiliser selon des règles'],
    ['ISO/IEC 17021-1', 'Exigences pour les organismes certifiant des systèmes de management'],
    ['ISO/IEC 27006-1', 'Exigences complémentaires pour les organismes certifiant les SMSI'],
    ['Jours d’audit', 'Durée de l’audit calculée selon l’effectif et la complexité'],
    ['Guide', 'Accompagnateur de l’auditeur dans l’organisme']
  ],
  ex: [
    q(
      'Combien de temps un certificat ISO 27001 est-il valable ?',
      ['3 ans', '1 an', '5 ans'],
      'Cycle de 3 ans avec surveillances annuelles.'
    ),
    q(
      'Quand a lieu le premier audit de surveillance ?',
      [
        'Dans les 12 mois suivant la décision de certification',
        'Au bout de 3 ans',
        'Seulement en cas d’incident'
      ],
      'ISO/IEC 17021-1.'
    ),
    q(
      "Quel est l'objectif principal de l'étape 1 ?",
      [
        'Revoir la documentation et vérifier que l’organisme est prêt pour l’étape 2',
        'Délivrer le certificat',
        'Faire un test d’intrusion'
      ],
      'L’étape 2 évalue la mise en œuvre et l’efficacité.'
    ),
    q(
      'Qui prend la décision de certification ?',
      [
        'L’organisme de certification, par une personne ou un comité qui n’a pas réalisé l’audit',
        'Le responsable d’audit sur place',
        'Le RSSI de l’entreprise'
      ],
      'Séparation entre audit et décision.'
    ),
    q(
      "L'organisme de certification propose aussi de rédiger la politique de sécurité de son client. Qu'en penser ?",
      [
        'C’est interdit : conflit d’intérêts entre conseil et certification',
        'C’est une bonne idée pour gagner du temps',
        'C’est obligatoire'
      ],
      'ISO/IEC 17021-1 : l’OC ne conseille pas les organismes qu’il certifie.'
    ),
    q(
      'Que se passe-t-il en cas de NC majeure à l’étape 2 ?',
      [
        'Pas de certification tant que les corrections et actions ne sont pas vérifiées',
        'Le certificat est délivré avec une remarque',
        "L'audit est annulé définitivement"
      ],
      'Si la vérification n’est pas possible dans les 6 mois, une nouvelle étape 2 est nécessaire.'
    ),
    q(
      'En France, quel organisme accrédite les organismes de certification ?',
      ['Le COFRAC', "L'ANSSI", "L'AFNOR"],
      'Le COFRAC est l’instance nationale d’accréditation.'
    ),
    q(
      'Une banque audite la sécurité de son prestataire informatique. Quel type d’audit ?',
      ['Seconde partie', 'Première partie', 'Tierce partie'],
      'Un client qui audite son fournisseur.'
    ),
    q(
      'Un salarié interrogé ne connaît pas la réponse à une question de l’auditeur. Que doit-il faire ?',
      [
        'Le dire honnêtement et orienter vers la bonne personne',
        'Inventer une réponse plausible',
        'Refuser de répondre'
      ],
      'L’honnêteté évite les constats aggravés.'
    ),
    q(
      'Avant l’audit de certification, quel prérequis est indispensable ?',
      [
        'Un cycle complet avec audit interne et revue de direction',
        'Trois ans d’existence du SMSI',
        'Une certification ISO 9001'
      ],
      'L’auditeur doit voir le SMSI fonctionner.'
    ),
    q(
      'Que vérifie un audit de renouvellement ?',
      [
        'L’ensemble du SMSI avant l’expiration du certificat',
        'Uniquement les actions correctives',
        'Seulement la DdA'
      ],
      'Il revoit tout le système.'
    ),
    q(
      'Comment se calcule la durée d’un audit de certification ?',
      [
        'Selon l’effectif et la complexité, d’après l’ISO/IEC 27006-1',
        'Toujours 1 jour',
        'Selon le chiffre d’affaires uniquement'
      ],
      'Des tables de temps d’audit figurent dans la 27006-1.'
    ),
    vf(
      'Le consultant qui a mis en place le SMSI peut réaliser l’audit de certification.',
      false,
      'Conflit d’intérêts : il auditerait son propre travail.'
    ),
    vf(
      'Une NC mineure n’empêche pas la certification si un plan d’actions est accepté.',
      true,
      'L’OC vérifie la mise en œuvre lors de l’audit suivant.'
    ),
    vf(
      'Il est permis d’apposer le logo de certification ISO 27001 sur un produit vendu.',
      false,
      'La certification porte sur le système de management, pas sur un produit.'
    ),
    vf(
      'Un audit à blanc aide à repérer les écarts avant l’audit de certification.',
      true,
      'C’est une excellente préparation.'
    ),
    vf(
      'Un certificat peut être suspendu si une NC majeure n’est pas traitée en surveillance.',
      true,
      'Puis retiré si la situation n’est pas rétablie.'
    ),
    tr(
      'Cycle : audit [initial] (étapes 1 et 2), deux audits de [surveillance], puis un audit de [renouvellement].',
      ['blanc', 'interne'],
      'Le cycle de 3 ans.'
    ),
    tr(
      'L’étape 1 revoit la [documentation] ; l’étape 2 évalue la mise en œuvre et l’[efficacité].',
      ['rentabilité', 'publicité'],
      'Audit initial.'
    ),
    rel(
      'Relie le type d’audit à l’auditeur',
      [
        ['Première partie', 'Auditeur interne'],
        ['Seconde partie', 'Client'],
        ['Tierce partie', 'Organisme de certification accrédité']
      ],
      'Les trois types d’audit.'
    ),
    rel(
      'Relie la norme à son rôle',
      [
        ['ISO/IEC 27001', 'Exigences pour l’organisme audité'],
        ['ISO/IEC 17021-1', 'Exigences pour tout organisme de certification'],
        ['ISO/IEC 27006-1', 'Exigences en plus pour certifier les SMSI'],
        ['ISO 19011', 'Lignes directrices d’audit']
      ],
      'Qui suit quelle norme.'
    ),
    ord(
      'Remets dans l’ordre le cycle de certification',
      [
        'Audit à blanc',
        'Étape 1',
        'Étape 2',
        'Décision de certification',
        'Surveillance année 1',
        'Surveillance année 2',
        'Renouvellement'
      ],
      'Du pré-audit au renouvellement.'
    ),
    tri(
      'Étape 1 ou étape 2 ?',
      {
        'Étape 1': ['Revue de la DdA', 'Vérification du périmètre', 'Planification de l’étape 2'],
        'Étape 2': [
          'Entretiens avec les opérationnels',
          'Échantillon de revues de droits',
          'Vérification des tests de restauration'
        ]
      },
      'Documentation puis efficacité.'
    ),
    er('Le certificat ISO 27001 est valable {5|3} ans.', 'Cycle de 3 ans.'),
    er(
      'La décision de certification est prise par {l’auditeur sur place|une personne de l’OC qui n’a pas réalisé l’audit}.',
      'Séparation des fonctions.'
    ),
    num(
      "Une étape 2 se termine le 10 mars. Combien de mois au plus l'OC a-t-il pour vérifier la correction d'une NC majeure avant de devoir refaire une étape 2 ?",
      6,
      'mois',
      0,
      'ISO/IEC 17021-1 : 6 mois après le dernier jour de l’étape 2.'
    ),
    cw(
      'Mots croisés : certification',
      [
        ['COFRAC', 'Accréditeur français'],
        ['SURVEILLANCE', 'Audit annuel'],
        ['ETAPE', 'Il y en a deux à l’audit initial'],
        ['RETRAIT', 'Fin forcée du certificat'],
        ['BLANC', 'Audit d’entraînement'],
        ['TROIS', 'Durée du certificat en années']
      ],
      'Domaine 7.'
    )
  ]
});
