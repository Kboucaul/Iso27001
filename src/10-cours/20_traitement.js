/**
 * Module : traitement des risques, Déclaration d'applicabilité, plan de traitement (6.1.3, 8.3)
 */

M({
  id: 'traitement',
  t: 'Traitement des risques et Déclaration d’applicabilité',
  ic: 'check',
  col: '#ad1457',
  ep: 'Domaine 3 · Planifier la mise en œuvre',
  gens: ['residuel', 'rosi'],
  cours: `
# 1. Les quatre options de traitement
|Option (ISO 27005)|Principe|Exemple|
|Modifier (réduire)|ajouter ou renforcer des mesures pour baisser vraisemblance ou gravité|MFA, sauvegardes hors ligne, formation|
|Maintenir (accepter, retenir)|garder le risque en connaissance de cause|risque faible, coût de traitement disproportionné|
|Éviter (refuser)|supprimer l'activité ou la source du risque|ne plus stocker les numéros de carte bancaire|
|Partager (transférer)|confier une part du risque à un tiers|assurance cyber, sous-traitance avec clauses|
! Le partage transfère une partie des **conséquences financières**, jamais la **responsabilité** : en cas de fuite chez un sous-traitant, l'organisme reste responsable vis-à-vis de ses clients et de la CNIL.
- Les options peuvent se **combiner** (réduire puis assurer le résiduel).

# 2. Ce que l'article 6.1.3 exige
L'organisme définit et applique un processus de traitement des risques pour :
- a) choisir les **options** de traitement appropriées, en tenant compte des résultats de l'appréciation ;
- b) déterminer **toutes les mesures nécessaires** à la mise en œuvre des options choisies (elles peuvent venir de n'importe quelle source) ;
- c) **comparer** ces mesures avec celles de l'**Annexe A** pour vérifier qu'aucune mesure nécessaire n'a été **omise** ;
- d) produire une **Déclaration d'applicabilité** (DdA) ;
- e) élaborer un **plan de traitement** des risques ;
- f) obtenir des **propriétaires des risques** l'**approbation** du plan et l'**acceptation** des risques résiduels.
- Information documentée exigée : le processus de traitement (6.1.3), puis les **résultats** du traitement (8.3).
> L'Annexe A n'est **pas exhaustive** : on peut ajouter des mesures venues d'ailleurs (NIS2, PCI DSS, guides ANSSI, mesures maison).

# 3. La Déclaration d'applicabilité (DdA, en anglais SoA)
Elle contient :
- les **mesures nécessaires** (Annexe A et autres) ;
- la **justification de leur inclusion** ;
- le fait qu'elles soient **mises en œuvre ou non** ;
- la **justification de l'exclusion** de toute mesure de l'Annexe A.
|N°|Mesure|Applicable|Justification|Mise en œuvre|
|5.15|Contrôle d'accès|oui|risques R03, R07 ; exigence client|oui|
|8.25|Cycle de développement sécurisé|non|aucun développement dans le périmètre (tout est acheté sur étagère)|sans objet|
|7.4|Surveillance physique|oui|risque R12 intrusion entrepôt|en cours (T2)|
- Une justification d'exclusion valable repose sur un **fait** (pas d'activité concernée, risque non identifié) et non sur « c'est trop cher » ou « on n'a pas le temps ».
- La DdA est un document **central** de l'audit : l'auditeur la parcourt mesure par mesure.
! Une mesure **exigée par la loi ou un contrat** est nécessaire même si l'analyse de risques ne la fait pas ressortir.

# 4. Le plan de traitement des risques
Pour chaque action : le risque concerné, la mesure, le **responsable**, les **ressources**, l'**échéance**, la façon d'évaluer le résultat.
- Le plan est **approuvé** par les propriétaires des risques.
- Il est suivi en comité et alimente les objectifs (6.2).
- 8.3 : le plan est **mis en œuvre** et ses résultats sont conservés.

# 5. Calculer le risque résiduel
= Risque résiduel = vraisemblance après mesures × gravité après mesures
- Exemple : risque initial V = 4, G = 3 → 12. Sauvegardes immuables (gravité 3 → 1) et filtrage (vraisemblance 4 → 3) → résiduel 3 × 1 = 3, sous le seuil d'acceptation de 4.
- Si le résiduel reste au-dessus du seuil : nouvelle mesure, autre option, ou acceptation **formelle et justifiée** par le propriétaire (si les critères le permettent).

# 6. Choisir et concevoir les mesures
- Croiser **efficacité**, **coût**, **faisabilité**, **délai**, impact sur les utilisateurs.
- Préférer les mesures qui couvrent **plusieurs risques**.
- Équilibrer préventif, détectif et correctif.
- Documenter le **pourquoi** : chaque mesure de la DdA doit pouvoir être reliée à un risque, une exigence ou une bonne pratique retenue.
`,
  gloss: [
    ['Traitement du risque', 'Processus destiné à modifier un risque'],
    ['Réduction du risque', 'Option qui ajoute des mesures pour baisser vraisemblance ou gravité'],
    ['Maintien du risque', 'Option qui consiste à accepter le risque en connaissance de cause'],
    ['Évitement du risque', 'Option qui supprime l’activité à l’origine du risque'],
    ['Partage du risque', 'Option qui confie une part du risque à un tiers (assurance, contrat)'],
    [
      'Déclaration d’applicabilité',
      'Document listant les mesures nécessaires, leurs justifications et leur état (DdA, SoA)'
    ],
    [
      'Justification d’exclusion',
      'Raison factuelle pour laquelle une mesure de l’Annexe A n’est pas retenue'
    ],
    ['Plan de traitement des risques', 'Liste des actions avec responsables, ressources et échéances'],
    ['Acceptation du risque', 'Décision éclairée de prendre un risque'],
    ['Risque résiduel', 'Risque subsistant après traitement'],
    ['Assurance cyber', 'Contrat qui couvre une partie des pertes financières d’un incident'],
    ['Mesure compensatoire', 'Mesure alternative qui atteint le même objectif'],
    ['SoA', 'Statement of Applicability, nom anglais de la DdA'],
    ['Omission', 'Mesure nécessaire oubliée, détectée par la comparaison à l’Annexe A'],
    ['Efficacité d’une mesure', 'Capacité de la mesure à réduire réellement le risque'],
    ['Responsable d’action', 'Personne chargée de mettre en œuvre une action du plan'],
    ['Échéance', 'Date à laquelle une action doit être terminée'],
    ['PCI DSS', 'Référentiel de sécurité des données de cartes de paiement']
  ],
  ex: [
    q(
      'Une boutique en ligne décide de ne plus stocker les numéros de carte et de passer par un prestataire de paiement. Quelle option de traitement ?',
      ['Éviter le risque', 'Maintenir le risque', 'Réduire le risque'],
      'On supprime la source du risque (le stockage local).'
    ),
    q(
      'Une PME souscrit une assurance cyber. Quelle option ?',
      ['Partager le risque', 'Éviter le risque', 'Réduire la vraisemblance'],
      'L’assurance prend en charge une part des conséquences financières.'
    ),
    q(
      'Que doit contenir la DdA ?',
      [
        'Les mesures nécessaires, la justification de leur inclusion, leur mise en œuvre ou non, la justification des exclusions',
        'La liste des salariés et de leurs mots de passe',
        'Le résultat de l’audit de certification'
      ],
      'Article 6.1.3 d.'
    ),
    q(
      'Pourquoi comparer ses mesures à l’Annexe A (6.1.3 c) ?',
      [
        'Pour vérifier qu’aucune mesure nécessaire n’a été omise',
        'Pour appliquer obligatoirement les 93 mesures',
        'Pour calculer le prix de la certification'
      ],
      "L'Annexe A sert de liste de contrôle : on n’est pas obligé de tout appliquer, mais on ne doit rien oublier de nécessaire."
    ),
    q(
      'Quelle justification d’exclusion de la mesure 8.30 (développement externalisé) est recevable ?',
      [
        'L’organisme n’externalise aucun développement dans le périmètre',
        'C’est trop cher à mettre en place',
        "L'auditeur ne la contrôlera pas"
      ],
      'Une exclusion repose sur un fait : l’activité n’existe pas dans le périmètre.'
    ),
    q(
      'Qui approuve le plan de traitement et accepte les risques résiduels ?',
      ['Les propriétaires des risques', 'Le prestataire informatique', 'Les auditeurs internes'],
      '6.1.3 f.'
    ),
    q(
      'Une entreprise confie sa paie à un prestataire qui subit une fuite. Qui reste responsable vis-à-vis des salariés et de la CNIL ?',
      [
        "L'entreprise (responsable de traitement), même si une part du risque a été partagée",
        'Uniquement le prestataire',
        'Personne'
      ],
      'Le partage transfère une part des conséquences, pas la responsabilité.'
    ),
    q(
      'Risque initial : vraisemblance 4, gravité 3. Après mesures : vraisemblance 2, gravité 2. Quel est le risque résiduel ?',
      ['4', '12', '6'],
      '2 × 2 = 4.'
    ),
    q(
      'Une mesure absente de l’Annexe A (par exemple une exigence PCI DSS) peut-elle figurer dans la DdA ?',
      [
        'Oui, les mesures nécessaires peuvent venir de n’importe quelle source',
        'Non, seules les 93 mesures sont permises',
        'Seulement avec l’accord de l’ISO'
      ],
      '6.1.3 b : les mesures peuvent venir de toute source.'
    ),
    q(
      "Quel article exige de mettre en œuvre le plan de traitement et d'en conserver les résultats ?",
      ['8.3', '6.2', '9.1'],
      '8.3 Traitement des risques de sécurité de l’information (fonctionnement).'
    ),
    q(
      'Une mesure est exigée par un contrat client mais l’analyse de risques ne la fait pas ressortir. Que faire ?',
      [
        'L’inclure : une exigence contractuelle la rend nécessaire',
        'L’exclure car le risque est faible',
        'Demander à l’auditeur'
      ],
      'Les exigences légales et contractuelles s’imposent (4.2, Annexe A 5.31).'
    ),
    vf(
      'Il faut obligatoirement mettre en œuvre les 93 mesures de l’Annexe A.',
      false,
      'On met en œuvre les mesures nécessaires ; les autres sont exclues avec justification.'
    ),
    vf(
      'La DdA doit indiquer si chaque mesure retenue est mise en œuvre ou non.',
      true,
      'Version 2022 : le statut de mise en œuvre fait partie du contenu exigé.'
    ),
    vf(
      'Accepter un risque au-dessus des critères est possible sans aucune trace.',
      false,
      'L’acceptation doit être une décision formelle des propriétaires, conforme aux critères définis, et tracée.'
    ),
    vf(
      'Plusieurs options de traitement peuvent être combinées pour un même risque.',
      true,
      'Par exemple : réduire avec des mesures, puis partager le résiduel avec une assurance.'
    ),
    vf(
      '« Trop coûteux » est une justification suffisante pour exclure une mesure nécessaire.',
      false,
      'Si la mesure est nécessaire, on cherche une mesure compensatoire ou on accepte formellement le risque ; on ne l’exclut pas « parce que c’est cher ».'
    ),
    tr(
      'Les 4 options de traitement : [réduire], [maintenir], [éviter] et [partager].',
      ['ignorer', 'auditer'],
      'ISO 27005 (modifier, retenir, éviter, partager).'
    ),
    tr(
      'Le plan de traitement précise pour chaque action le [responsable], les [ressources] et l’[échéance].',
      ['auditeur', 'certificat'],
      'Qui, avec quoi, pour quand.'
    ),
    rel(
      'Relie la décision à l’option de traitement',
      [
        ['Installer un EDR sur tous les postes', 'Réduire'],
        ['Fermer le site de vente en Russie', 'Éviter'],
        ['Souscrire une assurance cyber', 'Partager'],
        ['Garder un vieux poste isolé sans réseau', 'Maintenir']
      ],
      'Les 4 options ISO 27005.'
    ),
    tri(
      'Justification d’exclusion recevable ou non ?',
      {
        Recevable: [
          'Aucun développement dans le périmètre',
          'Aucun local : 100 % télétravail et cloud',
          'Aucun support amovible autorisé ni utilisé'
        ],
        'Non recevable': ['Pas le temps cette année', 'Mesure trop chère', 'Le concurrent ne l’a pas']
      },
      'Une exclusion se fonde sur des faits et sur l’analyse de risques.'
    ),
    ord(
      'Remets dans l’ordre le processus de traitement (6.1.3)',
      [
        'Choisir les options de traitement',
        'Déterminer toutes les mesures nécessaires',
        'Comparer avec l’Annexe A',
        'Produire la Déclaration d’applicabilité',
        'Élaborer le plan de traitement',
        'Faire approuver le plan et accepter le résiduel'
      ],
      'Points a à f de 6.1.3.'
    ),
    er(
      'Le partage du risque transfère {la responsabilité|une partie des conséquences}.',
      'La responsabilité reste à l’organisme.'
    ),
    er(
      'La DdA s’appelle en anglais {Risk Register|Statement of Applicability}.',
      'SoA = Statement of Applicability.'
    ),
    num(
      'Risque initial V = 3, G = 4. Une mesure baisse la vraisemblance à 1, la gravité reste 4. Calcule le niveau résiduel.',
      4,
      '',
      0,
      'Résiduel = 1 × 4 = 4.'
    ),
    cw(
      'Mots croisés : traitement',
      [
        ['EVITER', 'Supprimer l’activité risquée'],
        ['PARTAGER', 'Avec un assureur par exemple'],
        ['REDUIRE', 'Ajouter des mesures'],
        ['EXCLUSION', 'Elle doit être justifiée dans la DdA'],
        ['PLAN', 'De traitement des risques'],
        ['ASSURANCE', 'Elle couvre les pertes financières']
      ],
      'Article 6.1.3.'
    )
  ]
});
