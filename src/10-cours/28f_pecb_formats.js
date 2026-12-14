/**
 * Formats de questions de la formation : « À la fois A et B » (options dans un ordre fixe), phrases à compléter,
 * questions négatives (« Lequel n'est PAS… ? »). Rédaction originale, ajoutée aux séries des sections et aux modules.
 */

function PQ2(n, items) {
  const s = PECB_Q.find(x => x.n === n),
    m = MODS.find(x => x.id === s.mod);
  items.forEach(it => (it.src = 'pecb' + n));
  s.items.push(...items);
  m.ex.push(...items);
}
const AB = 'À la fois A et B';

PQ2(1, [
  qf(
    'Quelles normes fournissent des lignes directrices sans permettre de certification ?',
    ['ISO/IEC 27003', 'ISO/IEC 27005', AB],
    2,
    'Les deux sont des guides : 27003 explique 27001, 27005 accompagne la gestion des risques.'
  ),
  q(
    '______ définit les exigences pour établir, mettre en œuvre, tenir à jour et améliorer un SMSI.',
    ['ISO/IEC 27001', 'ISO/IEC 27000', 'ISO/IEC 27007'],
    '27000 donne le vocabulaire ; 27007 traite de l’audit des SMSI.'
  ),
  q(
    'Laquelle de ces normes n’est PAS consacrée à la sécurité dans un secteur particulier ?',
    ['ISO/IEC 27005', 'ISO/IEC 27011', 'ISO 27799'],
    '27011 vise les télécoms et 27799 la santé ; 27005 traite des risques pour tous les organismes.'
  )
]);
PQ2(2, [
  qf(
    'Qu’est-ce qui peut faire partie des éléments d’un système de management ?',
    ['La structure et les rôles de l’organisme', 'La planification et les opérations', AB],
    2,
    'Structure, rôles et responsabilités, planification et opérations.'
  ),
  q(
    'L’______ consiste à identifier et gérer méthodiquement les processus d’un organisme et leurs interactions.',
    ['approche processus', 'approche par les risques', 'analyse des écarts'],
    'La sortie d’un processus devient souvent l’entrée du suivant.'
  ),
  q(
    'Lequel n’est PAS un thème de l’Annexe A de la version 2022 ?',
    ['Mesures de conformité', 'Mesures applicables aux personnes', 'Mesures physiques'],
    'Les quatre thèmes : organisationnelles, personnes, physiques, technologiques.'
  )
]);
PQ2(3, [
  qf(
    'Quels exemples sont des actifs organisationnels virtuels ?',
    ['La réputation de l’entreprise', 'Les plans d’affaires', AB],
    2,
    'Les actifs virtuels comprennent aussi l’image en ligne et la propriété intellectuelle.'
  ),
  qf(
    'Une alarme anti-intrusion est installée dans l’entrepôt. Comment la classer ?',
    ['Mesure technique', 'Mesure détective', AB],
    2,
    'Elle repose sur une installation technique et elle signale un événement.'
  ),
  q(
    'Une ______ est une faiblesse d’un actif ou d’une mesure qui peut être exploitée par une ou plusieurs menaces.',
    ['vulnérabilité', 'menace', 'conséquence'],
    'Définition de l’ISO/IEC 27000.'
  ),
  q(
    'Lequel n’est PAS un exemple de menace ?',
    ['Des mots de passe trop courts', 'Un incendie dans la salle serveur', 'L’hameçonnage d’un salarié'],
    'Des mots de passe faibles sont une vulnérabilité que la menace exploite.'
  )
]);
PQ2(4, [
  qf(
    'Quels facteurs orientent le choix de l’approche de mise en œuvre du SMSI ?',
    ['Les délais attendus', 'Le soutien de la direction', AB],
    2,
    'S’y ajoutent la maturité, le domaine d’application et les lois applicables.'
  ),
  q(
    'L’approche ______ consiste à mettre en œuvre le SMSI de manière globale plutôt que processus par processus.',
    ['systémique', 'itérative', 'commerciale'],
    'À ne pas confondre avec l’approche systématique (bonnes pratiques de gestion de projet).'
  ),
  q(
    'Laquelle n’est PAS une recommandation pour réussir la mise en œuvre ?',
    [
      'Créer des processus nouveaux, indépendants de ceux qui existent',
      'Impliquer les parties intéressées dès le départ',
      'Nommer un chef de projet SMSI'
    ],
    'On intègre au contraire le SMSI aux processus existants.'
  )
]);
PQ2(5, [
  qf(
    'Quelles exigences des parties intéressées l’article 4.2 peut-il conduire à prendre en compte ?',
    ['Des obligations légales et contractuelles', 'Des exigences liées au changement climatique', AB],
    2,
    'L’amendement de 2024 précise que les parties intéressées peuvent avoir des exigences climatiques.'
  ),
  q(
    'Une ______ est une personne ou un organisme qui peut influer sur une décision ou être affecté par elle.',
    ['partie intéressée', 'autorité de contrôle', 'unité organisationnelle'],
    'Définition inspirée d’ISO 9000 et reprise par 27000.'
  ),
  qf(
    'Quels éléments relèvent du contexte interne de l’organisation ?',
    ['La gouvernance et la structure', 'Les concurrents du secteur', AB],
    0,
    'Les concurrents relèvent du contexte externe et de l’analyse des parties intéressées.'
  )
]);
PQ2(6, [
  qf(
    'Quels éléments influencent le domaine d’application du SMSI ?',
    ['Les fonctions de support (informatique, applications)', 'Les activités externalisées', AB],
    2,
    'Il faut considérer les fonctions support et les fonctions confiées à des prestataires.'
  ),
  qf(
    'Quelles dimensions prend-on en compte pour fixer les limites du SMSI ?',
    ['Les limites du système d’information', 'Les limites physiques', AB],
    2,
    'Avec les limites organisationnelles, ce sont les trois limites du domaine.'
  ),
  q(
    'Selon l’approche ______, le responsable du programme choisit la limite qui sert ses objectifs d’analyse.',
    ['commune', 'réaliste', 'itérative'],
    'L’approche réaliste reprend la limite utilisée par les utilisateurs eux-mêmes.'
  )
]);
PQ2(7, [
  qf(
    'Que convient-il d’inclure dans le plan de projet SMSI ?',
    ['Les problèmes en cours et les décisions en attente', 'Les principaux risques du projet', AB],
    2,
    'Avec la charte, la méthode de gestion et le personnel clé.'
  ),
  q(
    'Le ______ du projet est proche des décideurs et s’assure que le projet dispose des ressources nécessaires.',
    ['promoteur', 'auditeur', 'propriétaire du risque'],
    'Le chef de projet conduit le projet au quotidien.'
  ),
  q(
    'Lequel ne fait PAS partie de l’équipe de projet SMSI telle que présentée en formation ?',
    ['L’organisme de certification', 'Le chef de projet', 'Le promoteur du projet'],
    'L’organisme de certification intervient plus tard et doit rester indépendant.'
  )
]);
PQ2(8, [
  qf(
    'Quels inconvénients présente le rattachement de la sécurité au service informatique ?',
    ['Un manque d’indépendance', 'Des conflits d’intérêts', AB],
    2,
    'Et une vision trop centrée sur la technique et l’opérationnel.'
  ),
  q(
    'Le comité ______ est généralement présidé par le RSSI et veille au bon fonctionnement du SMSI.',
    ['de sécurité de l’information', 'exécutif', 'des rémunérations'],
    'Le comité exécutif oriente, décide et arbitre.'
  ),
  qf(
    'Quels comités sont considérés comme opérationnels ?',
    ['Le comité de continuité d’activité', 'Le comité de protection des données', AB],
    2,
    'Avec les comités des risques, de conformité et d’audit.'
  )
]);
PQ2(9, [
  qf(
    'Quelles méthodes permettent de recueillir des informations sur le système existant ?',
    ['L’observation sur place', 'Les questionnaires aux parties intéressées', AB],
    2,
    'Aussi : entretiens, revue documentaire, outils techniques et revue de code.'
  ),
  q(
    'Au niveau de maturité ______, les procédures sont standardisées, documentées et transmises en formation.',
    ['défini', 'géré', 'initial'],
    'Au niveau géré, les procédures existent mais sans formation ni communication.'
  ),
  q(
    'Lequel n’est PAS un avantage d’un entretien individuel ?',
    [
      'Il prend moins de temps qu’un entretien de groupe',
      'Il donne des informations plus détaillées',
      'Il permet de lire le langage corporel'
    ],
    'L’entretien individuel est au contraire plus long.'
  )
]);
PQ2(10, [
  qf(
    'Que doit faire la direction concernant la politique de sécurité de l’information ?',
    ['L’établir et l’approuver', 'Veiller à ce qu’elle soit communiquée', AB],
    2,
    'Elle l’établit, l’approuve et s’assure de sa communication et de sa compréhension.'
  ),
  q(
    'Une politique ______ précise les règles pour un domaine et un public donnés, comme le contrôle d’accès.',
    ['spécifique à une thématique', 'générale de haut niveau', 'spécifique de haut niveau'],
    'Elle soutient la politique de sécurité de l’information.'
  ),
  q(
    'Que ne doit PAS contenir une politique de sécurité ?',
    ['Des références à des produits précis', 'Des objectifs', 'Des responsabilités'],
    'Les détails techniques vont dans les procédures.'
  )
]);
PQ2(11, [
  qf(
    'Que doit permettre le processus d’appréciation des risques selon 6.1.2 ?',
    ['Des résultats cohérents, valides et comparables', 'L’identification des propriétaires des risques', AB],
    2,
    '6.1.2 b) et c) 2).'
  ),
  q(
    'L’______ du risque consiste à comprendre sa nature et à déterminer son niveau.',
    ['analyse', 'identification', 'acceptation'],
    'L’identification recense ; l’évaluation compare aux critères.'
  ),
  q(
    'Laquelle n’est PAS une source d’incertitude citée par ISO/IEC 27005 ?',
    ['L’incertitude contractuelle', 'L’incertitude personnelle', 'L’incertitude méthodologique'],
    'Les trois sources : personnelle, méthodologique et systémique.'
  )
]);
PQ2(12, [
  qf(
    'Quels facteurs une organisation doit-elle surveiller en continu ?',
    ['Les nouvelles sources de risque', 'Les changements de lois et de règlements', AB],
    2,
    'Et les nouveaux biens, les vulnérabilités, les usages technologiques, les incidents…'
  ),
  q(
    'Le ______ du risque consiste à partager une partie du risque avec un tiers, par exemple un assureur.',
    ['partage', 'refus', 'maintien'],
    'Assurance et externalisation sont les deux exemples classiques.'
  ),
  q(
    'Laquelle n’est PAS une option de traitement d’un risque négatif selon ISO/IEC 27003 ?',
    ['Ignorer le risque sans décision', 'Éviter le risque', 'Partager le risque'],
    'Ne rien décider, c’est du déni de risque.'
  )
]);
PQ2(13, [
  qf(
    'Que doit contenir la déclaration d’applicabilité ?',
    [
      'Les mesures nécessaires et la justification de leur inclusion',
      'La justification des exclusions de l’Annexe A',
      AB
    ],
    2,
    'Ainsi que l’état de mise en œuvre de chaque mesure nécessaire.'
  ),
  q(
    'La ______ est propre à ISO/IEC 27001 : on ne la retrouve pas dans ISO 9001 ou ISO 14001.',
    ['déclaration d’applicabilité', 'revue de direction', 'politique'],
    'En anglais : Statement of Applicability (SoA).'
  )
]);
PQ2(14, [
  qf(
    'Que doit faire l’organisation pour préparer la mise en œuvre des mesures ?',
    ['Préparer les informations documentées requises', 'Réaliser une analyse des coûts', AB],
    2,
    'Ainsi que prévoir ressources, compétences, calendrier et résultats attendus.'
  ),
  q(
    'Le cadre ______ organise l’architecture d’entreprise dans une grille de 36 cellules.',
    ['Zachman', 'TOGAF', 'OSA'],
    'Six lignes et six colonnes.'
  )
]);
PQ2(15, [
  qf(
    'Que demande la mesure 8.13 Sauvegarde des informations ?',
    ['Tenir à jour des copies de sauvegarde', 'Les tester régulièrement', AB],
    2,
    'Selon une politique thématique de sauvegarde convenue.'
  ),
  q(
    'Lequel n’est PAS un thème de l’Annexe A ?',
    ['Mesures financières', 'Mesures organisationnelles', 'Mesures technologiques'],
    'Les quatre thèmes : organisationnelles, personnes, physiques, technologiques.'
  )
]);
PQ2(16, [
  qf(
    'Quels sont les avantages d’un système de gestion des informations documentées ?',
    ['Faciliter l’accès, la diffusion et l’archivage', 'Assurer la traçabilité', AB],
    2,
    'Il gère tout le cycle de vie avec des droits d’accès adaptés.'
  ),
  q(
    'Un ______ fournit des instructions détaillées pour installer, utiliser ou maintenir un système.',
    ['guide', 'processus narratif', 'politique'],
    'Le processus narratif explique le fonctionnement d’un processus.'
  ),
  q(
    'Laquelle n’est PAS une étape du cycle de vie d’un document ?',
    ['La certification du document', 'L’approbation', 'L’archivage'],
    'Identification, création, classification, revue, approbation, distribution, utilisation, archivage, élimination.'
  )
]);
PQ2(17, [
  qf(
    'Que gère le client dans un modèle IaaS ?',
    ['Le système d’exploitation et le middleware', 'Les applications et les données', AB],
    2,
    'Le fournisseur gère la virtualisation, les serveurs, le stockage et le réseau.'
  ),
  q(
    'L’IA ______ est spécialisée dans une tâche précise et excelle dans son automatisation.',
    ['faible', 'forte', 'générale'],
    'L’IA forte, ou générale, résoudrait des problèmes nouveaux.'
  ),
  q(
    'Laquelle n’est PAS un type d’apprentissage automatique ?',
    ['L’apprentissage par imitation légale', 'L’apprentissage supervisé', 'L’apprentissage par renforcement'],
    'Les trois types : supervisé, non supervisé, par renforcement.'
  )
]);
PQ2(18, [
  qf(
    'Quels sont des objectifs de communication du SMSI ?',
    [
      'Faire connaître la performance du SMSI',
      'Instaurer un dialogue transparent avec les parties intéressées',
      AB
    ],
    2,
    'Et expliquer l’importance du SMSI et des rôles de chacun.'
  ),
  q(
    'Le principe de ______ consiste à répondre aux questions des parties intéressées rapidement et complètement.',
    ['réactivité', 'clarté', 'transparence'],
    'Les cinq principes : transparence, adéquation, crédibilité, réactivité, clarté.'
  )
]);
PQ2(19, [
  qf(
    'Quelles actions permettent d’acquérir les compétences nécessaires selon la note de 7.2 ?',
    ['La formation ou le mentorat', 'La réaffectation ou le recrutement', AB],
    2,
    'Toutes ces actions sont citées par la norme.'
  ),
  q(
    'L’______ de compétences se mesure en comparant le niveau actuel au niveau requis.',
    ['écart', 'objectif', 'indicateur'],
    'Il guide le plan de développement des compétences.'
  ),
  q(
    'Lequel n’est PAS un niveau du modèle de Kirkpatrick ?',
    ['La rémunération', 'L’apprentissage', 'Le comportement'],
    'Réaction, apprentissage, comportement, résultats.'
  )
]);
PQ2(20, [
  qf(
    'Quelles normes ne permettent PAS d’être certifié ?',
    ['ISO/IEC 27032', 'ISO/IEC 27035-1', AB],
    2,
    'Ce sont des lignes directrices.'
  ),
  q(
    'La phase « mesurer les résultats » d’un changement comprend une revue ______.',
    ['après mise en œuvre', 'avant la demande', 'de la politique générale'],
    'Avec un audit, des métriques de changement et des rapports.'
  )
]);
PQ2(21, [
  qf(
    'Que faire une fois un incident de sécurité clos ?',
    [
      'Le mesurer avec des indicateurs',
      'Le réévaluer pour en tirer des actions correctives et préventives',
      AB
    ],
    2,
    'C’est la phase « tirer les leçons ».'
  ),
  q(
    'Un ______ de sécurité indique seulement une violation possible ; il devient incident s’il est qualifié comme tel.',
    ['événement', 'risque', 'constat'],
    'Selon ISO/IEC 27035-1.'
  ),
  q(
    'Laquelle n’est PAS une étape de la criminalistique numérique selon le NIST ?',
    ['La publication', 'L’examen', 'L’analyse'],
    'Collecter, examiner, analyser, rapporter.'
  )
]);
PQ2(22, [
  qf(
    'Que peut-on mesurer pour juger une mesure de sécurité ?',
    [
      'De combien elle réduit la probabilité d’un événement',
      'Le temps qu’elle met à détecter un événement',
      AB
    ],
    2,
    'Ainsi que la réduction des conséquences et la résistance avant défaillance.'
  ),
  q(
    'La ______ consiste à déterminer l’état d’un système, d’un processus ou d’une activité.',
    ['surveillance', 'mesure', 'revue'],
    'La mesure détermine une valeur.'
  )
]);
PQ2(23, [
  qf(
    'Quelles responsabilités relèvent de la personne qui gère le programme d’audit ?',
    ['Définir l’étendue du programme', 'Déterminer ses ressources', AB],
    2,
    'L’auditeur interne, lui, planifie et réalise les activités d’audit.'
  ),
  q(
    'Les ______ d’audit sont les résultats de l’évaluation des preuves par rapport aux critères.',
    ['constatations', 'conclusions', 'preuves'],
    'Les conclusions viennent ensuite, après prise en compte des objectifs.'
  ),
  qf(
    'Quels audits sont des audits externes ?',
    ['Les audits de seconde partie', 'Les audits de tierce partie', AB],
    2,
    'L’audit interne est un audit de première partie.'
  )
]);
PQ2(24, [
  qf(
    'Que faut-il conserver comme informations documentées de la revue de direction ?',
    ['Les décisions et les actions décidées', 'Les responsables et les échéances', AB],
    2,
    'Ainsi que la date, les participants et les éléments examinés.'
  ),
  qf(
    'Quels éléments de sortie la revue de direction doit-elle inclure selon 9.3.3 ?',
    ['Les décisions sur les opportunités d’amélioration', 'Une évaluation de chaque salarié', AB],
    0,
    'Et les besoins de modification du SMSI ; la performance individuelle n’en fait pas partie.'
  )
]);
PQ2(25, [
  qf(
    'Quelles qualités doit avoir un plan d’action après une non-conformité ?',
    ['Un calendrier de mise en œuvre', 'Des résultats vérifiables', AB],
    2,
    'Un plan par non-conformité, réaliste et vérifiable.'
  ),
  q(
    'Une ______ élimine une non-conformité constatée, sans traiter forcément sa cause.',
    ['correction', 'action corrective', 'action préventive'],
    'L’action corrective, elle, supprime la cause.'
  ),
  q(
    'Laquelle n’est PAS une étape de la méthode 8D ?',
    ['Publier la non-conformité sur le site web', 'Décrire le problème', 'Identifier les causes profondes'],
    'Équipe, description, confinement, causes, actions, mise en œuvre, prévention, félicitations.'
  )
]);
PQ2(26, [
  qf(
    'Quels sont des facteurs de changement du SMSI à surveiller ?',
    ['Les changements technologiques', 'Les changements organisationnels', AB],
    2,
    'Et les changements externes et internes au SMSI.'
  ),
  q(
    'La ______ du SMSI vérifie si les enjeux, les exigences et les risques sont bien traités par le SMSI.',
    ['pertinence', 'adéquation', 'efficience'],
    'L’adéquation vérifie la compatibilité avec les activités de l’organisation.'
  )
]);
PQ2(27, [
  qf(
    'Quelles raisons sont valables pour demander le remplacement d’un auditeur ?',
    [
      'Il a travaillé pour l’entreprise auditée',
      'Il a eu un comportement non professionnel lors d’un audit précédent',
      AB
    ],
    2,
    'Il faut un motif réel ou perçu de conflit d’intérêts ou de comportement.'
  ),
  q(
    'L’audit ______ comprend la préparation, l’étape 1 et l’étape 2.',
    ['initial', 'de surveillance', 'de renouvellement'],
    'Viennent ensuite le suivi éventuel, la décision, la surveillance et le renouvellement.'
  ),
  q(
    'Lequel n’est PAS examiné lors d’un audit de surveillance ?',
    [
      'Le business plan à cinq ans',
      'Le traitement des plaintes',
      'L’utilisation de la marque de certification'
    ],
    'On regarde aussi les audits internes, la revue de direction et les non-conformités précédentes.'
  )
]);
PQ2(28, [
  qf(
    'Que faut-il fournir pour demander la certification Lead Implementer ?',
    ['Un CV décrivant son expérience', 'Au moins deux références', AB],
    2,
    'L’expérience de projet se déclare en heures.'
  )
]);

// ---------- Matrices des risques ----------
PQ2(3, [
  mat(
    'Un audit interne révèle que l’identifiant d’un salarié parti il y a deux mois sert encore à se connecter.',
    ['Accès non autorisé', 'Panne matérielle', 'Erreur de saisie'],
    ['Droits non retirés au départ', 'Absence de climatisation', 'Logiciel non mis à jour'],
    'CI',
    'Quelqu’un peut lire (C) ou modifier (I) des informations avec un compte qui aurait dû être supprimé (5.18, 6.5).'
  ),
  mat(
    'Une commande mal saisie dans la console du serveur de développement arrête complètement le serveur.',
    ['Erreur de manipulation', 'Vol de matériel', 'Espionnage industriel'],
    [
      'Absence de procédure et de contrôle des commandes sensibles',
      'Locaux non surveillés',
      'Absence de chiffrement'
    ],
    'D',
    'Le service n’est plus disponible ; procédures documentées (5.37) et droits limités réduisent ce risque.'
  ),
  mat(
    'La version bêta d’une application est perdue quand plusieurs disques des postes des développeurs tombent en panne.',
    ['Défaillance matérielle', 'Hameçonnage', 'Fraude interne'],
    [
      'Absence de sauvegarde et de redondance',
      'Mots de passe faibles',
      'Absence de clause de confidentialité'
    ],
    'DI',
    'Les données ne sont plus disponibles et le travail est perdu ; 8.13 et 8.14 auraient limité l’impact.'
  ),
  mat(
    'Un ordinateur portable non chiffré contenant des dossiers clients est volé dans un train.',
    ['Vol', 'Inondation', 'Erreur de configuration'],
    ['Disque non chiffré', 'Absence de redondance électrique', 'Absence de revue de direction'],
    'CD',
    'Les données peuvent être lues par le voleur (C) et ne sont plus disponibles pour l’utilisateur (D).'
  ),
  mat(
    'Un salarié reçoit un faux e-mail de la banque et saisit ses identifiants sur un site imitant le portail interne.',
    ['Hameçonnage', 'Panne réseau', 'Incendie'],
    [
      'Absence de sensibilisation et d’authentification forte',
      'Câblage non protégé',
      'Serveurs sous-dimensionnés'
    ],
    'CI',
    'Avec les identifiants, l’attaquant peut consulter et modifier des données.'
  ),
  mat(
    'Un stagiaire modifie par erreur les tarifs dans la base de production, faute d’environnement de test séparé.',
    ['Erreur humaine', 'Attaque par déni de service', 'Catastrophe naturelle'],
    ['Pas de séparation entre test et production', 'Absence d’antivirus', 'Absence de badge d’accès'],
    'I',
    'Les données deviennent inexactes ; la séparation des environnements (8.31) est préventive.'
  )
]);
PQ2(11, [
  mat(
    'La salle serveur, installée au sous-sol en zone inondable, est noyée après un orage violent.',
    ['Inondation', 'Vol de données', 'Erreur de saisie'],
    [
      'Emplacement exposé et sans protection contre l’eau',
      'Mots de passe partagés',
      'Absence de politique de bureau propre'
    ],
    'D',
    'Vulnérabilité extrinsèque : elle tient à l’environnement de l’actif.'
  ),
  mat(
    'Un prestataire de maintenance, qui dispose d’un accès permanent au réseau, copie une base clients.',
    ['Accès abusif par un tiers', 'Coupure électrique', 'Défaillance de disque'],
    [
      'Accès fournisseur non limité ni surveillé',
      'Climatisation insuffisante',
      'Absence de redondance réseau'
    ],
    'C',
    'Les mesures fournisseurs (5.19 à 5.22) et la journalisation limitent ce risque.'
  ),
  mat(
    'Un rançongiciel chiffre les serveurs de fichiers : l’activité est bloquée et des fichiers sont altérés.',
    ['Logiciel malveillant', 'Erreur de classement', 'Départ d’un salarié clé'],
    [
      'Correctifs non appliqués et sauvegardes non isolées',
      'Absence de registre des visiteurs',
      'Absence de charte graphique'
    ],
    'DI',
    'Disponibilité et intégrité sont touchées ; souvent aussi la confidentialité en cas d’exfiltration.'
  )
]);
PQ2(15, [
  mat(
    'Des documents RH imprimés restent sur l’imprimante d’un couloir ouvert aux visiteurs.',
    ['Divulgation à des personnes non autorisées', 'Panne d’imprimante', 'Inondation'],
    ['Absence d’impression sécurisée et de bureau propre', 'Absence de sauvegarde', 'Câblage non protégé'],
    'C',
    'Mesures 7.7 (bureau propre) et impression avec badge.'
  ),
  mat(
    'Une mise à jour déployée sans test un vendredi soir rend le site de commande inutilisable tout le week-end.',
    ['Changement non maîtrisé', 'Vol de matériel', 'Usurpation d’identité'],
    [
      'Absence de procédure de gestion des changements',
      'Absence de chiffrement',
      'Absence de contrat fournisseur'
    ],
    'D',
    'Mesure 8.32 : demande, tests, approbation et retour arrière prévu.'
  ),
  mat(
    'Un développeur publie par erreur une clé d’accès au cloud dans un dépôt de code public.',
    ['Exposition d’un secret', 'Défaillance électrique', 'Grève du personnel'],
    [
      'Absence de gestion des secrets et de revue du code',
      'Climatisation insuffisante',
      'Absence de registre des visiteurs'
    ],
    'CI',
    'La clé permet de lire et de modifier les ressources ; on la révoque et on gère les secrets (5.17, 8.24, 8.28).'
  )
]);
