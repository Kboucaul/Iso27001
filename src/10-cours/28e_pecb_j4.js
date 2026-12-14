/**
 * Repères de la formation PECB Lead Implementer : jour 4 (sections 22 à 28)
 */

// ---------- Section 22 : surveillance, mesurage, analyse, évaluation ----------
PC(
  'mesure',
  `
# Repères de la formation : mesurer la performance
- Bonne pratique : partir d'un **besoin d'information**, c'est-à-dire une question de haut niveau sur la sécurité à laquelle la mesure doit répondre. Mesurer trop d'attributs, ou les mauvais, coûte cher et masque l'essentiel.
- **Surveillance** : observer pour connaître un état. **Mesurage** : déterminer une **valeur**. **Analyse** : comprendre les résultats. **Évaluation** : comparer aux objectifs.
- Deux familles : mesures de **performance** (résultats prévus : effectifs, jalons, degré d'application des mesures) et mesures d'**efficacité** (effet sur les objectifs de sécurité).
- Démarche : objectif de mesure → attribut → indicateur → évaluation. Exemple : objectif « tout le monde connaît les risques majeurs », attribut « salarié présent à la sensibilisation », indicateur « % de salariés présents ».
- Ce qu'on peut mesurer pour une mesure de sécurité : combien elle réduit la probabilité, combien elle réduit les conséquences, combien d'événements elle supporte avant de céder, en combien de temps elle détecte.
- **ISO/IEC 27004** : lignes directrices pour 9.1 (quoi et quand mesurer, comment analyser) ; non certifiable.
- Restitution : tableaux de bord **opérationnels ou tactiques** (temps réel, efficacité d'une mesure), **stratégiques** (indicateurs de haut niveau et prévisions pour les décideurs), rapports, jauges. Le tableau de bord est la forme ; les indicateurs sont le contenu.
`
);
PQ(22, 'Surveillance, mesurage, analyse et évaluation', 'mesure', [
  vf(
    'Avant de choisir des indicateurs, il est recommandé de définir le besoin d’information auquel ils répondront.',
    true,
    'On mesure pour répondre à une question de haut niveau sur la sécurité et l’efficacité du SMSI.'
  ),
  q(
    'Que désigne le mesurage ?',
    [
      'Déterminer une valeur',
      'Observer un système pour connaître son état',
      'Examiner un système pour mieux le comprendre'
    ],
    'Observer = surveillance ; comprendre = analyse.'
  ),
  q(
    'Quelle affirmation sur ISO/IEC 27004 est juste ?',
    [
      'Elle aide à évaluer la performance du SMSI',
      'Elle permet d’obtenir une certification',
      'Elle ne dit rien de ce qu’il faut mesurer'
    ],
    'Elle accompagne l’article 9.1 et précise quoi mesurer et quand.'
  ),
  q(
    'Sur quoi se concentre un tableau de bord stratégique ?',
    [
      'Sur des indicateurs de haut niveau et des prévisions pour les décideurs',
      'Sur le détail des tâches quotidiennes',
      'Sur l’évaluation individuelle des salariés'
    ],
    'Les tableaux opérationnels suivent les activités en temps réel.'
  ),
  q(
    'Le « % de mesures de la DdA déployées » est une mesure…',
    ['de performance', 'd’efficacité', 'de conformité légale'],
    'Elle suit le degré d’application ; l’efficacité regarde l’effet obtenu sur les objectifs.'
  ),
  q(
    'La « baisse du nombre d’incidents liés à l’hameçonnage » mesure plutôt…',
    ['l’efficacité', 'la performance', 'la conformité documentaire'],
    'On regarde si l’action a l’effet attendu sur l’objectif de sécurité.'
  ),
  ord(
    'Remets dans l’ordre la démarche de mesure',
    [
      'Fixer l’objectif de mesure',
      'Choisir l’attribut à mesurer',
      'Définir l’indicateur',
      'Évaluer l’atteinte de l’objectif'
    ],
    'Exemple : sensibilisation → présence → % de présents → comparaison à la cible.'
  ),
  vf(
    'Un tableau de bord et un indicateur désignent la même chose.',
    false,
    'Le tableau de bord présente l’information ; les indicateurs en sont le contenu.'
  )
]);

// ---------- Section 23 : audit interne ----------
PC(
  'audit',
  `
# Repères de la formation : l'audit interne
- Un **audit** est une évaluation fondée sur des **preuves** ; ses résultats vont à la **direction**, qui décide des actions.
|Type|Qui|But|
|1re partie (interne)|l'organisation elle-même ou pour son compte|revue de direction, besoins internes|
|2e partie (externe)|une partie intéressée, par exemple un client|vérifier un fournisseur, **pas de certification**|
|3e partie (externe)|organisme indépendant|**certification**|
- L'audit interne est **indépendant, objectif et consultatif** : il aide à améliorer. Ses objectifs sont approuvés par la direction. Il évalue : objectifs de sécurité, gouvernance, gestion des risques, efficacité des processus et mesures, cycle de vie du SMSI, revue du mesurage, amélioration continue, coordination avec les audits externes.
- **ISO 19011** : lignes directrices pour gérer un programme d'audit, réaliser des audits et évaluer la compétence des auditeurs. **Programme** (ensemble d'audits sur une période, géré en PDCA) ≠ **plan d'audit** (un audit précis).
- La personne qui **gère le programme** : en fixe l'étendue, détermine ses **risques et opportunités** après avoir fixé ses objectifs, constitue les équipes, définit les processus, **détermine les ressources**, tient les enregistrements, surveille et améliore le programme, le fait approuver.
- L'**auditeur interne** planifie et réalise les activités d'audit. Pour rester impartial, il n'a pas de rôle opérationnel dans ce qu'il audite (en général un an d'écart). Petite structure : on peut externaliser l'audit interne. Une **charte d'audit** est approuvée par la direction.
- **Preuves** (vérifiables) → **constatations** (preuves comparées aux critères : conformité, non-conformité, opportunité) → **conclusions** (après prise en compte des objectifs et de toutes les constatations).
- **Non-conformité** : non-satisfaction d'une exigence. On ne corrige pas tout en même temps : la direction priorise et l'auditeur vérifie que les délais sont réalistes. Un plan d'action par non-conformité : description, causes, actions à court et long terme, responsables.
`
);
PQ(23, 'Audit interne', 'audit', [
  q(
    'Que fournit ISO 19011 ?',
    [
      'Des lignes directrices pour gérer un programme d’audit et réaliser des audits de systèmes de management',
      'Des exigences pour les organismes de certification',
      'Uniquement les compétences des auditeurs SMSI'
    ],
    'Les exigences des organismes de certification sont dans ISO/IEC 17021-1 et 27006.'
  ),
  q(
    'Qui décide des actions à mener après la communication des résultats d’audit ?',
    ['La direction générale', 'L’équipe d’audit', 'Un consultant externe'],
    'L’audit constate ; la direction décide.'
  ),
  vf(
    'Les audits internes sont aussi appelés audits de seconde partie.',
    false,
    'Interne = première partie. La seconde partie est un audit externe mené par une partie intéressée, comme un client.'
  ),
  q(
    'Quelle affirmation sur l’audit interne est fausse ?',
    [
      'Il n’a aucun rôle de conseil dans l’organisation',
      'Il examine l’efficacité et l’efficience du SMSI',
      'Il est indépendant des activités auditées'
    ],
    'L’audit interne a un rôle consultatif : il aide à améliorer le SMSI.'
  ),
  q(
    'Quelle tâche revient à l’auditeur interne, et non au responsable du programme d’audit ?',
    [
      'Planifier les activités de l’audit',
      'Définir l’étendue du programme d’audit',
      'Allouer les ressources du programme'
    ],
    'L’étendue et les ressources relèvent de la gestion du programme.'
  ),
  q(
    'Quelle est la définition d’une non-conformité ?',
    [
      'La non-satisfaction d’une exigence',
      'Une coupure de service pour maintenance',
      'Un défaut de communication interne'
    ],
    'Définition d’ISO 9000.'
  ),
  vf(
    'L’organisation doit corriger toutes ses non-conformités en même temps.',
    false,
    'Chaque correction demande du temps et des ressources : la direction priorise, l’auditeur s’assure que les délais sont réalistes.'
  ),
  q(
    'Un client vient auditer la sécurité de son sous-traitant avant de renouveler le contrat. De quel audit s’agit-il ?',
    ['Un audit de seconde partie', 'Un audit de première partie', 'Un audit de tierce partie'],
    'Il est mené par une partie intéressée et ne mène pas à une certification.'
  ),
  ord(
    'Remets dans l’ordre le raisonnement de l’auditeur',
    [
      'Recueillir les preuves d’audit',
      'Les comparer aux critères pour rédiger les constatations',
      'Tenir compte des objectifs pour formuler les conclusions'
    ],
    'Preuves → constatations → conclusions (ISO 19011).'
  ),
  q(
    'Le RSSI qui a rédigé les procédures d’accès peut-il les auditer lui-même ?',
    [
      'Non : un auditeur interne ne doit pas auditer son propre travail',
      'Oui, c’est lui qui les connaît le mieux',
      'Oui, si l’audit est annoncé à l’avance'
    ],
    'L’indépendance et l’impartialité sont au cœur de l’audit interne.'
  )
]);

// ---------- Section 24 : revue de direction ----------
PC(
  'audit',
  `
# Repères de la formation : la revue de direction
- But : s'assurer que le SMSI reste **pertinent** (aligné sur les objectifs), **adéquat** et **efficace**. La direction en est responsable en dernier ressort ; elle a lieu à **intervalles planifiés** (au moins une fois par an conseillé).
- Éléments d'entrée préparés à l'avance : état des actions précédentes, changements d'enjeux internes et externes, besoins des parties intéressées, retours sur la performance (non-conformités, mesures, audits, objectifs), retours des parties intéressées, résultats de l'appréciation et du plan de traitement des risques, opportunités d'amélioration. La performance individuelle des salariés n'en fait **pas** partie.
- Éléments de sortie : décisions sur les **opportunités d'amélioration** et les **modifications du SMSI** (politique, objectifs, critères de risque, ressources et budget, plan de traitement, DdA, surveillance).
- On conserve des preuves : décisions, responsables et échéances, date et lieu, participants, critères utilisés.
`
);
PQ(24, 'Revue de direction', 'audit', [
  vf(
    'Une organisation qui vise la conformité à ISO/IEC 27001 doit tenir des revues de direction à intervalles planifiés.',
    true,
    'Article 9.3, avec des informations documentées sur les résultats.'
  ),
  q(
    'Lequel de ces éléments n’a PAS à figurer dans la revue de direction ?',
    [
      'L’évaluation individuelle de chaque salarié',
      'Les retours des parties intéressées',
      'Les retours sur la performance de la sécurité'
    ],
    'La revue porte sur le SMSI, pas sur la performance individuelle.'
  ),
  q(
    'Quels résultats doivent sortir de la revue de direction ?',
    [
      'Des décisions sur les opportunités d’amélioration et sur les modifications du SMSI',
      'La liste des salariés à former en priorité',
      'Le certificat de conformité signé par la direction'
    ],
    'Article 9.3.3.'
  ),
  q(
    'Quelles informations convient-il de documenter lors d’une revue de direction ?',
    [
      'Les résultats de la surveillance et de l’appréciation des risques examinés, et les décisions prises',
      'Uniquement la liste des présents',
      'Uniquement le budget de l’année suivante'
    ],
    'Décisions, actions, responsables, échéances, participants, éléments examinés.'
  ),
  q(
    'Quels trois critères la revue de direction vérifie-t-elle pour le SMSI ?',
    [
      'Pertinence, adéquation, efficacité',
      'Rapidité, coût, conformité',
      'Confidentialité, intégrité, disponibilité'
    ],
    'Le SMSI doit rester aligné, bien conçu et produire les résultats attendus.'
  ),
  q(
    'Une revue de direction se limite à une présentation sans décision. Quel est le problème ?',
    [
      'Elle ne produit pas les décisions exigées sur l’amélioration et les changements',
      'Elle aurait dû durer plus longtemps',
      'Elle aurait dû être menée par l’auditeur externe'
    ],
    'Sans décision, la revue n’atteint pas son but.'
  )
]);

// ---------- Section 25 : traitement des non-conformités ----------
PC(
  'amelio',
  `
# Repères de la formation : traiter les non-conformités
- Types : exigence de 27001 non satisfaite ; règle du SMSI non appliquée ; exigence légale ou contractuelle non respectée. On les repère par les audits, les incidents, les **plaintes de clients**, les alertes, les mesures hors critères, les objectifs manqués.
|Terme|Ce qu'il fait|
|Correction|élimine la non-conformité constatée|
|Action corrective|élimine la **cause** d'une non-conformité pour éviter qu'elle **se reproduise**|
|Action préventive|élimine la cause d'une non-conformité **potentielle**|
- **Efficacité** : niveau de réalisation des activités planifiées et d'obtention des résultats. **Efficience** : rapport entre le résultat et les ressources utilisées.
- Processus d'action corrective : 1. identifier et documenter ; 2. **analyser les causes profondes** ; 3. évaluer les options ; 4. choisir les solutions ; 5. mettre en œuvre ; 6. **suivre et vérifier l'efficacité** (c'est à l'organisation de le faire). L'« analyse de situation » regroupe causes, options et choix.
- Outils : diagramme d'**Ishikawa** (arête de poisson), méthode **8D** (équipe, description avec le 5W2H, confinement provisoire, causes profondes, choix des actions permanentes, mise en œuvre, prévention de la récidive, félicitations).
- **Un plan d'action par non-conformité**, avec un **délai** réaliste et des résultats vérifiables. La direction peut accepter le risque plutôt que d'agir, en le justifiant par écrit.
- Audit de certification : les plans d'action sont attendus dans le délai fixé (souvent **10 à 60 jours**) ; sinon l'organisme ne recommande pas la certification.
`
);
PQ(25, 'Traitement des non-conformités', 'amelio', [
  q(
    'Comment appelle-t-on l’action qui élimine la cause d’une non-conformité pour éviter qu’elle se reproduise ?',
    ['Une action corrective', 'Une correction', 'Une action préventive'],
    'La correction traite le symptôme ; l’action préventive vise une non-conformité potentielle.'
  ),
  q(
    'Selon ISO/IEC 27001, qui vérifie l’efficacité des actions correctives ?',
    ['L’organisation', 'L’auditeur interne seul', 'Le chef de projet seul'],
    'Article 10.2 : l’organisation examine l’efficacité de toute action corrective.'
  ),
  q(
    'Que doit contenir un plan d’action ?',
    ['Un délai de mise en œuvre', 'Le coût exact de chaque action', 'Les preuves de la non-conformité'],
    'Il corrige la non-conformité, a un calendrier et produit des résultats vérifiables.'
  ),
  vf(
    'Il vaut mieux regrouper toutes les non-conformités dans un seul plan d’action global.',
    false,
    'On attend un plan d’action pour chaque non-conformité.'
  ),
  q(
    'L’organisme audité n’a pas envoyé ses plans d’action dans le délai fixé. Conséquence ?',
    [
      'Il ne sera pas recommandé pour la certification',
      'L’auditeur ajoute une non-conformité majeure',
      'Il obtient automatiquement un délai supplémentaire'
    ],
    'Les organismes fixent souvent un délai de 10 à 60 jours.'
  ),
  q(
    'Que comprend l’analyse de situation dans le processus d’action corrective ?',
    [
      'L’évaluation des options et le choix des solutions',
      'L’identification et la documentation de la non-conformité',
      'Le suivi de l’efficacité des actions'
    ],
    'On y analyse aussi les causes profondes.'
  ),
  q(
    'Quel outil classe visuellement les causes possibles d’un problème par familles ?',
    ['Le diagramme d’Ishikawa', 'Le graphique radar', 'La matrice pouvoir / intérêt'],
    'Aussi appelé diagramme en arête de poisson ou causes-effets.'
  ),
  q(
    'Après une non-conformité, l’entreprise analyse d’abord les causes profondes, puis choisit ses actions correctives. Est-ce la bonne démarche ?',
    [
      'Oui, on analyse les causes avant de choisir les actions',
      'Non, il faut d’abord choisir des solutions puis chercher les causes',
      'Non, il faut corriger sans analyser'
    ],
    'Choisir une action sans connaître la cause revient à traiter le symptôme.'
  ),
  ord(
    'Remets dans l’ordre le processus d’action corrective',
    [
      'Identifier et documenter la non-conformité',
      'Analyser les causes profondes',
      'Évaluer les options',
      'Choisir les solutions',
      'Mettre en œuvre',
      'Suivre et vérifier l’efficacité'
    ],
    'Six étapes, de la constatation à la vérification.'
  ),
  tri(
    'Correction, action corrective ou action préventive ?',
    {
      Correction: ['Désactiver le compte oublié d’un ancien salarié'],
      'Action corrective': ['Relier le départ RH à la désactivation automatique des comptes'],
      'Action préventive': ['Vérifier les autres sorties de personnel avant tout constat']
    },
    'Corriger le cas, supprimer la cause, prévenir la récurrence ailleurs.'
  )
]);

// ---------- Section 26 : amélioration continue ----------
PC(
  'amelio',
  `
# Repères de la formation : améliorer en continu
- Le SMSI rend l'organisation **proactive** plutôt que réactive. La direction peut fixer des objectifs d'amélioration (efficacité, coûts, maturité).
- On apprécie régulièrement : la **pertinence** (enjeux, exigences, objectifs et risques sont-ils bien traités ?), l'**adéquation** (processus et mesures **compatibles** avec les objectifs, activités et processus de l'organisation ?), l'**efficacité** (résultats atteints, risques maîtrisés, non-conformités gérées ?).
- Facteurs de changement à surveiller : changements **organisationnels**, **technologiques**, externes et internes au SMSI.
- Fréquence de revue selon la **nature, la taille, la complexité, le profil de risque** et l'environnement ; au moins une fois par an, plus souvent au démarrage, en cas de changement technologique majeur ou d'évolution rapide de l'activité.
- On revoit les processus **régulièrement**, pas seulement quand une non-conformité apparaît.
- Communiquer sur la performance (aux salariés chaque mois, rapport annuel aux parties intéressées) ; tenir un **registre des changements** (identifiant, description, priorité, dates, signature).
- L'amélioration continue renforce aussi la **collaboration** entre équipes.
`
);
PQ(26, 'Amélioration continue', 'amelio', [
  q(
    'Lequel n’est PAS un facteur de changement du SMSI à surveiller ?',
    [
      'Les avis publiés sur les produits de l’entreprise',
      'Les changements technologiques',
      'Les changements organisationnels'
    ],
    'On surveille les changements organisationnels, technologiques, externes et internes au SMSI.'
  ),
  q(
    'De quoi dépend la fréquence de revue du SMSI ?',
    [
      'De la nature, de la taille, de la complexité, du profil de risque et de l’environnement de l’organisation',
      'Du nombre de salariés et du chiffre d’affaires uniquement',
      'De la satisfaction des salariés'
    ],
    'Au moins une fois par an est une bonne pratique.'
  ),
  vf(
    'L’amélioration continue n’a aucun effet sur la collaboration entre les équipes.',
    false,
    'En poursuivant des objectifs communs, les équipes renforcent leurs liens.'
  ),
  q(
    'Une entreprise ne revoit ses processus que lorsqu’une non-conformité apparaît. Est-ce une bonne pratique ?',
    [
      'Non, il faut les évaluer et les mettre à jour régulièrement',
      'Oui, c’est ce qu’exige la norme',
      'Non, la norme impose une revue chaque trimestre'
    ],
    'Le SMSI évolue avec l’organisation, même sans incident.'
  ),
  q(
    'Les processus du SMSI sont compatibles avec les objectifs et les activités de l’organisation. Quel critère est satisfait ?',
    ['L’adéquation', 'La pertinence', 'L’efficacité'],
    'Pertinence : enjeux et risques bien traités. Efficacité : résultats atteints.'
  ),
  q(
    'Que noter dans le registre des changements du SMSI ?',
    [
      'Un identifiant, la description, la priorité, les dates et la signature du responsable',
      'Uniquement le nom de la personne qui a demandé le changement',
      'Le coût de chaque changement pour le client'
    ],
    'Il assure la traçabilité des évolutions.'
  )
]);

// ---------- Section 27 : préparer l'audit de certification ----------
PC(
  'certif',
  `
# Repères de la formation : le parcours de certification
- **ISO/IEC 17011** : exigences pour les organismes d'**accréditation** (en général un par pays ; en France le COFRAC ; réseaux EA en Europe et IAF au niveau mondial). **ISO/IEC 17021-1** : organismes qui certifient des systèmes de management ; **17024** : certification de personnes ; **17065** : produits ; **27006** : spécificités SMSI.
- Étapes : choisir l'organisme (réputation, région et langue, références dans le secteur, audit combiné possible, compétence des auditeurs, prix) → **pré-audit** facultatif → **étape 1** → **étape 2** → **suivi** si besoin → certificat.
|Étape|Contenu|
|Étape 1|vérifier la **conception** du système et revoir les **informations documentées** ; environ 30 % du temps d'audit ; 2 à 4 semaines avant l'étape 2 ; en partie sur site conseillé|
|Étape 2|sur site : **mise en œuvre et efficacité** ; conformité, performance, exigences légales, maîtrise opérationnelle, audits internes et revue de direction, responsabilité de la direction|
|Suivi d'audit|valider les **plans d'action** et les corrections après des non-conformités ; souvent 4 à 12 semaines après, en une journée|
- L'auditeur émet une **recommandation** : favorable (pas de non-conformité), sous condition de plans d'actions correctives (non-conformités mineures), défavorable (non-conformité majeure). La **décision** revient au **comité de certification** de l'organisme, distinct des auditeurs.
- Non-conformité majeure non vérifiée dans les **6 mois** suivant le dernier jour de l'étape 2 : l'étape 2 est à refaire.
- Récuser un auditeur pour une raison valable : comportement non professionnel, conflit d'intérêts réel (a travaillé pour l'audité) ou perçu (a travaillé pour un concurrent important), a déjà audité l'organisme. Avoir audité récemment un concurrent ne suffit pas.
- Préparer : comprendre la norme, désigner les experts, prévoir les ressources, s'auto-évaluer, préparer le personnel et les documents. L'audité peut exiger que les documents soient consultés sur place.
- Ensuite : **audits de surveillance** annuels (audits internes et revue, suites des non-conformités, plaintes, efficacité, amélioration, changements, usage de la marque) et **renouvellement** au bout de 3 ans. La marque de certification ne va **jamais** sur un produit ou son emballage.
`
);
PQ(27, 'Préparation à l’audit de certification', 'certif', [
  q(
    'À quelle phase du processus de certification l’étape 2 appartient-elle ?',
    ['À l’audit initial', 'Aux activités préalables à l’audit', 'Aux activités postérieures à l’audit'],
    'L’audit initial comprend la préparation, l’étape 1 et l’étape 2.'
  ),
  q(
    'Lequel de ces motifs ne suffit PAS pour récuser un auditeur ?',
    [
      'Il a audité récemment un concurrent important',
      'Il a travaillé pour l’entreprise auditée',
      'Il a travaillé pour l’un des principaux concurrents de l’audité'
    ],
    'Auditer des concurrents fait partie du métier ; avoir été employé par l’un d’eux crée un conflit perçu.'
  ),
  q(
    'Quelle est l’activité principale de l’étape 1 ?',
    [
      'La revue des informations documentées',
      'La vérification de l’efficacité du système',
      'L’évaluation de toutes les exigences sur le terrain'
    ],
    'L’efficacité et la conformité sur le terrain sont vérifiées à l’étape 2.'
  ),
  vf(
    'À la fin de l’audit, l’auditeur décide lui-même d’accorder la certification.',
    false,
    'Il émet une recommandation ; le comité de certification de l’organisme décide.'
  ),
  q(
    'À quoi sert un audit de suivi ?',
    [
      'À valider les plans d’action et les actions correctives de l’audité',
      'À vérifier la conception du système',
      'À contrôler la maîtrise opérationnelle de tous les processus'
    ],
    'Il intervient souvent après une non-conformité majeure, avant la recommandation.'
  ),
  q(
    'L’auditeur relève deux non-conformités mineures et aucune majeure. Quelle recommandation est la plus probable ?',
    [
      'Favorable, sous réserve de plans d’actions correctives acceptés',
      'Défavorable',
      'Favorable sans aucune condition'
    ],
    'Les plans sont souvent vérifiés au prochain audit de surveillance.'
  ),
  q(
    'Une non-conformité majeure n’a pas pu être vérifiée dans les six mois après l’étape 2. Que se passe-t-il ?',
    ['L’étape 2 doit être refaite', 'Le certificat est délivré pour un an', 'L’étape 1 suffit à conclure'],
    'Exigence d’ISO/IEC 17021-1.'
  ),
  q(
    'Où l’entreprise certifiée peut-elle utiliser la marque de certification ?',
    [
      'Sur sa documentation commerciale, sans laisser croire qu’un produit est certifié',
      'Sur l’emballage de ses produits',
      'Sur les rapports de son laboratoire d’essais'
    ],
    'La certification porte sur le système de management, pas sur un produit.'
  ),
  q(
    'Quelle norme fixe les exigences des organismes d’accréditation ?',
    ['ISO/IEC 17011', 'ISO/IEC 17021-1', 'ISO/IEC 17024'],
    '17021-1 vise les organismes de certification de systèmes ; 17024, ceux qui certifient des personnes.'
  ),
  ord(
    'Remets dans l’ordre le parcours de certification',
    [
      'Choisir l’organisme de certification',
      'Pré-audit (facultatif)',
      'Étape 1',
      'Étape 2',
      'Suivi d’audit si nécessaire',
      'Décision et certificat'
    ],
    'Puis audits de surveillance annuels et renouvellement à 3 ans.'
  )
]);

// ---------- Section 28 : la certification PECB et l'examen ----------
PC(
  'certif',
  `
# Repères de la formation : l'examen et la certification PECB
- Niveaux : **Provisional Implementer**, **Implementer**, **Lead Implementer** (mettre en œuvre un SMSI **et** diriger une équipe), **Senior Lead Implementer**.
- L'**attestation de formation** prouve seulement la participation : ce n'est pas un certificat.
- Examen à **livre ouvert** : norme papier, support de formation, notes personnelles, dictionnaire papier. Questions **indépendantes** ou **basées sur un scénario**, chacune avec **trois options** et une seule bonne réponse. Correcteurs anonymes ; le formateur ne corrige pas.
- Après la réussite : **un an** pour déposer le dossier (CV, expérience de projet en heures, au moins **deux références** qui confirment l'expérience). Les diplômes ne remplacent pas l'expérience.
- Certification valable **3 ans**, avec des frais annuels de maintien (pas la première année) et des crédits de formation continue.
`
);
PQ(28, 'Examen et certification PECB', 'certif', [
  q(
    'Que reconnaît la certification Lead Implementer, par rapport à Implementer ?',
    [
      'La capacité à mettre en œuvre un SMSI et à diriger une équipe',
      'La capacité à auditer un SMSI pour un organisme de certification',
      'La simple participation à la formation'
    ],
    'Auditer relève du parcours Lead Auditor.'
  ),
  vf(
    'L’attestation de fin de formation vaut certification.',
    false,
    'Il faut réussir l’examen, déposer une demande et la voir approuvée.'
  ),
  q(
    'Quels documents sont autorisés pendant l’examen à livre ouvert ?',
    [
      'La norme papier, le support de formation, ses notes et un dictionnaire papier',
      'Uniquement la norme',
      'Aucun document'
    ],
    'Prépare tes onglets et tes notes : le temps passe vite.'
  ),
  q(
    'Comment sont construites les questions de l’examen ?',
    [
      'Une question et trois options, dont une seule bonne',
      'Une question et cinq options, plusieurs bonnes possibles',
      'Uniquement des questions ouvertes à rédiger'
    ],
    'Questions indépendantes ou rattachées à un scénario.'
  ),
  q(
    'Après avoir réussi l’examen, de combien de temps dispose-t-on pour demander la certification ?',
    ['Un an', 'Trois mois', 'Trois ans'],
    'Le dossier comprend l’expérience et au moins deux références.'
  ),
  q(
    'Pendant combien de temps une certification PECB est-elle valable ?',
    ['Trois ans', 'Un an', 'Cinq ans'],
    'Avec des frais annuels de maintien et de la formation continue.'
  )
]);
