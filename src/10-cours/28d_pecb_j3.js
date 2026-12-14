/**
 * Repères de la formation PECB Lead Implementer : jour 3 (sections 14 à 21)
 */

// ---------- Section 14 : sélection et conception des mesures ----------
PC(
  'fonction',
  `
# Repères de la formation : concevoir les mesures
- Article 8.1 : planifier, mettre en œuvre et maîtriser les processus, maîtriser les changements prévus ou non, et contrôler les **processus externalisés** (planifiés, surveillés, revus).
- Trois activités : **analyser l'architecture de sécurité**, **préparer la mise en œuvre**, **concevoir et décrire** les mesures.
- **Architecture de sécurité** : ensemble de pratiques qui répondent aux exigences de sécurité **au niveau du système** ; des services communs réutilisés par plusieurs applications et processus.
|Service commun|Rôle|
|Contrôle d'accès|identification des utilisateurs et authentification partagée|
|Contrôle des limites|transfert d'informations d'un ensemble de systèmes à un autre, zones et points de passage|
|Intégrité|détecter et corriger automatiquement la corruption|
|Cryptographie|hachage et chiffrement réutilisables par tous les systèmes|
|Audit et surveillance|collecte, stockage et analyse sûrs des événements (journaux centralisés, IDS)|
- Cadres d'architecture : **Zachman** (grille 6 × 6, 36 cellules), **SABSA** (six questions : actifs/quoi, motivation/pourquoi, processus/comment, personnes/qui, lieu/où, temps/quand, sur six couches), **TOGAF** (objectifs et feuille de route), **OSA** (fonctions et mesures techniques).
- Cycle de vie d'un système (NIST SP 800-27) : initiation, développement ou acquisition, mise en œuvre, exploitation et maintenance, élimination.
- **Préparer** : ressources, **analyse des coûts**, compétences, calendrier par mesure, informations documentées, liste des tâches, résultats attendus. Écrire politiques et procédures avant de déployer, en **impliquant les salariés** concernés (cela les motive), sans perturber l'activité.
- 27001 n'impose **aucune méthode** pour documenter la conception des mesures.
`
);
PQ(14, 'Sélection et conception des mesures', 'fonction', [
  q(
    'À quel niveau une architecture de sécurité répond-elle aux exigences de sécurité ?',
    ['Au niveau du système', 'Au niveau d’un poste de travail isolé', 'Au niveau d’un seul utilisateur'],
    'Elle conçoit des services de sécurité partagés par plusieurs applications, systèmes et processus.'
  ),
  q(
    'Quel service commun facilite l’identification des utilisateurs et l’authentification partagée dans toute l’organisation ?',
    ['Le contrôle d’accès', 'Le contrôle des limites', 'La cryptographie'],
    'Le contrôle des limites gère les transferts entre systèmes ; la cryptographie fournit hachage et chiffrement.'
  ),
  q(
    'Quelles sont les six dimensions de la matrice SABSA ?',
    [
      'Actifs, motivation, processus, personnes, lieu, temps',
      'Budget, planning, outils, équipe, audit, risques',
      'Confidentialité, intégrité, disponibilité, traçabilité, preuve, authenticité'
    ],
    'Ce sont les six questions quoi, pourquoi, comment, qui, où, quand.'
  ),
  q(
    'Que faut-il faire, entre autres, pour préparer la mise en œuvre des mesures ?',
    [
      'Réaliser une analyse des coûts et préparer les informations documentées',
      'Lancer l’audit de certification',
      'Supprimer les mesures existantes'
    ],
    'Aussi : ressources, compétences, calendrier, liste des tâches et résultats attendus.'
  ),
  q(
    'Pourquoi associer les salariés à la rédaction des procédures de sécurité ?',
    [
      'Cela les motive à contribuer à la mise en œuvre',
      'La norme l’impose pour chaque procédure',
      'Cela dispense de les former'
    ],
    'Les personnes qui ont des responsabilités de sécurité participent à la rédaction, la revue et la validation.'
  ),
  vf(
    'ISO/IEC 27001 impose une méthode de documentation précise pour décrire la conception des mesures.',
    false,
    'L’organisation choisit la forme qui lui convient : texte, schémas, tableaux…'
  ),
  ord(
    'Remets dans l’ordre le cycle de vie d’un système d’information',
    [
      'Initiation',
      'Développement ou acquisition',
      'Mise en œuvre',
      'Exploitation et maintenance',
      'Élimination'
    ],
    'Les cinq étapes du NIST SP 800-27.'
  ),
  q(
    'Quel service commun collecte et analyse les événements de sécurité, par exemple avec un IDS ?',
    ['Audit et surveillance', 'Intégrité', 'Contrôle des limites'],
    'Il assure la collecte, le stockage et l’analyse sûrs des événements.'
  )
]);

// ---------- Section 15 : mise en œuvre des mesures de l'Annexe A ----------
PC(
  'aorg',
  `
# Repères de la formation : quelques mesures souvent interrogées
- 93 mesures, **4 thèmes** : organisationnelles (5.1 à 5.37), personnes (6.1 à 6.8), physiques (7.1 à 7.14), technologiques (8.1 à 8.34).
- **5.3 Séparation des tâches** : réduire fraude, erreur et contournement en séparant les tâches incompatibles.
- **5.7 Renseignement sur les menaces** : connaître les menaces pour prendre les bonnes mesures d'atténuation.
- **5.29 Sécurité pendant une perturbation** (mesure organisationnelle) : prévoir comment garder le bon niveau de sécurité pendant une crise.
- **5.37 Procédures d'exploitation documentées** : disponibles pour **toutes les personnes qui en ont besoin**.
- **6.1 Sélection des candidats** : s'assurer que chacun est éligible et apte au poste visé.
- **8.13 Sauvegarde** : copies **tenues à jour et testées** selon une politique thématique ; une sauvegarde jamais restaurée ne prouve rien.
- **8.34 Tests d'audit** : planifier et convenir des tests sur les systèmes en production entre le testeur et la direction concernée.
- Cryptographie (8.24) : règles d'usage du chiffrement, y compris la **gestion des clés**.
`
);
PQ(15, 'Mise en œuvre des mesures de l’Annexe A', 'aorg', [
  q(
    'En combien de thèmes sont réparties les 93 mesures de l’Annexe A ?',
    ['Quatre', 'Trois', 'Cinq'],
    'Organisationnelles, personnes, physiques, technologiques.'
  ),
  q(
    'Quel est le but de la mesure 6.1 sur la sélection des candidats ?',
    [
      'S’assurer que les personnes sont éligibles et aptes au poste visé',
      'Faire connaître à chacun ses responsabilités de sécurité',
      'Protéger l’organisation lors d’un changement de poste'
    ],
    'Les deux autres réponses relèvent des mesures 6.2 et 6.5.'
  ),
  q(
    'Qui doit pouvoir consulter les procédures d’exploitation des moyens de traitement de l’information ?',
    ['Toutes les personnes qui en ont besoin', 'Uniquement la direction', 'Uniquement leur rédacteur'],
    'Mesure 5.37 : documentées et mises à disposition du personnel concerné.'
  ),
  q(
    'Que demande la mesure 8.34 avant un test d’audit sur un système en production ?',
    [
      'Que le testeur et la direction concernée planifient et conviennent des tests',
      'Que le testeur copie toute la base de production',
      'Que les tests aient lieu sans prévenir personne'
    ],
    'On évite ainsi de perturber l’exploitation.'
  ),
  q(
    'Quel est l’objectif de la mesure 5.7 Renseignement sur les menaces ?',
    [
      'Connaître l’environnement des menaces pour prendre les mesures adaptées',
      'Garantir la circulation des informations entre services',
      'Traiter la sécurité dans la gestion de projet'
    ],
    'Les deux autres correspondent aux mesures 5.14 et 5.8.'
  ),
  q(
    'Pour limiter fraude et erreurs, une société sépare la saisie, la validation et le paiement des factures. Quelle mesure ?',
    ['5.3 Séparation des tâches', '5.2 Rôles et responsabilités', '5.4 Responsabilités de la direction'],
    'Des tâches incompatibles ne doivent pas être confiées à la même personne.'
  ),
  q(
    'Une entreprise fait des sauvegardes chaque nuit mais n’a jamais testé de restauration. Quelle mesure est mal appliquée ?',
    ['8.13 Sauvegarde des informations', '5.29 Sécurité pendant une perturbation', '8.14 Redondance'],
    'La mesure demande des copies tenues à jour et testées régulièrement.'
  ),
  q(
    'Planifier comment maintenir la sécurité pendant une catastrophe ou une cyberattaque : de quel type de mesure s’agit-il ?',
    ['Organisationnelle', 'Physique', 'Technologique'],
    'C’est la mesure 5.29, dans le thème organisationnel.'
  ),
  tri(
    'Dans quel thème de l’Annexe A ?',
    {
      Organisationnelles: ['Séparation des tâches', 'Renseignement sur les menaces'],
      Personnes: ['Sélection des candidats', 'Travail à distance'],
      Physiques: ['Bureau propre et écran vide', 'Sécurité du câblage'],
      Technologiques: ['Sauvegarde des informations', 'Gestion des changements']
    },
    '5 = organisationnelles, 6 = personnes, 7 = physiques, 8 = technologiques.'
  )
]);

// ---------- Section 16 : gestion des informations documentées ----------
PC(
  'objdoc',
  `
# Repères de la formation : gérer les informations documentées
- 7.5.1 : celles qu'exige la norme **et** celles que l'organisation juge nécessaires (l'étendue dépend de la taille, de la complexité et des compétences). 7.5.2 : identification, format et support, revue et approbation. 7.5.3 : disponibles, protégées, distribuées, stockées, versionnées, conservées puis supprimées ; celles d'origine externe sont aussi maîtrisées. Il faut une **procédure** de maîtrise des informations documentées.
- Trois critères d'approbation : **contenu** (le minimum utile), **format** (cohérent), **cycle de vie** (maîtrisé).
|Niveau|Contenu|
|1|politiques, DdA, domaine d'application : le cadre de gouvernance|
|2|description des processus et des mesures|
|3|procédures : le détail des tâches|
|4|enregistrements : les preuves|
- Vocabulaire : « **doit** » = exigence ; « **il convient** » = recommandation ; « **peut** » = autorisation ou possibilité. Écrire « doit » dans sa propre procédure crée une exigence du SMSI : ne pas l'appliquer devient une non-conformité.
- Liste maîtresse : identifiant unique, titre, type, auteur et approbateur désignés par leur **rôle**, dates (format AAAA-MM-JJ), version, classification.
- Types : **politique** (intentions), **procédure** (instructions précises sur les actions à mener), **ligne directrice** (conseils), **guide** (instructions détaillées d'installation, d'utilisation ou de maintenance d'un système), **processus narratif** (explique le fonctionnement d'un processus), formulaire, fiche technique, charte, manuel.
- Cycle de vie : identification, création, classification, revue et modification, **approbation (finaliser et signer)**, distribution, utilisation, archivage, élimination.
- Un système de gestion documentaire (GED, wiki) apporte accès, diffusion, archivage, **traçabilité** et accès sécurisé. Inutile de bâtir un système complexe : la documentation doit servir le SMSI.
- Registre des enregistrements : stockage, responsable, durée de conservation, classification (ex. registre des visiteurs, fiches d'incident, comptes rendus de revue).
`
);
PQ(16, 'Gestion des informations documentées', 'objdoc', [
  q(
    'Pour respecter l’article 7.5.3, que doit faire l’organisation, entre autres ?',
    [
      'Établir une procédure de maîtrise des informations documentées',
      'Réserver toute la documentation à la direction',
      'Chiffrer chaque enregistrement dans une base unique'
    ],
    'La maîtrise couvre la distribution, l’accès, le stockage, les versions, la conservation et la suppression.'
  ),
  vf(
    'Pour être conforme, il faut un système de gestion documentaire complexe.',
    false,
    'Les informations sont créées, tenues à jour et protégées pour faire fonctionner le SMSI ; la complexité n’est pas un objectif.'
  ),
  q(
    'Quel type de document décrit précisément les actions à réaliser ?',
    ['Une procédure', 'Un guide', 'Un processus narratif'],
    'Le guide explique l’installation, l’utilisation ou la maintenance d’un système ; le processus narratif explique comment fonctionne un processus.'
  ),
  q(
    'Quel est le rôle de l’étape d’approbation dans le cycle de vie d’un document ?',
    [
      'Finaliser et signer le document avant sa diffusion',
      'Le distribuer à toutes les parties intéressées',
      'Rechercher des pistes d’amélioration'
    ],
    'Une fois approuvé, le document est prêt à être distribué et utilisé.'
  ),
  q(
    'Qu’apporte un système de gestion des informations documentées ?',
    [
      'Un accès, une diffusion et un archivage faciles, ainsi que la traçabilité',
      'La suppression de toute procédure papier',
      'La certification automatique des documents'
    ],
    'Il gère tout le cycle de vie avec des droits d’accès adaptés.'
  ),
  q(
    'Une procédure interne dit que les sauvegardes « doivent » être vérifiées chaque matin. L’auditeur constate qu’elles ne le sont pas. Que se passe-t-il ?',
    [
      'C’est une non-conformité : l’organisation s’est fixé une exigence',
      'Rien, car la norme n’exige pas une vérification quotidienne',
      'C’est une simple opportunité d’amélioration'
    ],
    'Avec « il convient », ce serait une recommandation ; avec « doit », c’est une exigence du SMSI.'
  ),
  ord(
    'Remets dans l’ordre le cycle de vie d’un document',
    [
      'Identification',
      'Création',
      'Classification',
      'Revue et modification',
      'Approbation',
      'Distribution',
      'Utilisation',
      'Archivage',
      'Élimination'
    ],
    'Neuf étapes, de l’identification du besoin à la suppression.'
  ),
  tri(
    'À quel niveau de la pyramide documentaire ?',
    {
      'Niveau 1 : gouvernance': ['Politique de sécurité', 'Déclaration d’applicabilité'],
      'Niveau 3 : procédures': ['Procédure de création de compte', 'Mode opératoire de restauration'],
      'Niveau 4 : enregistrements': ['Registre des visiteurs', 'Rapport d’audit interne']
    },
    'Le niveau 2 décrit les processus et les mesures.'
  ),
  q(
    'Comment désigner l’auteur et l’approbateur dans la liste maîtresse des documents ?',
    ['Par leur rôle', 'Uniquement par leurs initiales', 'Par leur numéro de badge'],
    'Le rôle reste valable même quand les personnes changent ; on note nom et date à chaque version.'
  )
]);

// ---------- Section 17 : tendances et technologies ----------
PC(
  'atech',
  `
# Repères de la formation : tendances et technologies
- **Big data** : trois V = **volume**, **variété**, **vélocité**. Données **structurées** (modèle défini : bases SQL, fichiers Excel) ou **non structurées** (pas de modèle prédéfini : MongoDB, Apache Giraph).
- **IA faible** : une tâche précise, son atout est l'**automatisation** (assistants vocaux, recommandations). **IA forte** (générale) : résoudre de nouveaux problèmes, pensée critique ; pas encore d'exemple pratique.
- Risques de l'IA : gestion des données, problèmes technologiques, failles de sécurité, modèles défaillants ou biaisés, interaction homme-machine.
- **Apprentissage automatique** : supervisé (classification, régression), non supervisé (clustering), par renforcement (récompense). Algorithmes : régression linéaire et logistique, arbres de décision. IA et apprentissage automatique ne sont **pas** synonymes.
- Menaces sur l'apprentissage automatique : porte dérobée et empoisonnement des données **pendant** l'entraînement ; exemples adverses, vol de modèle, récupération des données d'entraînement **après**.
- **Cloud** : public (ressources partagées entre clients), privé (dédié à un client), hybride. **IaaS** : le fournisseur gère virtualisation, serveurs, stockage et réseau ; le client gère système, middleware, applications et données. **PaaS** : le client garde ses applications et données. **SaaS** : tout est fourni, mais les données restent celles du client.
- **Responsabilité partagée** : sécurité **du** cloud = fournisseur ; sécurité **dans** le cloud = client.
- Mots de passe jugés insuffisants : biométrie, IDaaS, FIDO.
`
);
PQ(17, 'Tendances et technologies', 'atech', [
  q(
    'Lequel ne fait PAS partie des trois V du big data ?',
    ['Variance', 'Vélocité', 'Volume'],
    'Les trois V : volume, variété, vélocité.'
  ),
  vf(
    'Les données structurées n’ont pas de modèle prédéfini et reposent sur des données binaires.',
    false,
    'C’est l’inverse : cela décrit les données non structurées. Les structurées suivent un modèle (tables SQL, Excel).'
  ),
  q(
    'Lequel de ces exemples correspond à des données non structurées ?',
    ['Une base MongoDB', 'Une base SQL relationnelle', 'Un classeur Excel en tableaux'],
    'SQL et Excel organisent les données en lignes et colonnes.'
  ),
  q(
    'Quel est l’atout principal d’une IA faible ?',
    ['L’automatisation de tâches précises', 'La pensée critique', 'La résolution de problèmes inédits'],
    'Les deux autres sont les promesses de l’IA forte.'
  ),
  q(
    'Régression logistique et arbres de décision sont des algorithmes typiques…',
    ['de l’apprentissage automatique', 'du cloud computing', 'de la cryptographie'],
    'Ce sont des algorithmes d’apprentissage supervisé.'
  ),
  q(
    'Dans quel modèle de déploiement les mêmes ressources sont-elles partagées entre plusieurs clients ?',
    ['Le cloud public', 'Le cloud privé', 'Le cloud hybride'],
    'Le cloud public est multi-locataires.'
  ),
  q(
    'En IaaS, que fournit le prestataire cloud ?',
    [
      'La virtualisation, les serveurs, le stockage et le réseau',
      'Les applications et les données',
      'Le middleware et le runtime'
    ],
    'Le client gère système d’exploitation, middleware, runtime, applications et données.'
  ),
  q(
    'Quelle affirmation sur l’apprentissage automatique est juste ?',
    [
      'Il existe un apprentissage supervisé, non supervisé et par renforcement',
      'C’est un autre nom de l’intelligence artificielle',
      'C’est un service hébergé sur Internet'
    ],
    'L’apprentissage automatique est une branche de l’IA, pas un synonyme.'
  ),
  q(
    'Dans le modèle de responsabilité partagée, qui sécurise la configuration des systèmes invités en IaaS ?',
    ['Le client', 'Le fournisseur', 'L’organisme de certification'],
    'Le fournisseur sécurise le cloud lui-même ; le client sécurise ce qu’il y déploie.'
  ),
  q(
    'Un attaquant glisse de fausses données dans le jeu d’entraînement d’un modèle de détection de fraude. Quelle menace ?',
    ['L’empoisonnement des données d’entraînement', 'Le vol de modèle', 'L’attaque par inversion de modèle'],
    'Elle agit pendant l’entraînement ; vol et inversion visent le modèle déjà entraîné.'
  )
]);

// ---------- Section 18 : communication ----------
PC(
  'support',
  `
# Repères de la formation : la communication
- 7.4 : décider **sur quoi**, **quand**, **avec qui** et **comment** communiquer. 27003 ajoute : qui est **autorisé** à communiquer (en interne et en externe), les déclencheurs, des messages préparés à l'avance (incident, crise), les listes de destinataires, des canaux dédiés et protégés, la vérification que le message est reçu et compris.
- Principes : **transparence** (processus, méthodes, hypothèses expliqués, en respectant la **confidentialité**), **adéquation** (format, langue et médias adaptés à chaque public), **crédibilité** (informations vraies et exactes), **réactivité** (réponses complètes et rapides), **clarté** (sans ambiguïté).
- Démarche : définir des objectifs (précis, mesurables, réalistes, datés), choisir les publics, bâtir la stratégie (la direction s'engage sur les ressources), mener les actions, évaluer leur efficacité.
- Le moyen dépend du but : consulter, comprendre, informer, persuader ou impliquer (site web, réunions, affiches, ateliers, e-mails, communiqués…). On teste les supports avant de les déployer.
- Exemples d'objectifs : faire connaître la performance du SMSI, expliquer son importance, rappeler les rôles, établir un dialogue transparent avec clients et parties prenantes.
`
);
PQ(18, 'Communication', 'support', [
  q(
    'Quel critère de sécurité peut limiter la transparence d’une communication s’il est mal pris en compte ?',
    ['La confidentialité', 'L’intégrité', 'La disponibilité'],
    'On explique processus et méthodes sans divulguer ce qui est sensible.'
  ),
  q(
    'Lequel de ces énoncés est un objectif de communication du SMSI ?',
    [
      'Faire connaître la performance du SMSI et dialoguer de façon transparente avec les clients',
      'Réduire le nombre de serveurs de messagerie',
      'Diminuer la bande passante utilisée'
    ],
    'Les objectifs de communication servent l’adhésion et la confiance.'
  ),
  vf(
    'Le choix des outils de communication dépend surtout du but recherché : consulter, informer, impliquer…',
    true,
    'On adapte aussi la langue, les supports et le ton au public visé.'
  ),
  q(
    'Selon ISO/IEC 27003, que faut-il prévoir pour les communications liées au SMSI ?',
    [
      'Le contenu, le moment, les destinataires, les responsables et le processus utilisé',
      'Le type de chiffrement des e-mails et la bande passante',
      'L’emplacement physique des serveurs de messagerie'
    ],
    'C’est la traduction concrète du quoi, quand, à qui, comment de l’article 7.4.'
  ),
  q(
    'Quel principe consiste à adapter format, langue et médias aux besoins de chaque public ?',
    ['L’adéquation', 'La crédibilité', 'La réactivité'],
    'Il permet à chacun de participer pleinement.'
  ),
  q(
    'Après une fuite de données, qui doit communiquer avec la presse ?',
    [
      'La personne désignée à l’avance pour la communication externe',
      'Le premier salarié qui reçoit un appel de journaliste',
      'Le prestataire informatique'
    ],
    '27003 recommande de définir qui est autorisé à communiquer, avec des messages préparés.'
  ),
  rel(
    'Relie chaque principe à sa définition',
    [
      ['Transparence', 'Expliquer méthodes et hypothèses en respectant la confidentialité'],
      ['Crédibilité', 'Donner des informations vraies et exactes'],
      ['Réactivité', 'Répondre vite et complètement aux questions'],
      ['Clarté', 'Éviter toute ambiguïté']
    ],
    'Avec l’adéquation, ce sont les cinq principes d’une communication efficace.'
  )
]);

// ---------- Section 19 : compétence et sensibilisation ----------
PC(
  'support',
  `
# Repères de la formation : compétence, formation, sensibilisation
- 7.2 : déterminer les compétences nécessaires ; les assurer par la **formation initiale, professionnelle ou l'expérience** ; agir si besoin (formation, mentorat, réaffectation, recrutement) et **évaluer l'efficacité** ; garder des preuves.
- 7.3 : chacun connaît la politique, sa contribution à l'efficacité du SMSI et les conséquences d'un manquement.
- **Compétence** : aptitude à mettre en pratique connaissances et savoir-faire pour obtenir un résultat. **Développement du personnel** (ISO 10015) : encourager l'acquisition de compétences nouvelles en créant des occasions d'apprendre et de mettre en pratique.
- **Écart de compétences** = niveau **actuel** comparé au niveau **requis**, à l'échelle de l'organisation, de l'équipe et de l'individu.
- **Formation** : acquérir connaissances, savoir-faire et comportements pour une exigence précise. **Sensibilisation** : informer et impliquer pour faire évoluer les comportements.
- Thèmes de sensibilisation : politique de sécurité, **mots de passe**, logiciels malveillants, usage d'Internet, e-mails (spam, **hameçonnage**), incidents, sauvegarde, chiffrement, portables et smartphones, logiciels personnels, propriété intellectuelle.
- Évaluer une formation avec **Kirkpatrick** : 1. réaction, 2. apprentissage, 3. comportement au travail, 4. résultats pour l'organisation.
- Sensibiliser : messages adaptés à chaque public, rappels réguliers, tests de compréhension, exemples de bons et mauvais comportements.
`
);
PQ(19, 'Compétence et sensibilisation', 'support', [
  q(
    'Sur quelle base l’organisation s’assure-t-elle que les personnes sont compétentes ?',
    [
      'Une formation initiale, une formation professionnelle ou une expérience appropriée',
      'L’ancienneté dans l’entreprise',
      'La simple lecture de la politique de sécurité'
    ],
    'Article 7.2 b), avec des preuves conservées.'
  ),
  q(
    'Comment détermine-t-on un écart de compétences ?',
    [
      'En comparant le niveau actuel au niveau requis',
      'En comparant le niveau actuel à celui de l’an dernier',
      'En lisant les résultats de la dernière sensibilisation'
    ],
    'L’écart guide les actions de développement à prioriser.'
  ),
  q(
    'Un salarié a cliqué sur un lien piégé reçu par e-mail. Quelle action prévient le mieux la récidive ?',
    [
      'Un programme de sensibilisation à l’ingénierie sociale et aux risques des e-mails',
      'Une formation sur le contrôle d’accès physique',
      'La suppression de la messagerie pour tout le personnel'
    ],
    'Hameçonnage et spam font partie des thèmes essentiels de la sensibilisation.'
  ),
  q(
    'Quel thème doit figurer en priorité dans un programme de sensibilisation ?',
    [
      'L’usage des mots de passe',
      'Le paramétrage de l’antivirus sur les serveurs',
      'La liste des documents exigés par la norme'
    ],
    'La sensibilisation vise les comportements de tous, pas les réglages techniques.'
  ),
  q(
    'Le support doit apprendre à vérifier l’identité d’un client au téléphone ; tout le personnel doit connaître la politique. Formation ou sensibilisation ?',
    [
      'Formation pour le support, sensibilisation pour tout le personnel',
      'Sensibilisation pour le support, formation pour tout le personnel',
      'Formation dans les deux cas'
    ],
    'On forme pour un rôle ; on sensibilise tout le monde.'
  ),
  q(
    'Un mois après une formation, le manager vérifie que les équipes verrouillent bien leur poste. Quel niveau de Kirkpatrick ?',
    ['Niveau 3 : comportement', 'Niveau 1 : réaction', 'Niveau 4 : résultats'],
    'On mesure l’application au travail de ce qui a été appris.'
  ),
  tr(
    'Le [développement] du personnel consiste à encourager l’acquisition de [compétences] nouvelles en créant des occasions d’apprendre et de pratiquer.',
    ['recrutement', 'sanctions'],
    'Définition inspirée d’ISO 10015.'
  ),
  ord(
    'Remets dans l’ordre les niveaux d’évaluation de Kirkpatrick',
    ['Réaction', 'Apprentissage', 'Comportement', 'Résultats'],
    'De la satisfaction immédiate à l’effet sur l’organisation.'
  )
]);

// ---------- Section 20 : opérations de sécurité (1) ----------
PC(
  'fonction',
  `
# Repères de la formation : opérations et gestion du changement
- 8.2 : apprécier les risques à intervalles planifiés et lors de changements importants (au moins une fois par an conseillé) ; 8.3 : mettre en œuvre le plan de traitement.
- Gestion du changement : **soumettre** la demande, l'**examiner**, **coordonner**, **mettre en œuvre**, **mesurer les résultats** (revue après mise en œuvre, audit, **métriques de changement**, rapports). Avant de basculer : plan de communication, pas trop de nouveaux processus à la fois, formation si besoin.
- Normes non certifiables : **27032** (sécurité sur Internet, coopération des acteurs du cyberespace), **27035-1** (concepts et phases des incidents), **27035-2** (préparer la réponse et tirer les leçons).
- **NIST CSF** : identifier, protéger, détecter, répondre, rétablir.
- **SOC** : experts, analystes, ingénieurs et responsables qui supervisent les opérations de sécurité pour détecter et traiter les problèmes au plus tôt.
- La direction s'assure que chacun dans le domaine d'application comprend l'importance de la politique de gestion des incidents.
`
);
PQ(20, 'Gestion des opérations de sécurité (1)', 'fonction', [
  q(
    'Que comprend la phase « mesurer les résultats » d’un changement ?',
    [
      'Produire des métriques de changement et faire une revue après mise en œuvre',
      'Vérifier les spécifications avant le dépôt de la demande',
      'Réserver le temps nécessaire au changement'
    ],
    'On mesure aussi par un audit et on diffuse des rapports.'
  ),
  q(
    'Laquelle de ces affirmations est juste ?',
    [
      'On ne peut pas être certifié selon ISO/IEC 27032',
      'On peut être certifié selon ISO/IEC 27035-1',
      'On peut être certifié selon ISO/IEC 27035-2'
    ],
    'Ces trois normes sont des lignes directrices.'
  ),
  q(
    'Quelle norme guide les acteurs du cyberespace sur les pratiques de sécurité sur Internet ?',
    ['ISO/IEC 27032', 'ISO/IEC 27035-2', 'ISO/IEC 27031'],
    '27035 traite des incidents ; 27031 de la préparation des TIC à la continuité.'
  ),
  q(
    'Qu’est-ce que l’équipe d’un centre des opérations de sécurité (SOC) ?',
    [
      'Des experts, analystes, ingénieurs et responsables qui supervisent les opérations de sécurité',
      'Les coordinateurs des programmes de sensibilisation',
      'Les auditeurs internes de l’organisation'
    ],
    'Le SOC détecte, analyse et traite les problèmes de sécurité.'
  ),
  vf(
    'La direction doit faire comprendre à tous les membres du domaine d’application l’importance de la politique de gestion des incidents.',
    true,
    'Lors d’un incident, personne ne doit douter de ce qu’il faut faire.'
  ),
  ord(
    'Remets dans l’ordre le processus de gestion du changement',
    [
      'Soumettre la demande',
      'Examiner la demande',
      'Coordonner le changement',
      'Mettre en œuvre le changement',
      'Mesurer les résultats'
    ],
    'De la demande à la revue après mise en œuvre.'
  ),
  q(
    'Quelles sont les cinq fonctions du cadre de cybersécurité du NIST ?',
    [
      'Identifier, protéger, détecter, répondre, rétablir',
      'Planifier, faire, vérifier, agir, améliorer',
      'Collecter, examiner, analyser, rapporter, archiver'
    ],
    'La deuxième liste rappelle le PDCA ; la troisième, la criminalistique.'
  )
]);

// ---------- Section 21 : opérations de sécurité (2) ----------
PC(
  'incidents',
  `
# Repères de la formation : incidents, criminalistique, continuité
- **Événement** : possible violation de la sécurité ou échec d'une mesure. **Incident** : événement qualifié, qui peut nuire aux actifs ou aux activités (forte probabilité de compromission).
|Phase (27035-1)|Ce qu'on fait|
|1. Planifier et préparer|politique et plan de gestion des incidents, engagement de la direction, équipes|
|2. Détecter et déclarer|surveiller, recueillir et déclarer les événements|
|3. Apprécier et décider|le coordonnateur trie, analyse, priorise : **incident ou fausse alerte** ?|
|4. Répondre|l'équipe de réponse enquête ; si maîtrisé : confinement, éradication, reprise ; sinon : gestion de crise|
|5. Tirer les leçons|documenter, améliorer politiques, risques et plans ; **indicateurs** et actions correctives et préventives|
- Équipe de gestion des incidents : surveillance constante, réponses proactives, gestion des journaux. Services de l'équipe de réponse : réactifs, proactifs, gestion de la qualité.
- **Criminalistique numérique** (NIST SP 800-86) : **collecter, examiner, analyser, rapporter**. Pour la mesure 5.28, compétences internes ou consultants externes.
- **Continuité d'activité** : identifie les dangers, prévoit la réponse, fixe les priorités de reprise, protège les intérêts des parties intéressées. **Reprise après sinistre** : traite l'impact direct (panne, faille, ouragan) et en arrête les effets au plus vite.
`
);
PQ(21, 'Gestion des opérations de sécurité (2) : incidents', 'incidents', [
  q(
    'Le support reçoit un signalement, remplit le ticket, l’analyse et fixe sa priorité. Dans quelle phase est-on ?',
    ['Apprécier et décider', 'Détecter et déclarer', 'Tirer les leçons'],
    'C’est ici qu’on décide s’il s’agit d’un vrai incident ou d’une fausse alerte.'
  ),
  q(
    'Quelle tâche revient à l’équipe de gestion des incidents ?',
    [
      'La surveillance constante, les réponses proactives et la gestion des journaux',
      'L’approbation de la politique de sécurité',
      'L’audit de conformité annuel à ISO/IEC 27001'
    ],
    'Elle surveille et répond ; elle n’approuve pas les politiques et n’audite pas.'
  ),
  q(
    'Quelles sont les quatre étapes de la criminalistique numérique ?',
    [
      'Collecter, examiner, analyser, rapporter',
      'Analyser, préparer, réviser, améliorer',
      'Comprendre, collecter, archiver, publier'
    ],
    'Selon le NIST SP 800-86.'
  ),
  q(
    'Une fois un incident clos, que faut-il faire ?',
    [
      'Le mesurer avec des indicateurs et en tirer des actions correctives et préventives',
      'Supprimer le ticket pour libérer la base',
      'Attendre le prochain audit pour en parler'
    ],
    'La phase « tirer les leçons » nourrit l’amélioration.'
  ),
  q(
    'Quelle affirmation décrit la continuité d’activité, et non la reprise après sinistre ?',
    [
      'Elle identifie les dangers qui menacent l’organisation et prévoit une réponse',
      'Elle traite l’impact direct d’une panne de serveur',
      'Elle arrête au plus vite les effets du sinistre'
    ],
    'La reprise après sinistre traite l’impact immédiat ; la continuité est plus large.'
  ),
  q(
    'Quelle différence entre un événement et un incident de sécurité ?',
    [
      'L’incident est un événement qualifié qui peut nuire aux actifs ou aux activités',
      'L’événement est toujours plus grave que l’incident',
      'Il n’y a aucune différence dans ISO/IEC 27035'
    ],
    'L’événement signale une violation possible ; l’incident, une compromission probable.'
  ),
  q(
    'L’équipe de réponse constate que l’incident n’est pas maîtrisé. Que doit-elle faire ?',
    [
      'Faire remonter l’incident à l’équipe de gestion de crise',
      'Le clore pour éviter la panique',
      'Attendre que l’attaquant arrête de lui-même'
    ],
    'Si l’incident est maîtrisé : confinement, éradication et reprise ; sinon : crise.'
  ),
  ord(
    'Remets dans l’ordre les phases de gestion des incidents',
    ['Planifier et préparer', 'Détecter et déclarer', 'Apprécier et décider', 'Répondre', 'Tirer les leçons'],
    'Les cinq phases d’ISO/IEC 27035-1.'
  )
]);
