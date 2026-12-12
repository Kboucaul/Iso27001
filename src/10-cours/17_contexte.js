/**
 * Module : contexte de l'organisation, parties intéressées et domaine d'application (article 4)
 */

M({
  id: 'contexte',
  t: 'Contexte, parties intéressées et périmètre (article 4)',
  ic: 'map',
  col: '#6d4c41',
  ep: 'Domaine 3 · Planifier la mise en œuvre',
  gens: [],
  cours: `
# 1. 4.1 Comprendre l'organisation et son contexte
L'organisme détermine les **enjeux externes et internes** pertinents pour sa mission et qui influencent sa capacité à atteindre les résultats attendus du SMSI.
|Enjeux externes|Enjeux internes|
|lois et règlements (RGPD, NIS2), contrats|stratégie, objectifs, organisation|
|marché, concurrence, clients|culture, compétences, ressources|
|menaces (cybercriminalité, géopolitique)|systèmes d'information, processus, technologies|
|environnement (climat, catastrophes)|maturité en sécurité, incidents passés|
- Outils courants : **PESTEL** (politique, économique, social, technologique, environnemental, légal) pour l'externe, **SWOT** (forces, faiblesses, opportunités, menaces) pour une synthèse.
- Depuis l'**amendement de 2024**, l'organisme doit déterminer si le **changement climatique** est un enjeu pertinent (canicule en salle serveur, inondation d'un site, exigences de clients).
> Il n'y a pas d'information documentée exigée pour 4.1, mais l'auditeur demandera comment les enjeux ont été déterminés : garde une trace.

# 2. 4.2 Les parties intéressées
L'organisme détermine :
- a) les **parties intéressées** pertinentes pour le SMSI ;
- b) leurs **exigences** pertinentes ;
- c) parmi ces exigences, **celles qui seront traitées** par le SMSI (ajout 2022).
|Partie intéressée|Exemples d'exigences|
|Clients|confidentialité de leurs données, certification ISO 27001, clauses contractuelles|
|Autorités (CNIL, ANSSI)|RGPD, NIS2, notification des incidents|
|Actionnaires, direction|continuité, réputation, rentabilité|
|Salariés|respect de la vie privée, outils utilisables|
|Fournisseurs, hébergeurs|exigences d'accès, clauses de réversibilité|
|Assureurs|mesures minimales pour couvrir le risque cyber|
- Les exigences peuvent être légales, réglementaires ou contractuelles. Le SMSI n'est pas obligé de traiter **toutes** les attentes, mais doit dire lesquelles il traite.

# 3. 4.3 Le domaine d'application (périmètre)
L'organisme fixe les **limites** et l'**applicabilité** du SMSI en tenant compte :
- des enjeux (4.1) et des exigences (4.2) ;
- des **interfaces et dépendances** entre ses activités et celles réalisées par d'autres organismes (hébergeur, infogéreur, maison mère).
- Le domaine d'application doit être **disponible sous forme d'information documentée**.
|Limite|Exemple|
|Organisationnelle|la direction des opérations et le service client|
|Géographique|le siège de Lyon et le datacenter de Marseille|
|Technique|la plateforme SaaS « FactuPro » et son infrastructure|
|Processus|développement, hébergement et support de la plateforme|
! On ne peut pas exclure du périmètre une activité dont dépend la sécurité de ce qui est dans le périmètre, juste pour éviter un problème. Le périmètre doit être **cohérent** et ses exclusions **justifiées**.
- Un hébergeur externe peut être **hors du périmètre** : il devient alors une **interface**, gérée par les mesures fournisseurs (5.19 à 5.22).
- La certification porte sur le domaine d'application : il figure sur le **certificat**. Un périmètre très étroit peut décevoir les clients qui lisent le certificat.

# 4. 4.4 Le système de management
L'organisme établit, met en œuvre, tient à jour et améliore en continu un SMSI, **y compris les processus nécessaires et leurs interactions**, conformément aux exigences de la norme.
- Concrètement : cartographie des processus du SMSI, avec pilote, entrées, sorties et indicateurs.

# 5. Méthode pour le Lead Implementer
- 1. Lister les enjeux (ateliers avec la direction et les métiers, PESTEL, SWOT).
- 2. Lister les parties intéressées et leurs exigences (registre).
- 3. Choisir les exigences traitées par le SMSI.
- 4. Proposer un périmètre, avec ses limites et ses interfaces.
- 5. Le faire **valider par la direction**, puis le documenter.
> Un bon périmètre est **compréhensible** par un client, **cohérent** avec les risques et **réaliste** pour les ressources disponibles.
`,
  gloss: [
    ['Enjeu externe', 'Facteur extérieur à l’organisme qui influence le SMSI (lois, marché, menaces)'],
    ['Enjeu interne', 'Facteur propre à l’organisme qui influence le SMSI (culture, ressources, SI)'],
    [
      'PESTEL',
      'Analyse des facteurs politiques, économiques, sociaux, technologiques, environnementaux et légaux'
    ],
    ['SWOT', 'Analyse forces, faiblesses, opportunités, menaces'],
    [
      'Partie intéressée',
      'Personne ou organisme qui peut affecter ou être affecté par une décision ou activité'
    ],
    ['Exigence pertinente', 'Besoin d’une partie intéressée qui concerne la sécurité de l’information'],
    ['Domaine d’application', 'Limites et applicabilité du SMSI, documentées (4.3)'],
    ['Périmètre', 'Autre nom du domaine d’application'],
    ['Interface', 'Point de contact entre le SMSI et une activité réalisée par un autre organisme'],
    ['Dépendance', 'Activité dont le SMSI a besoin pour fonctionner'],
    ['Limite organisationnelle', 'Services ou entités inclus dans le SMSI'],
    ['Limite géographique', 'Sites inclus dans le SMSI'],
    ['Changement climatique', 'Enjeu à évaluer depuis l’amendement 2024 de l’ISO 27001'],
    ['Cartographie des processus', 'Schéma des processus du SMSI et de leurs interactions'],
    ['Registre des parties intéressées', 'Liste des parties intéressées et de leurs exigences'],
    ['Exigence contractuelle', 'Obligation de sécurité inscrite dans un contrat'],
    ['Exigence légale', 'Obligation imposée par une loi'],
    ['Exigence réglementaire', 'Obligation imposée par un règlement ou une autorité'],
    ['Pilote de processus', 'Personne responsable d’un processus et de ses résultats'],
    ['Certificat', 'Document émis par l’organisme de certification, qui mentionne le domaine d’application']
  ],
  ex: [
    q(
      'Quel article exige de déterminer les enjeux externes et internes ?',
      ['4.1', '4.2', '6.1.2'],
      '4.1 Compréhension de l’organisation et de son contexte.'
    ),
    q(
      "Qu'a ajouté la version 2022 à l'article 4.2 ?",
      [
        'Déterminer lesquelles des exigences des parties intéressées seront traitées par le SMSI',
        'Une liste obligatoire de 12 parties intéressées',
        'L’obligation de certifier ses fournisseurs'
      ],
      'Point c) de 4.2 : on dit quelles exigences le SMSI prend en charge.'
    ),
    q(
      "Quelle information documentée l'article 4.3 exige-t-il ?",
      [
        'Le domaine d’application du SMSI',
        'La liste des enjeux externes',
        'Le registre des parties intéressées'
      ],
      'Seul le domaine d’application est explicitement exigé sous forme documentée dans l’article 4.'
    ),
    q(
      'Une PME confie l’hébergement de sa plateforme à un fournisseur cloud. Comment le traiter dans le périmètre ?',
      [
        'Comme une interface et une dépendance, gérées par les mesures fournisseurs',
        "En l'ignorant complètement",
        "En l'intégrant de force au SMSI de la PME"
      ],
      'Les activités réalisées par d’autres organismes sont des interfaces et dépendances (4.3 c), maîtrisées via 5.19 à 5.23.'
    ),
    q(
      'Une nouvelle loi impose de notifier les incidents sous 24 h. C’est un enjeu :',
      ['externe', 'interne', 'hors sujet pour le SMSI'],
      'Lois et règlements sont des enjeux externes.'
    ),
    q(
      'La forte rotation du personnel informatique est un enjeu :',
      ['interne', 'externe', 'contractuel'],
      'Ressources et compétences propres = enjeu interne.'
    ),
    q(
      'Depuis l’amendement de 2024, que doit faire l’organisme au sujet du changement climatique ?',
      [
        'Déterminer s’il s’agit d’un enjeu pertinent',
        'Réduire ses émissions de 50 %',
        'Obtenir la certification ISO 14001'
      ],
      "L'exigence est de déterminer la pertinence de l'enjeu, pas de mener une politique climatique."
    ),
    q(
      'Un client exige une certification ISO 27001 dans son appel d’offres. C’est :',
      ['une exigence d’une partie intéressée (4.2)', 'un enjeu interne (4.1)', 'une non-conformité'],
      'Le client est une partie intéressée, son exigence est contractuelle.'
    ),
    q(
      'Quel outil aide à analyser les enjeux externes ?',
      ['PESTEL', 'Le diagramme de Gantt', 'La règle 3-2-1'],
      'Politique, économique, social, technologique, environnemental, légal.'
    ),
    q(
      'Une entreprise exclut son service informatique du périmètre, alors que la plateforme certifiée dépend entièrement de lui. Qu’en penser ?',
      [
        'Le périmètre n’est pas cohérent : une dépendance critique est écartée sans maîtrise',
        'C’est une bonne pratique pour simplifier',
        "C'est obligatoire pour les PME"
      ],
      'Le périmètre doit être cohérent avec les risques ; une dépendance critique doit être incluse ou maîtrisée comme interface.'
    ),
    q(
      'Qui valide le domaine d’application ?',
      ['La direction', 'Le prestataire cloud', "L'organisme de certification"],
      'C’est une décision de la direction. L’organisme de certification l’audite.'
    ),
    vf(
      'Le SMSI doit traiter toutes les attentes de toutes les parties intéressées.',
      false,
      'Il détermine lesquelles il traite (4.2 c).'
    ),
    vf(
      'Le domaine d’application figure sur le certificat ISO 27001.',
      true,
      'C’est pourquoi les clients le lisent : un périmètre trop étroit peut les décevoir.'
    ),
    vf(
      "L'article 4.1 exige une analyse PESTEL documentée.",
      false,
      'La norme n’impose aucune méthode. PESTEL et SWOT sont des outils possibles.'
    ),
    vf(
      'Les interfaces et dépendances avec d’autres organismes doivent être prises en compte pour fixer le périmètre.',
      true,
      'Article 4.3 c.'
    ),
    vf(
      'L’article 4.4 demande de définir les processus du SMSI et leurs interactions.',
      true,
      'Version 2022 : « y compris les processus nécessaires et leurs interactions ».'
    ),
    tr(
      "Pour fixer le domaine d'application, on tient compte des [enjeux] (4.1), des [exigences] (4.2) et des [interfaces] et dépendances.",
      ['objectifs', 'mesures'],
      'Article 4.3.'
    ),
    tr(
      'Un périmètre a des limites [organisationnelles], [géographiques], techniques et de processus.',
      ['financières', 'juridiques'],
      'On décrit qui, où, quoi.'
    ),
    rel(
      'Relie la partie intéressée à une de ses exigences',
      [
        ['CNIL', 'Notification des violations sous 72 h'],
        ['Client grand compte', 'Certificat ISO 27001 à jour'],
        ['Assureur cyber', 'MFA sur les accès distants'],
        ['Salariés', 'Respect de leur vie privée'],
        ['Actionnaires', 'Protection de la réputation']
      ],
      'Le registre des parties intéressées.'
    ),
    tri(
      'Enjeu externe ou interne ?',
      {
        Externe: [
          'Arrivée de NIS2',
          'Hausse des rançongiciels dans le secteur',
          'Canicules plus fréquentes',
          'Concurrent certifié'
        ],
        Interne: [
          'Culture d’entreprise peu sensible à la sécurité',
          'Migration vers le cloud prévue',
          'Départ du RSSI',
          'Budget réduit'
        ]
      },
      'Externe = environnement ; interne = organisme lui-même.'
    ),
    ord(
      'Remets dans l’ordre la définition du périmètre',
      [
        'Déterminer les enjeux externes et internes',
        'Identifier les parties intéressées et leurs exigences',
        'Choisir les exigences traitées par le SMSI',
        'Proposer les limites, interfaces et dépendances',
        'Faire valider par la direction et documenter'
      ],
      'Articles 4.1, 4.2 puis 4.3.'
    ),
    er(
      'Les exigences des parties intéressées sont traitées à l’article {4.1|4.2}.',
      '4.1 = enjeux ; 4.2 = parties intéressées.'
    ),
    er(
      'Le domaine d’application doit être {communiqué oralement|disponible sous forme d’information documentée}.',
      'Article 4.3, dernier alinéa.'
    ),
    cw(
      'Mots croisés : le contexte',
      [
        ['PESTEL', 'Analyse des facteurs externes'],
        ['SWOT', 'Forces, faiblesses, opportunités, menaces'],
        ['PERIMETRE', 'Domaine d’application'],
        ['INTERFACE', 'Point de contact avec un autre organisme'],
        ['CLIMAT', 'Enjeu ajouté en 2024'],
        ['ENJEU', 'Interne ou externe']
      ],
      'Article 4.'
    )
  ]
});
