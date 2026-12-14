/**
 * Repères de la formation PECB Lead Implementer : jour 2 (sections 7 à 13)
 */

// ---------- Section 7 : leadership et approbation du projet ----------
PC(
  'leader',
  `
# Repères de la formation : engagement de la direction et équipe projet
- La direction : fixe politique et objectifs, les fait connaître, tient compte des parties intéressées, **fournit les ressources**, veille aux audits internes, tient au moins une **revue de direction par an**, décide des améliorations. C'est elle qui **approuve** la mise en œuvre du SMSI.
- **RSSI** et **DSI** ne sont pas interchangeables : le RSSI surveille et analyse les risques et rend souvent compte au PDG ; le DSI répond aux besoins opérationnels en informatique.
- Ressources d'un SMSI : personnes, partenaires et **fournisseurs**, transports, finances, information, installations, systèmes TIC.
- Ce qui influence la planification : l'approche de développement, les impacts sociaux et environnementaux, la nature des livrables, les exigences internes, le marché (un marché très concurrentiel pousse à planifier peu pour limiter le **coût du retard**), les obligations légales.
- Une estimation se juge sur sa **plage**, sa **précision**, son **exactitude** et la **confiance** de l'équipe.
- Plan de projet SMSI : charte du projet, méthode de gestion, personnel clé, principaux risques, **problèmes en cours et décisions en attente**.
|Rôle|Mission|
|Promoteur (sponsor)|proche des décideurs, obtient les ressources, permet d'aboutir|
|Chef de projet|central : planifie, motive, clarifie les objectifs, **détermine les ressources nécessaires**, implique les utilisateurs|
|Équipe de gestion de projet|sous-ensemble de l'équipe projet, participe aux décisions stratégiques|
|Équipe de projet|exécute les tâches ; **pluridisciplinaire**, pas seulement des experts sécurité|
|Parties intéressées|affectées par le projet ou intéressées par son résultat|
`
);
PQ(7, 'Leadership et approbation du projet', 'leader', [
  q(
    'Quelles ressources faut-il typiquement prévoir pour un SMSI ?',
    [
      'Personnes, fournisseurs, finances, information, installations et systèmes TIC',
      'Budget publicitaire et équipe commerciale',
      'Outils de production et stocks de l’entrepôt'
    ],
    'Le chef de projet s’assure que toutes ces ressources sont déterminées et allouées, partenaires et fournisseurs compris.'
  ),
  q(
    'Pourquoi un projet mené sur un marché très concurrentiel se contente-t-il parfois d’une planification minimale au départ ?',
    [
      'Pour limiter le coût du retard et arriver vite sur le marché',
      'Parce que la norme interdit de planifier en détail',
      'Pour mieux mesurer l’impact environnemental'
    ],
    'La rapidité de mise sur le marché passe avant une planification détaillée, au prix d’un risque de reprise.'
  ),
  q(
    'Qu’est-il utile de faire figurer dans un plan de projet SMSI ?',
    [
      'Les problèmes en cours et les décisions en attente',
      'Le détail des salaires de chaque membre de l’équipe',
      'La liste des non-conformités du futur audit'
    ],
    'Avec la charte, la méthode de gestion, le personnel clé et les principaux risques.'
  ),
  q(
    'Qui approuve la mise en œuvre du SMSI ?',
    ['La direction générale', 'Toutes les parties intéressées', 'Le responsable informatique'],
    'C’est une décision stratégique qui engage les ressources de l’organisation.'
  ),
  q(
    'La directrice générale confie l’équipe projet SMSI à des experts sécurité uniquement. Qu’en pensez-vous ?',
    [
      'C’est utile mais insuffisant : l’équipe doit être pluridisciplinaire',
      'C’est la meilleure pratique, les non-experts ralentissent le projet',
      'C’est obligatoire selon ISO/IEC 27001'
    ],
    'Les métiers, les RH, le juridique… apportent une vision indispensable. Tous les membres n’ont pas à être experts.'
  ),
  q(
    'Le chef de projet identifie lui-même les ressources nécessaires au SMSI. Est-ce correct ?',
    [
      'Oui, c’est l’une de ses responsabilités',
      'Non, seules toutes les personnes concernées réunies peuvent le faire',
      'Non, c’est le rôle de l’auditeur interne'
    ],
    'Le chef de projet s’assure que les ressources sont identifiées, puis la direction les alloue.'
  ),
  vf(
    'Le poste de RSSI et celui de DSI peuvent être considérés comme équivalents.',
    false,
    'Le RSSI porte les risques de sécurité ; le DSI les besoins opérationnels informatiques.'
  ),
  rel(
    'Relie chaque rôle du projet à sa mission',
    [
      ['Promoteur', 'Obtient les moyens et soutient le projet'],
      ['Chef de projet', 'Planifie, coordonne et motive l’équipe'],
      ['Équipe de projet', 'Réalise les tâches du projet'],
      ['Équipe de gestion de projet', 'Participe aux décisions stratégiques du projet']
    ],
    'Composition classique d’une équipe projet SMSI.'
  )
]);

// ---------- Section 8 : structure organisationnelle ----------
PC(
  'leader',
  `
# Repères de la formation : gouvernance et comités
- Avant de bâtir la gouvernance, on tient compte de la mission, du domaine, des besoins, de la structure, des clients, du degré de centralisation et de la culture.
- Une bonne structure : peu de **conflits d'intérêts**, une autorité de décision claire, le soutien de la direction, une forte capacité d'influence, toutes les préoccupations de sécurité couvertes, l'information protégée **quel que soit son support**.
- **Modèle traditionnel** : la sécurité rattachée au service informatique. Avantage : expertise techno et sécurité réunies. Inconvénients : pas d'indépendance, conflits d'intérêts, sécurité vue surtout sous l'angle technique et opérationnel.
- La **direction** veille à ce que les responsabilités et autorités des rôles de sécurité soient attribuées et communiquées (5.3).
|Comité|Rôle|
|Comité exécutif|orientation, contrôle, validation, décision et **arbitrage** ; représentants du conseil d'administration ; au moins une réunion par an|
|Comité de sécurité de l'information|bon fonctionnement du SMSI et des mesures ; présidé en général par le **RSSI** ; peut servir de comité d'urgence|
|Comité de pilotage du projet|promoteur et chef de projet au minimum ; niveau stratégique et tactique|
|Comités opérationnels|risques, conformité et audit, continuité, protection des données ; intégrés aux comités existants|
- Créer ces comités n'est pas obligatoire : on élargit volontiers ceux qui existent. Il faut aussi des contacts avec des experts et autorités extérieurs.
- Les responsabilités de sécurité s'ajoutent à d'autres rôles : propriétaires d'informations, de processus, d'actifs et de risques, chefs de projet, managers, utilisateurs.
`
);
PQ(8, 'Structure organisationnelle', 'leader', [
  q(
    'Selon la norme, qui doit s’assurer que les responsabilités et autorités des rôles de sécurité sont attribuées et communiquées ?',
    ['La direction générale', 'Le service des ressources humaines', 'Chaque chef de service'],
    'Article 5.3 : c’est une responsabilité de la direction.'
  ),
  q(
    'Quel est l’avantage principal du modèle où l’équipe sécurité dépend du service informatique ?',
    [
      'L’expertise technologique et l’expertise sécurité sont dans le même service',
      'La sécurité est totalement indépendante de l’informatique',
      'Les enjeux non techniques sont mieux pris en compte'
    ],
    'En contrepartie : manque d’indépendance, conflits d’intérêts, vision trop technique.'
  ),
  q(
    'Quel comité oriente, contrôle, valide, décide et arbitre pour le SMSI ?',
    ['Le comité exécutif', 'Le comité opérationnel', 'Le comité de pilotage du projet'],
    'Il réunit des représentants du conseil d’administration.'
  ),
  q(
    'Lequel de ces comités ne fait PAS partie des comités clés d’un SMSI présentés en formation ?',
    [
      'Le comité des actionnaires minoritaires',
      'Le comité de sécurité de l’information',
      'Le comité de pilotage'
    ],
    'Comités clés : exécutif, sécurité de l’information, pilotage et opérationnels.'
  ),
  q(
    'Qui veille au bon fonctionnement du SMSI et des mesures de sécurité au quotidien ?',
    ['Le comité de sécurité de l’information', 'L’auditeur interne', 'Le comité exécutif'],
    'Généralement présidé par le RSSI ; il peut aussi jouer le rôle de comité d’urgence en cas d’incident majeur.'
  ),
  q(
    'Qui doit au minimum faire partie du comité de pilotage du projet SMSI ?',
    ['Le promoteur et le chef de projet', 'Tous les salariés du périmètre', 'L’organisme de certification'],
    'Le comité de pilotage intervient aux niveaux stratégique et tactique du projet.'
  ),
  vf(
    'Pour être conforme, une organisation doit créer quatre comités spécifiques au SMSI.',
    false,
    'Ce n’est pas obligatoire : on peut élargir le rôle des comités existants et éviter les doublons.'
  ),
  q(
    'Quel inconvénient le rattachement de la sécurité à la DSI entraîne-t-il souvent ?',
    [
      'Un risque de conflit d’intérêts entre ceux qui exploitent et ceux qui contrôlent',
      'Une trop grande indépendance vis-à-vis des systèmes',
      'Une absence totale de compétences techniques'
    ],
    'Celui qui doit livrer vite peut être tenté de minimiser la sécurité qu’il contrôle lui-même.'
  )
]);

// ---------- Section 9 : analyse de l'existant ----------
PC(
  'projet',
  `
# Repères de la formation : analyse des écarts et maturité
- Trois temps : **état actuel** (processus et mesures en place), **état souhaité** (cibles fixées, par exemple en comparant à d'autres organismes ou services), **écarts** par rapport aux exigences de 27001.
- L'analyse des écarts aide aussi à chiffrer le temps, l'argent et les personnes nécessaires.
- Collecte : observation sur place, entretiens, revue documentaire, rapports d'audit interne, questionnaires, outils de scan des vulnérabilités et inventaire réseau, revue de code. (Les états financiers et déclarations fiscales ne servent pas à cela.)
- **Entretiens individuels** : plus détaillés, on lit le langage corporel, mais plus longs. **Entretiens de groupe** : plus rapides, on observe les interactions, mais un membre dominant peut entraîner les autres.
- Notes d'entretien : la **fonction** de la personne et la date (pas son nom, sauf pour la direction), l'objectif, un résumé **factuel** avec la référence de l'article. On prend des notes plutôt que d'enregistrer, ce qui peut intimider.
- Questionnaires **ouverts** (riches mais durs à analyser) ou **fermés** (rapides mais sans le raisonnement).
- Des consultants externes produisent des constats plus neutres que l'équipe interne.
|Niveau de maturité|Ce qu'on observe|
|0 Inexistant|aucun processus identifiable, et l'organisation ne s'en rend pas compte|
|1 Initial|quelques pratiques, mais aucune procédure standard|
|2 Géré|procédures uniformes, sans formation ni communication : chacun compte sur ses connaissances|
|3 Défini|procédures standardisées, documentées et transmises en formation ; leur application reste individuelle|
|4 Géré quantitativement|on surveille, on mesure et on corrige les écarts ; outils et automatisation encore partiels|
|5 Optimisé|qualité élevée grâce à l'amélioration continue et aux bonnes pratiques, flux automatisés|
- On présente les résultats avec un **graphique radar** (toile d'araignée) de 0 à 5, qui superpose l'existant et la cible.
`
);
PQ(9, 'Analyse du système existant', 'projet', [
  q(
    'Qu’est-ce qu’une analyse des écarts ?',
    [
      'Une technique pour déterminer les étapes qui mènent de l’état actuel à l’état souhaité',
      'Une méthode pour prévoir comment un processus peut échouer',
      'Une comparaison avec les concurrents pour bâtir la stratégie'
    ],
    'On mesure l’écart entre l’existant et les exigences, puis on planifie les actions.'
  ),
  q(
    'Les procédures sont uniformes, mais personne n’a été formé ni informé : chacun s’appuie sur ses connaissances. Quel niveau de maturité ?',
    ['Géré (2)', 'Défini (3)', 'Initial (1)'],
    'Défini suppose des procédures documentées et transmises en formation.'
  ),
  q(
    'Les processus sont mesurés et corrigés quand ils dérivent, mais l’automatisation reste partielle. Quel niveau ?',
    ['Géré quantitativement (4)', 'Optimisé (5)', 'Défini (3)'],
    'Optimisé ajoute l’amélioration continue aboutie et l’automatisation des flux.'
  ),
  q(
    'Lequel n’est PAS un niveau de l’échelle de maturité vue en formation ?',
    ['Non maîtrisé', 'Géré quantitativement', 'Inexistant'],
    'Six niveaux : inexistant, initial, géré, défini, géré quantitativement, optimisé.'
  ),
  q(
    'Quelle source n’est pas utilisée pour décrire le système de management existant ?',
    [
      'Les déclarations fiscales de l’entreprise',
      'Un questionnaire envoyé à un échantillon de parties intéressées',
      'Un outil de scan des vulnérabilités'
    ],
    'Observation, entretiens, revue documentaire, questionnaires, outils techniques, revue de code.'
  ),
  q(
    'Quel graphique présente le mieux les résultats d’une analyse des écarts par chapitre de la norme ?',
    ['Un graphique radar', 'Un diagramme d’Ishikawa', 'Un diagramme de Gantt'],
    'Il superpose l’existant et la cible sur une échelle de 0 à 5.'
  ),
  q(
    'Que doit contenir une note d’entretien ?',
    [
      'La fonction de la personne, la date, l’objectif et un résumé factuel avec la référence de l’article',
      'Le nom complet de chaque salarié interrogé et ses opinions personnelles',
      'L’enregistrement audio intégral de l’échange'
    ],
    'Seuls les faits, pas les jugements ; le nom n’apparaît que pour la direction.'
  ),
  q(
    'Quel est le principal risque d’un entretien de groupe ?',
    [
      'Une personne dominante influence les réponses des autres',
      'Il prend plus de temps qu’une série d’entretiens individuels',
      'Il est interdit par ISO/IEC 27001'
    ],
    'L’effet d’entraînement peut fausser les réponses.'
  ),
  ord(
    'Remets les niveaux de maturité dans l’ordre croissant',
    ['Inexistant', 'Initial', 'Géré', 'Défini', 'Géré quantitativement', 'Optimisé'],
    'Échelle de 0 à 5 utilisée pour l’analyse des écarts.'
  )
]);

// ---------- Section 10 : politique de sécurité de l'information ----------
PC(
  'leader',
  `
# Repères de la formation : les politiques
- **Politique** : intentions et orientations de l'organisme, formalisées par sa direction. **Ligne directrice** : information facultative qui indique comment mener une activité.
|Niveau|Exemple|
|Politique générale de haut niveau|politique de l'entreprise qui donne le cap|
|Politique spécifique de haut niveau|la **politique de sécurité de l'information**|
|Politique spécifique à une thématique|contrôle d'accès, usage d'Internet, sauvegarde, cryptographie, gestion des incidents…|
- **Cycle de vie** (itératif) : 1. appréciation des risques ; 2. élaboration ; 3. mise en œuvre ; 4. surveillance et maintenance.
- **Rédaction** : 1. définir les composantes (au moins ce qu'exige 5.2) ; 2. rédiger simplement, sans références de produits, en disant **pourquoi** et **quoi** (le **comment** va dans les procédures) ; 3. valider le contenu et le format ; 4. **valider auprès des parties intéressées**.
- Plan type : partie administrative, résumé, introduction, domaine d'application, objectifs, principes, responsabilités, principaux résultats, politiques connexes, exigences ; on peut ajouter définitions et **sanctions**.
- La **direction** établit et approuve la politique ; le **RSSI** la gère au quotidien. Elle est documentée, communiquée, comprise et acceptée par ses destinataires.
- Diffusée à l'extérieur (clients, fournisseurs, régulateurs), elle ne contient pas d'information confidentielle.
- On la revoit à intervalles réguliers et après un changement important ; un processus disciplinaire formel sanctionne les manquements (mesure 6.4).
`
);
PQ(10, 'Politique de sécurité de l’information', 'leader', [
  q(
    'Selon ISO/IEC 27001, qui établit la politique de sécurité de l’information ?',
    ['La direction générale', 'Le chef de projet SMSI', 'L’auditeur interne'],
    'Article 5.2 : la direction établit une politique adaptée à l’organisation, avec un engagement d’amélioration continue.'
  ),
  q(
    'Qu’est-ce qui distingue une politique d’une ligne directrice ?',
    [
      'La politique exprime les intentions de la direction ; la ligne directrice explique comment faire, sans obligation',
      'La politique décrit chaque étape technique ; la ligne directrice fixe le cap',
      'Ce sont deux noms du même document'
    ],
    'La ligne directrice est une information facultative qui conduit vers une solution conforme.'
  ),
  q(
    'La politique de contrôle d’accès appartient à quel niveau ?',
    [
      'Politique spécifique à une thématique',
      'Politique générale de haut niveau',
      'Politique spécifique de haut niveau'
    ],
    'Elle précise la politique de sécurité pour un domaine et un public donnés.'
  ),
  q(
    'Dans la hiérarchie vue en formation, la politique de sécurité de l’information est…',
    [
      'une politique spécifique de haut niveau',
      'une politique spécifique à une thématique',
      'une procédure opérationnelle'
    ],
    'Elle traite de règles générales mais pour un domaine précis : la sécurité de l’information.'
  ),
  q(
    'Par quelle phase commence le cycle de vie d’une politique de sécurité ?',
    ['L’appréciation des risques', 'La rédaction', 'La surveillance et la maintenance'],
    'On identifie d’abord ce qu’il faut protéger, contre quelles menaces et vulnérabilités.'
  ),
  q(
    'La responsable a défini les composantes, rédigé et validé le format de la politique. Quelle étape manque ?',
    [
      'La validation auprès des parties intéressées',
      'L’ajout des références des produits de sécurité utilisés',
      'La certification de la politique par l’organisme de certification'
    ],
    'Les retours des parties intéressées garantissent compréhension et adhésion.'
  ),
  er(
    'Une bonne politique précise {comment configurer chaque pare-feu|pourquoi et quoi protéger} ; les détails techniques vont dans les procédures.',
    'La politique dit pourquoi et quoi ; le comment relève des procédures.'
  ),
  vf(
    'Une politique de sécurité publiée sur le site web pour les clients doit rester exempte d’informations confidentielles.',
    true,
    'La direction choisit à qui la communiquer ; une version externe ne divulgue rien de sensible.'
  ),
  ord(
    'Remets dans l’ordre le cycle de vie d’une politique',
    [
      'Appréciation des risques',
      'Élaboration de la politique',
      'Mise en œuvre de la politique',
      'Surveillance et maintenance'
    ],
    'Cycle itératif, avec approbation de la direction tout au long.'
  )
]);

// ---------- Section 11 : gestion des risques (1) ----------
PC(
  'risques',
  `
# Repères de la formation : appréciation des risques
- **Risque** : effet de l'incertitude sur les objectifs. 27001 s'appuie sur ISO 31000 comme cadre général ; **27005** donne les lignes directrices propres à la sécurité de l'information.
- 6.1.2 : a) critères (acceptation et réalisation) ; b) résultats **cohérents, valides et comparables** ; c) identifier (perte de confidentialité, d'intégrité, de disponibilité) et nommer les **propriétaires** ; d) analyser (conséquences, vraisemblance réaliste, niveau) ; e) évaluer (comparer aux critères, prioriser).
- Toute méthode convient, même maison, si elle produit des résultats comparables et reproductibles. Critères de choix : documentation, formation, support, compétences disponibles, **compatibilité avec 27001**, vocabulaire, simplicité, coût, comparaisons possibles.
- **Approche par événements** : scénarios stratégiques, centrés sur les **biens essentiels / valeurs métier** (informations et processus qui ont de la valeur). **Approche par les biens** : biens supports, menaces et vulnérabilités, plus détaillée.
- Repérer les vulnérabilités : scan automatisé (attention aux **faux positifs**), essais et évaluation de sécurité, tests d'intrusion, **revue de code** (la plus minutieuse et la plus coûteuse).
- **Identification** = rechercher, reconnaître et décrire ; **analyse** = comprendre la nature et déterminer le niveau ; **évaluation** = comparer aux critères.
- Analyse **qualitative** (élevé, moyen, faible), **quantitative** (valeurs chiffrées) ou **semi-quantitative** (échelles qualitatives notées). En qualitatif, on explique chaque terme et chaque note pour éviter les écarts entre experts et rendre le résultat reproductible.
- Trois sources d'incertitude : personnelle, méthodologique, systémique. Pour fiabiliser la vraisemblance : travail en équipe, sources externes, échelles adaptées, catégories sans ambiguïté (« une fois par an » plutôt que « rare »).
- Le risque zéro n'existe pas : on fixe des seuils.
`
);
PQ(11, 'Gestion des risques (1) : appréciation', 'risques', [
  q(
    'Que fournit ISO/IEC 27005 ?',
    [
      'Des lignes directrices pour gérer les risques de sécurité de l’information',
      'Des exigences certifiables de gestion des risques',
      'Des lignes directrices pour tout type de risque, quelle que soit sa nature'
    ],
    'Les risques de toute nature relèvent d’ISO 31000 ; 27005 est spécialisée et ne se certifie pas.'
  ),
  q(
    'Quel critère compte dans le choix d’une méthode d’appréciation des risques ?',
    [
      'Sa compatibilité avec les exigences d’ISO/IEC 27001',
      'Le fait qu’elle soit vendue par un éditeur reconnu',
      'Le nombre de risques résiduels qu’elle permet d’accepter'
    ],
    'On regarde aussi la documentation, la formation, le support, le vocabulaire, la simplicité et le coût.'
  ),
  q(
    'Que sont les biens essentiels, ou valeurs métier ?',
    [
      'Les informations et processus qui ont de la valeur pour l’organisation',
      'Les bâtiments et entrepôts de l’organisation',
      'Les composants du SI qui hébergent d’autres biens'
    ],
    'Les composants qui les portent sont les biens supports.'
  ),
  q(
    'Quelle étape consiste à rechercher, reconnaître et décrire les risques ?',
    ['L’identification', 'L’analyse', 'L’évaluation'],
    'L’analyse détermine ensuite le niveau ; l’évaluation le compare aux critères.'
  ),
  q(
    'Quelle étape compare le niveau de risque aux critères pour décider s’il est acceptable ?',
    ['L’évaluation du risque', 'Le traitement du risque', 'L’acceptation du risque'],
    'L’évaluation prépare la décision de traiter ou non, et les priorités.'
  ),
  q(
    'L’équipe note les risques « faible, moyen, élevé » et rédige une note expliquant chaque note attribuée. Quelle technique ?',
    ['Analyse qualitative', 'Analyse quantitative', 'Analyse semi-quantitative'],
    'Les notes explicatives rendent l’analyse qualitative plus reproductible.'
  ),
  q(
    'Quelle méthode de recherche de vulnérabilités est la plus minutieuse mais aussi la plus coûteuse ?',
    ['La revue de code', 'Le scan automatisé', 'Le questionnaire aux utilisateurs'],
    'Le scan est rapide mais produit des faux positifs.'
  ),
  q(
    'Pour rendre une estimation de vraisemblance plus fiable, que recommande 27005 ?',
    [
      'Utiliser des catégories précises comme « une fois par an »',
      'Laisser un seul expert décider pour éviter les débats',
      'Ne jamais utiliser de sources externes'
    ],
    'Travail en équipe, sources externes, échelles adaptées et catégories sans ambiguïté.'
  ),
  vf(
    'Une méthode d’appréciation développée en interne est acceptable si elle produit des résultats cohérents, valides et comparables.',
    true,
    '6.1.2 b) : la norme n’impose aucune méthode particulière.'
  ),
  ord(
    'Remets dans l’ordre l’appréciation des risques',
    [
      'Fixer les critères',
      'Identifier les risques et leurs propriétaires',
      'Analyser les risques',
      'Évaluer et prioriser'
    ],
    'Article 6.1.2 a) à e).'
  )
]);

// ---------- Section 12 : gestion des risques (2) ----------
PC(
  'traitement',
  `
# Repères de la formation : traitement, communication et surveillance des risques
- **Traitement** : processus qui **modifie** le risque. Options (27003) : **éviter** (arrêter l'activité ou supprimer la source), **prendre ou augmenter** un risque pour saisir une opportunité, **modifier** la vraisemblance ou les conséquences, **partager** (assurance, sous-traitance, financement), **conserver** (décision argumentée).
- Choisir une option : les coûts ne doivent pas dépasser les bénéfices ; un traitement peut créer de nouveaux risques. Le **déni de risque** (refuser d'en assumer la gestion) est à proscrire.
- **Risque résiduel** : ce qui reste **après** traitement ; il peut inclure des risques non identifiés. Les propriétaires en sont conscients et l'acceptent ; on le surveille.
- Plan de traitement : option choisie, mesures, statut ; utile aussi : propriétaire, ressources, indicateurs, échéances, risque résiduel attendu. Les **propriétaires** l'approuvent et acceptent le résiduel ; la direction approuve le plan.
- **Communication et concertation** : continues et dans les deux sens ; elles font comprendre les risques et les décisions ; plans de communication pour le fonctionnement normal et pour l'urgence. Le gestionnaire des risques joue le rôle de **consultant interne**.
- **Surveillance** des facteurs qui font évoluer les risques : nouvelles sources de risque, nouveaux biens, valeur des biens, vulnérabilités exposées à de nouvelles menaces, nouveaux usages technologiques, **lois et règlements**, appétence au risque, incidents.
- Informations documentées : critères, méthode, résultats (risques, propriétaires, priorités), décisions et justifications.
`
);
PQ(12, 'Gestion des risques (2) : traitement et suivi', 'traitement', [
  q(
    'Quel processus a pour but de modifier le risque ?',
    ['Le traitement du risque', 'L’évaluation du risque', 'L’identification du risque'],
    'On choisit et met en œuvre des options pour faire face au risque.'
  ),
  q(
    'Une boutique en ligne confie tout son paiement à un prestataire spécialisé pour réduire son exposition. Quelle option ?',
    ['Le partage du risque', 'Le maintien du risque', 'L’évitement du risque'],
    'L’externalisation et l’assurance sont les deux exemples classiques du partage.'
  ),
  q(
    'Une entreprise ferme définitivement un portail client trop exposé. Quelle option de traitement ?',
    ['L’évitement', 'La modification', 'Le partage'],
    'On supprime l’activité à l’origine du risque.'
  ),
  vf(
    'Le risque résiduel est le niveau de risque avant toute mesure.',
    false,
    'Avant les mesures, on parle de risque initial (ou inhérent). Le résiduel est ce qui reste après traitement.'
  ),
  q(
    'À quoi sert la communication sur les risques ?',
    [
      'À faire comprendre les risques et les raisons des décisions prises',
      'À transférer la responsabilité des risques à des tiers',
      'À remplacer l’appréciation des risques'
    ],
    'Elle est continue, à double sens, et implique les propriétaires.'
  ),
  q(
    'Quels facteurs faut-il surveiller en continu parce qu’ils font évoluer les risques ?',
    [
      'Les nouvelles sources de risque et les changements de lois',
      'Uniquement les incidents survenus chez les concurrents',
      'Uniquement le budget de la sécurité'
    ],
    'Nouvelles sources, nouveaux biens, valeur des biens, vulnérabilités, technologies, lois, appétence, incidents.'
  ),
  q(
    'Le plan de traitement est prêt. Qui doit l’approuver et décider d’accepter les risques résiduels ?',
    ['Les propriétaires des risques', 'L’équipe d’audit interne', 'Le chef de projet SMSI'],
    '6.1.3 f) : la direction approuve aussi le plan dans le cadre de ses processus.'
  ),
  q(
    'Le coût d’une mesure dépasse largement la perte qu’elle éviterait. Que peut décider l’organisation ?',
    [
      'Conserver le risque en documentant sa décision argumentée',
      'Mettre la mesure en place quoi qu’il en coûte',
      'Ignorer le risque sans rien écrire'
    ],
    'Une acceptation se justifie et se documente ; ignorer le risque serait du déni.'
  ),
  tri(
    'Quelle option de traitement ?',
    {
      Éviter: ['Abandonner un projet trop risqué', 'Fermer un service exposé'],
      Modifier: ['Ajouter une authentification forte', 'Chiffrer les sauvegardes'],
      Partager: ['Souscrire une cyberassurance', 'Externaliser le paiement'],
      Conserver: ['Accepter un risque faible en le documentant']
    },
    'Les options d’ISO/IEC 27003 pour les risques négatifs.'
  )
]);

// ---------- Section 13 : déclaration d'applicabilité ----------
PC(
  'traitement',
  `
# Repères de la formation : la déclaration d'applicabilité (DdA)
- La sélection des mesures fait partie du traitement : 1. options ; 2. mesures nécessaires (de **n'importe quelle source**) ; 3. **comparaison avec l'Annexe A** pour vérifier qu'aucune mesure nécessaire n'a été oubliée ; 4. DdA ; 5. plan de traitement.
- La DdA est propre à 27001 (en anglais SoA). Elle contient : les mesures nécessaires, la **justification de leur inclusion**, leur état de mise en œuvre, la **justification de l'exclusion** de toute mesure de l'Annexe A.
- Colonnes utiles : mesure, applicabilité, description (qui, quoi, quand, où, comment), justification (le pourquoi), informations documentées associées, responsable.
- Une mesure est applicable si elle traite un risque, si la loi ou un contrat l'exige, etc. On choisit selon les **résultats de l'appréciation des risques**, ni trop (coûts inutiles) ni trop peu (risques non couverts). La plupart des organismes en retiennent plus de 80.
- Mesures venues d'autres référentiels (COBIT, PCI DSS…) : elles figurent aussi dans la DdA.
- Exemples d'exclusion acceptables : télétravail (6.7) **interdit** dans l'entreprise ; vérification des candidats (6.1) **interdite** par un accord collectif. On peut aussi déclarer une mesure applicable en précisant ses limites.
`
);
PQ(13, 'Déclaration d’applicabilité', 'traitement', [
  q(
    'Qu’exige ISO/IEC 27001 dans la déclaration d’applicabilité ?',
    [
      'La justification de l’exclusion de toute mesure de l’Annexe A',
      'Le calendrier des audits de chaque mesure',
      'Le nom des salariés qui utilisent chaque mesure'
    ],
    'Mesures nécessaires, justification d’inclusion, état de mise en œuvre et justification des exclusions.'
  ),
  q(
    'Sur quelle base choisit-on les mesures de l’Annexe A ?',
    [
      'Sur les résultats de l’appréciation des risques',
      'Sur la seule préférence de la direction',
      'Sur le rapport du dernier audit interne'
    ],
    'On passe en revue les 93 mesures à la lumière des risques identifiés.'
  ),
  vf(
    'Une organisation doit choisir ses mesures uniquement dans l’Annexe A.',
    false,
    'L’Annexe A n’est pas exhaustive : on peut ajouter des mesures d’autres sources, qui figurent alors aussi dans la DdA.'
  ),
  q(
    'Quelle justification d’exclusion est la plus solide ?',
    [
      'La mesure est interdite par une obligation légale ou un accord applicable',
      'La mesure complique les processus et coûte du temps',
      'La mesure n’est pas utilisée par les concurrents'
    ],
    'Une exclusion doit reposer sur un motif fondé et légitime, jamais sur le confort.'
  ),
  q(
    'Le télétravail est interdit dans l’entreprise. Comment traiter la mesure 6.7 dans la DdA ?',
    [
      'L’exclure en indiquant que le travail à distance est interdit',
      'La supprimer de la DdA sans rien écrire',
      'La déclarer mise en œuvre pour éviter une question de l’auditeur'
    ],
    'Toute mesure de l’Annexe A apparaît dans la DdA, incluse ou exclue avec sa justification.'
  ),
  q(
    'À quoi sert la comparaison des mesures retenues avec l’Annexe A ?',
    [
      'À vérifier qu’aucune mesure nécessaire n’a été oubliée',
      'À obtenir la liste définitive des mesures obligatoires',
      'À calculer le niveau de risque résiduel'
    ],
    'C’est un contrôle de cohérence, pas une liste à appliquer en bloc.'
  ),
  q(
    'Pourquoi éviter de déclarer applicables plus de mesures que nécessaire ?',
    [
      'Elles coûtent sans apporter de bénéfice',
      'La norme limite le nombre de mesures à 80',
      'L’auditeur refuse les DdA de plus de 50 mesures'
    ],
    'Trop de mesures = dépenses inutiles ; trop peu = risques non couverts.'
  ),
  rel(
    'Relie chaque colonne de la DdA à son contenu',
    [
      ['Applicabilité', 'Oui ou non pour l’organisation'],
      ['Justification', 'Pourquoi la mesure est retenue ou exclue'],
      ['Description', 'Qui fait quoi, quand, où et comment'],
      ['Responsabilité', 'Fonction chargée de la mesure']
    ],
    'Plus les informations documentées associées à chaque mesure.'
  )
]);
