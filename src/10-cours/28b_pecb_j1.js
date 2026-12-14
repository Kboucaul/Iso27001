/**
 * Repères de la formation PECB Lead Implementer : jour 1 (sections 1 à 6)
 *
 * Questions et compléments de cours rédigés pour l'application, sur les notions vues en formation.
 * PQ(n, titre, module, items) ajoute les questions au module et à la série « Quiz par section ».
 * PC(module, markdown) ajoute un paragraphe « Repères de la formation » au cours du module.
 */

const PECB_Q = [];
function PQ(n, t, mod, items) {
  const m = MODS.find(x => x.id === mod);
  items.forEach(it => (it.src = 'pecb' + n));
  if (m) m.ex.push(...items);
  PECB_Q.push({ n, t, mod, items });
}
function PC(mod, md) {
  const m = MODS.find(x => x.id === mod);
  if (m) m.cours += '\n' + md.trim() + '\n';
}

// ---------- Section 1 : normes et cadres réglementaires ----------
PC(
  'normes',
  `
# Repères de la formation : la famille 27000 en un coup d'œil
|Norme|Nature|Certifiable ?|
|ISO/IEC 27000|vue d'ensemble et vocabulaire (téléchargeable gratuitement)|non|
|ISO/IEC 27001|exigences du SMSI|**oui**, la seule de la liste|
|ISO/IEC 27002|mesures de référence et recommandations de mise en œuvre|non|
|ISO/IEC 27003|explications et recommandations sur les exigences de 27001, sans exigence nouvelle|non|
|ISO/IEC 27004|évaluer la performance (article 9.1)|non|
|ISO/IEC 27005|lignes directrices de gestion des risques de sécurité de l'information|non|
|ISO/IEC 27006|exigences pour les organismes qui certifient des SMSI|accréditation des OC|
|ISO/IEC 27007|audit de SMSI|non|
|ISO/IEC 27701|extension vie privée de 27001 et 27002 (système de management de la vie privée)|oui, avec 27001|
- Autres normes citées : 27011 (télécoms), 27799 (santé), 27017 et 27018 (cloud), 27031 (TIC et continuité), 27032 (cybersécurité sur Internet), 27035 (incidents), 27036 (fournisseurs), 27037 (preuves numériques), TS 27100 (cybersécurité).
- Historique : la BS 7799 britannique (1995) a donné la 27002 ; sa partie 2 (2002) est devenue la 27001. Les deux ont été révisées en 2022.
- **PCI DSS** : 12 exigences pour protéger les données de cartes de paiement.
- **CSA STAR** (Security, Trust, Assurance and Risk) : programme d'assurance des fournisseurs cloud ; niveau 1 = auto-évaluation, niveau 2 = évaluation par une tierce partie.
- **RGPD** : applicable depuis le 25 mai 2018. Il recoupe 27001 sur la confidentialité, l'intégrité, la disponibilité et l'appréciation des risques ; la collecte des données et les droits des personnes restent propres au RGPD.
> Une norme qui ne contient que des recommandations (« il convient ») ne se certifie pas : seule une norme d'exigences (« doit ») le permet.
`
);
PQ(1, 'Normes et cadres réglementaires', 'normes', [
  q(
    'Une PME veut un certificat officiel de son système de sécurité. Selon quelle norme peut-elle être certifiée ?',
    ['ISO/IEC 27001', 'ISO/IEC 27002', 'ISO/IEC 27003'],
    'Seule la 27001 contient des exigences. La 27002 détaille des mesures et la 27003 explique la 27001 : ce sont des guides.'
  ),
  q(
    'Votre RSSI cherche un catalogue de mesures avec des conseils pour les appliquer. Quelle norme lui recommandez-vous ?',
    ['ISO/IEC 27002', 'ISO/IEC 27005', 'ISO/IEC 27006'],
    'La 27002 est le catalogue de référence des mesures avec leurs recommandations de mise en œuvre.'
  ),
  q(
    'Quelle norme sert de guide pour gérer les risques de sécurité de l’information ?',
    ['ISO/IEC 27005', 'ISO/IEC 27004', 'ISO/IEC 27701'],
    '27005 : lignes directrices sur la gestion des risques ; 27004 : évaluation de la performance ; 27701 : vie privée.'
  ),
  q(
    'Sur quels points ISO/IEC 27001 aide-t-elle le plus à respecter le RGPD ?',
    [
      'Confidentialité, intégrité, disponibilité des données et appréciation des risques',
      'Recueil du consentement et droits d’accès des personnes concernées',
      'Désignation du DPO et registre des traitements'
    ],
    'Le recouvrement porte sur la sécurité des données et l’approche par les risques. Le consentement, les droits des personnes et le registre relèvent du RGPD lui-même.'
  ),
  q(
    'Un fournisseur cloud affiche une attestation CSA STAR de niveau 2. Qu’est-ce que cela signifie ?',
    [
      'Sa sécurité a été évaluée par une tierce partie indépendante',
      'Il a rempli lui-même un questionnaire d’auto-évaluation',
      'Il est certifié ISO/IEC 27701'
    ],
    'STAR (Security, Trust, Assurance and Risk) : le niveau 1 est une auto-évaluation, le niveau 2 une évaluation externe.'
  ),
  q(
    'Quel organisme est concerné en premier lieu par ISO/IEC 27006 ?',
    [
      'Un organisme de certification qui audite des SMSI',
      'Une entreprise qui met en place son SMSI',
      'Un auditeur interne qui prépare son programme'
    ],
    '27006 fixe les exigences applicables aux organismes qui auditent et certifient des SMSI.'
  ),
  vf(
    'ISO/IEC 27003 ajoute des exigences supplémentaires à celles de 27001.',
    false,
    'Elle explique et recommande, sans aucune exigence nouvelle ; la suivre n’est pas obligatoire.'
  ),
  q(
    'Un e-commerçant stocke des numéros de cartes bancaires. Quel référentiel sectoriel le concerne directement ?',
    ['PCI DSS', 'CSA STAR', 'ISO 27799'],
    'PCI DSS encadre la protection des données de cartes de paiement (12 exigences).'
  ),
  tri(
    'Norme certifiable ou guide ?',
    {
      'Certifiable (exigences)': ['ISO/IEC 27001', 'ISO 9001', 'ISO 22301'],
      'Guide (recommandations)': ['ISO/IEC 27002', 'ISO/IEC 27004', 'ISO/IEC 27005']
    },
    'On ne certifie un organisme que selon une norme d’exigences.'
  )
]);

// ---------- Section 2 : le système de management ----------
PC(
  'smsi',
  `
# Repères de la formation : système de management et SMSI
- **Système de management** : ensemble d'éléments d'un organisme, liés entre eux, qui permettent de fixer des politiques et des objectifs et de mettre en place les processus pour les atteindre (structure, rôles, planification, opérations).
- **Système de management intégré (SMI)** : un seul système cohérent qui réunit les composantes de l'entreprise (qualité, sécurité, environnement…). Intérêts : pratiques harmonisées, informel formalisé, moins de doublons donc moins de coûts, moins de risques, cohérence, meilleure communication.
- **Approche processus** : identifier et gérer méthodiquement les processus et surtout leurs **interactions** ; la sortie d'un processus est souvent l'entrée du suivant.
- Les mesures de sécurité s'intègrent aux processus métier existants (ex. RH : responsabilités définies, vérification des candidats, processus disciplinaire, retrait des accès au départ).
- Un SMSI efficace **réduit** les risques ; il ne les supprime jamais complètement.
- On ne peut exclure **aucune** exigence des articles 4 à 10 ; seules des mesures de l'Annexe A peuvent être exclues, avec justification.
- L'Annexe A compte **93 mesures** en **4 thèmes** : organisationnelles (37), personnes (8), physiques (14), technologiques (34).
`
);
PQ(2, 'Le système de management de la sécurité de l’information', 'smsi', [
  vf(
    'Un système de management regroupe des éléments liés entre eux qui servent à fixer des politiques et des objectifs, et les processus pour les atteindre.',
    true,
    'C’est la définition de l’ISO/IEC 27000 : structure, rôles, planification et opérations au service des objectifs.'
  ),
  q(
    'Une entreprise réunit qualité, environnement et sécurité de l’information dans un même dispositif cohérent. Comment s’appelle-t-il ?',
    [
      'Un système de management intégré',
      'Un programme de conformité multiple',
      'Un plan de continuité global'
    ],
    'Le SMI intègre toutes les composantes de l’entreprise dans un système unique et cohérent.'
  ),
  q(
    'Lequel de ces résultats peut-on raisonnablement attendre d’un SMSI efficace ?',
    [
      'Une diminution des risques liés à la sécurité de l’information',
      'La disparition de tout risque de fuite',
      'L’absence définitive d’incident'
    ],
    'Le risque zéro n’existe pas : le SMSI ramène les risques à un niveau acceptable.'
  ),
  q(
    'Combien de mesures et de thèmes compte l’Annexe A de la version 2022 ?',
    ['93 mesures en 4 thèmes', '114 mesures en 14 chapitres', '93 mesures en 5 thèmes'],
    '114 mesures en 14 chapitres, c’était la version 2013. En 2022 : organisationnelles, personnes, physiques, technologiques.'
  ),
  q(
    'Que désigne l’approche processus ?',
    [
      'L’identification et la gestion méthodique des processus et de leurs interactions',
      'La rédaction d’une procédure pour chaque mesure de l’Annexe A',
      'La certification de chaque processus métier séparément'
    ],
    'L’accent est mis sur les interactions : la sortie d’un processus alimente le suivant.'
  ),
  vf(
    'Pour réduire le travail, une organisation peut exclure l’article 7.5 de son SMSI si elle le justifie.',
    false,
    'Aucune exigence des articles 4 à 10 ne peut être exclue. Seules les mesures de l’Annexe A peuvent l’être, avec justification dans la DdA.'
  ),
  q(
    'Quelle raison NE justifie PAS de construire un système de management intégré ?',
    [
      'Obtenir automatiquement toutes les certifications en un seul audit',
      'Réduire les doublons et donc les coûts',
      'Harmoniser les pratiques entre services'
    ],
    'L’intégration facilite les audits combinés, mais chaque norme reste auditée sur ses propres exigences.'
  ),
  q(
    'Le service RH vérifie les références des candidats et retire les accès au départ. Qu’illustre cet exemple ?',
    [
      'L’intégration des mesures de sécurité dans un processus métier existant',
      'Une exclusion de l’Annexe A',
      'Un audit de seconde partie'
    ],
    'Les mesures de sécurité font partie des processus métier qu’elles protègent.'
  )
]);

// ---------- Section 3 : concepts fondamentaux ----------
PC(
  'fond',
  `
# Repères de la formation : concepts à maîtriser
- **Actifs** : physiques (serveurs, câbles, postes) ou virtuels (image de marque en ligne, réputation, plans d'affaires, **propriété intellectuelle**).
- **Document ou enregistrement ?** Une procédure d'audit est un document ; le rapport produit par l'audit est un enregistrement (preuve d'un résultat).
- **Vulnérabilité intrinsèque** (liée à l'actif lui-même : un serveur sous-dimensionné) ou **extrinsèque** (liée à son environnement : un serveur en zone inondable).
- **Menaces** (classement 27005) : délibérées (D), accidentelles (A), environnementales (E).
- Sans menace pour l'exploiter, une vulnérabilité ne crée pas de risque : on la surveille sans forcément la traiter.
- Une mesure peut elle-même devenir une menace si elle est mal conçue ou défaillante.
- Exemple de piège : des **données non chiffrées** sont une vulnérabilité, pas une menace ; une **interface complexe** est une vulnérabilité, l'**erreur de saisie** qu'elle provoque est une menace.
|Type de mesure|Idée|Exemples|
|Administrative|liée à l'organisation et à sa structure|séparation des tâches, rotation des postes, circuit d'approbation, sélection des candidats, sensibilisation|
|Technique|repose sur une installation ou un outil|alarme, antivirus, chiffrement, contrôle d'accès logique|
|Managériale|appliquée par les managers|revue des droits par le responsable, supervision|
|Légale|découle d'une obligation juridique|clause contractuelle, respect d'une loi|
|Fonction|But|Exemples|
|Préventive|empêcher l'incident|séparer développement, test et production, accord de confidentialité, chiffrement|
|Détective|repérer l'incident|alarme incendie, IDS, revue des journaux, revue des droits|
|Corrective|réparer et éviter la récidive|correctifs après une faille, restauration de sauvegarde, investigation après incident|
> Un antivirus est à la fois préventif (il bloque), détectif (il repère) et correctif (il met en quarantaine).
- **Cybersécurité** : protéger les actifs numériques dans le cyberespace ; c'est une **partie** de la sécurité de l'information (qui couvre aussi le papier et l'oral).
`
);
PQ(3, 'Concepts et principes fondamentaux', 'fond', [
  q(
    'Parmi ces actifs, lequel est un actif organisationnel virtuel ?',
    ['Un brevet et le savoir-faire qu’il protège', 'Le serveur de messagerie', 'Les câbles du réseau'],
    'Les actifs virtuels : réputation, image en ligne, plans d’affaires, propriété intellectuelle.'
  ),
  q(
    'Un dossier RH ne doit être lu que par le service RH. Quel critère de sécurité est en jeu ?',
    ['La confidentialité', 'L’intégrité', 'La disponibilité'],
    'Seules les personnes autorisées doivent y accéder.'
  ),
  q(
    'Lequel de ces éléments est une vulnérabilité et non une menace ?',
    [
      'Une base de données stockée sans chiffrement',
      'Le vol d’un ordinateur portable',
      'Une intrusion d’un pirate'
    ],
    'La menace est la cause possible de l’incident ; l’absence de chiffrement est la faiblesse qu’elle exploite.'
  ),
  q(
    'Le site marchand est indisponible deux heures après une panne. Quel critère est touché ?',
    ['La disponibilité', 'La confidentialité', 'L’intégrité'],
    'L’information n’est plus accessible quand on en a besoin.'
  ),
  q(
    'La rotation des postes et le circuit d’approbation des achats sont des mesures de quel type ?',
    ['Administratives', 'Techniques', 'Légales'],
    'Elles tiennent à l’organisation et à sa structure, pas à un outil.'
  ),
  q(
    'Quelle est la fonction de la séparation des environnements de développement, de test et de production ?',
    ['Préventive', 'Détective', 'Corrective'],
    'Elle empêche des modifications non autorisées ou accidentelles de la production.'
  ),
  q(
    'Un détecteur de fumée est installé dans la salle serveur. Comment le classer ?',
    [
      'Mesure technique et détective',
      'Mesure administrative et préventive',
      'Mesure managériale et corrective'
    ],
    'Il repose sur une installation (technique) et signale un événement (détective).'
  ),
  q(
    'Un serveur est installé au sous-sol d’un bâtiment situé en zone inondable. Quel type de vulnérabilité est-ce ?',
    ['Extrinsèque', 'Intrinsèque', 'Résiduelle'],
    'Elle vient de l’environnement de l’actif, pas de ses propres caractéristiques.'
  ),
  q(
    'Restaurer les données à partir de la sauvegarde après une corruption de la base : quelle fonction ?',
    ['Corrective', 'Préventive', 'Détective'],
    'On répare les effets de l’incident.'
  ),
  tri(
    'Préventive, détective ou corrective ?',
    {
      Préventive: [
        'Accord de confidentialité',
        'Chiffrement des disques',
        'Procédure claire pour éviter les erreurs'
      ],
      Détective: ['Système de détection d’intrusion', 'Revue des journaux', 'Revue des droits d’accès'],
      Corrective: [
        'Correctif après une faille',
        'Activation du PCA après un sinistre',
        'Changement des mots de passe après une intrusion'
      ]
    },
    'Empêcher, repérer, réparer.'
  ),
  vf(
    'Une vulnérabilité qu’aucune menace ne peut exploiter n’impose pas de mesure, mais elle doit être surveillée.',
    true,
    'Sans menace, pas de risque ; mais le contexte peut changer.'
  )
]);

// ---------- Section 4 : lancer la mise en œuvre ----------
PC(
  'projet',
  `
# Repères de la formation : choisir l'approche de mise en œuvre
|Approche|Principe|
|Systématique|appliquer les bonnes pratiques de gestion de projet (ISO 10006, PMBOK)|
|Itérative|atteindre vite les exigences minimales, puis améliorer en continu|
|Systémique|mettre en œuvre le SMSI globalement, pas processus par processus isolé|
|Intégrée|harmoniser le SMSI avec les autres systèmes de management|
- **Facteurs** qui orientent le choix : rapidité attendue et délais, maturité des mesures et des processus, domaine d'application, lois et réglementations, soutien de la direction. (La dépendance à la technologie n'en fait pas partie.)
- **Six conseils** : nommer un chef de projet ; obtenir le soutien de la direction ; impliquer les parties intéressées dès le départ ; intégrer le SMSI aux processus existants ; démarrer **avec la technologie déjà en place** (les nouveaux outils viendront pendant l'amélioration continue) ; viser l'amélioration continue avec des objectifs raisonnables au départ.
- **Projet** (ISO 9000) : processus unique, activités coordonnées et maîtrisées, avec des dates de début et de fin, sous contraintes de délais, de coûts et de ressources. Ne pas confondre la **conduite du projet** SMSI (mise en œuvre) et l'**exploitation** quotidienne du SMSI.
- Durée habituelle retenue en formation : **6 à 12 mois** jusqu'au premier cycle d'audit.
- **Analyse de rentabilité** (business case) : but du projet, solutions étudiées, raison du choix, coûts, responsable, effets sur le travail de chacun, critères de succès.
- **IMS2** : la méthodologie de PECB découpe le projet en phases, étapes, activités et tâches ; on l'adapte au contexte et on peut en changer l'ordre.
- Bonnes pratiques ≠ exigences : une bonne pratique est une recommandation que l'organisation reste libre de suivre.
`
);
PQ(4, 'Lancement de la mise en œuvre du SMSI', 'projet', [
  q(
    'Le chef de projet s’appuie sur ISO 10006 et sur les pratiques de gestion de projet reconnues. Quelle approche suit-il ?',
    ['L’approche systématique', 'L’approche itérative', 'L’approche intégrée'],
    'Systématique = bonnes pratiques de gestion de projet appliquées de façon structurée.'
  ),
  q(
    'Une start-up veut couvrir rapidement le minimum exigé par la norme, puis progresser cycle après cycle. Quelle approche ?',
    ['L’approche itérative', 'L’approche systémique', 'L’approche systématique'],
    'Itérative : exigences minimales d’abord, amélioration continue ensuite.'
  ),
  q(
    'Une usine déjà certifiée ISO 9001 et ISO 14001 veut aligner son SMSI sur ces systèmes. Quelle approche ?',
    ['L’approche intégrée', 'L’approche itérative', 'L’approche systématique'],
    'Intégrée : harmonisation avec les autres systèmes de management en place.'
  ),
  q(
    'Lequel de ces éléments n’oriente PAS le choix de l’approche de mise en œuvre ?',
    [
      'Le niveau de dépendance de l’entreprise à la technologie',
      'Le soutien de la direction générale',
      'La maturité des processus et des mesures existants'
    ],
    'Les facteurs retenus : délais, maturité, domaine d’application, lois applicables et soutien de la direction.'
  ),
  q(
    'Le DSI propose d’acheter un SIEM et un nouvel IAM avant de démarrer le SMSI. Quel conseil donnez-vous ?',
    [
      'Démarrer avec les outils existants et prévoir les nouveaux pendant l’amélioration continue',
      'Attendre la fin du déploiement des outils pour lancer le projet',
      'Remplacer d’abord tous les outils pour partir d’une base propre'
    ],
    'On construit le premier système avec la technologie déjà en place.'
  ),
  q(
    'À quel moment définir les rôles et responsabilités des parties intéressées dans le projet ?',
    ['Dès le début de la mise en œuvre', 'Après l’audit de certification', 'Une fois les mesures déployées'],
    'Les impliquer tôt garantit leur soutien et la prise en compte de leurs besoins.'
  ),
  q(
    'Quelle définition correspond à un projet au sens d’ISO 9000 ?',
    [
      'Un processus unique d’activités coordonnées et maîtrisées, avec un début et une fin, pour atteindre un objectif sous contraintes',
      'Une activité récurrente du SMSI menée chaque année',
      'Le plus petit lot de travail confié à une personne'
    ],
    'Un projet est temporaire et vise un objectif précis avec des contraintes de délais, de coûts et de ressources.'
  ),
  vf(
    'La conduite du projet SMSI et l’exploitation quotidienne du SMSI désignent la même chose.',
    false,
    'Le projet met le SMSI en place ; l’exploitation le fait vivre au quotidien ensuite.'
  ),
  q(
    'Quel document aide la direction à décider d’investir en comparant les conséquences financières de plusieurs options ?',
    [
      'L’analyse de rentabilité (business case)',
      'La déclaration d’applicabilité',
      'Le rapport d’audit interne'
    ],
    'Il répond à la question : que se passe-t-il financièrement si l’on choisit X plutôt que Y ?'
  )
]);

// ---------- Section 5 : l'organisation et son contexte ----------
PC(
  'contexte',
  `
# Repères de la formation : contexte et parties intéressées
- On part de la **mission**, des **valeurs**, des **objectifs** et des **stratégies** pour aligner les objectifs de sécurité sur ceux de l'organisation.
- Objectifs de sécurité : validés au plus haut niveau, **mesurables si possible**, documentés ; ils peuvent évoluer après l'analyse des risques.
- **Contexte interne** : gouvernance, structure, flux d'information, prise de décision, culture, ressources. Les **concurrents** relèvent de l'analyse des parties intéressées et du contexte externe.
- Outils : **SWOT** (forces et faiblesses = interne, opportunités et menaces = externe), **PEST** (politique, économique, social, technologique, parfois environnemental et légal), **cinq forces de Porter** (rivalité, clients, fournisseurs, nouveaux entrants, substituts). Pour l'interne : grille des capacités, 7S de McKinsey, enquête appréciative, compétences clés, analyse de portefeuille.
- **Structures** : divisionnaire, fonctionnelle ou matricielle ; trois niveaux : stratégique, pilotage, opérationnel.
- **Changement climatique** (amendement de 2024) : déterminer s'il est pertinent (4.1) ; les parties intéressées peuvent avoir des exigences climatiques (4.2). S'il n'est pas pertinent, documenter cette décision. Distinguer risques **physiques** (événements météo) et **de transition** (lois, marché, réputation).
- **Partie intéressée** : personne ou organisme qui peut influer sur une décision, ou être (ou se sentir) affecté par elle. Externes : régulateurs, actionnaires, fournisseurs, associations, concurrents, clients, militants. Internes : direction, propriétaires, fonctions support, salariés, professionnels de la sécurité.
- Analyse en six étapes : relations, coalitions, intérêt, pouvoir, **matrice des priorités (pouvoir / intérêt)**, suivi des coalitions.
- **Quatre sources d'exigences** : lois et règlements, normes, marché (contrats et règles implicites), politiques internes. Pour les exigences légales, on s'appuie sur des **juristes**.
`
);
PQ(5, 'Comprendre l’organisation et son contexte', 'contexte', [
  q(
    'Pourquoi étudier la mission, les valeurs et la stratégie de l’entreprise au début du projet ?',
    [
      'Pour aligner les objectifs de sécurité sur ceux de l’organisation',
      'Pour préparer la liste des questions de l’audit interne',
      'Pour dessiner la cartographie complète des processus'
    ],
    'Le SMSI sert la mission de l’organisation : ses objectifs doivent en découler.'
  ),
  q(
    'Que demande la norme pour les objectifs de sécurité de l’information ?',
    [
      'Qu’ils soient mesurables si possible et disponibles sous forme documentée',
      'Qu’ils soient évalués chaque trimestre par un auditeur externe',
      'Qu’ils soient approuvés par chaque partie intéressée'
    ],
    'Article 6.2 : objectifs mesurables si possible, suivis, communiqués, mis à jour et documentés.'
  ),
  q(
    'Qui répond à la définition d’une partie intéressée ?',
    [
      'Toute personne ou organisme qui peut influer sur une décision ou être affecté par elle',
      'Uniquement les clients qui ont signé un contrat',
      'Uniquement les autorités de contrôle'
    ],
    'La notion est large : il suffit même de se sentir affecté.'
  ),
  q(
    'Quel élément ne fait PAS partie de l’analyse du contexte interne ?',
    [
      'Les concurrents du marché',
      'La gouvernance et la structure',
      'Les flux d’information et la prise de décision'
    ],
    'Les concurrents sont étudiés avec les parties intéressées et le contexte externe.'
  ),
  q(
    'Une entreprise de logistique se demande si les épisodes de canicule concernent son SMSI. Que prévoit la norme depuis 2024 ?',
    [
      'Déterminer si le changement climatique est un enjeu pertinent, et documenter la décision',
      'Rien : le climat relève uniquement d’ISO 14001',
      'Obtenir une certification climat avant l’audit ISO 27001'
    ],
    'L’amendement de 2024 ajoute cette question au 4.1 et une note au 4.2.'
  ),
  q(
    'L’équipe projet classe forces et faiblesses internes, opportunités et menaces externes. Quel outil utilise-t-elle ?',
    ['L’analyse SWOT', 'L’analyse PEST', 'Les cinq forces de Porter'],
    'SWOT : interne (forces, faiblesses) et externe (opportunités, menaces).'
  ),
  q(
    'Quel outil étudie les facteurs politiques, économiques, sociaux et technologiques de l’environnement ?',
    ['L’analyse PEST', 'L’analyse SWOT', 'Le modèle 7S de McKinsey'],
    'PEST, parfois étendu en PESTEL avec l’environnement et le légal.'
  ),
  q(
    'Pour repérer les exigences légales applicables à une filiale à l’étranger, qui faut-il associer ?',
    ['Un juriste ou un avocat compétent', 'Uniquement le RSSI', 'L’auditeur de certification'],
    'Un expert sécurité n’est généralement pas qualifié pour analyser des implications juridiques.'
  ),
  tri(
    'Classe chaque exigence selon sa source',
    {
      'Lois et règlements': ['RGPD', 'Directive NIS 2'],
      Marché: ['Clause de sécurité d’un contrat client', 'Délais de livraison attendus par les clients'],
      'Politiques internes': ['Code d’éthique', 'Charte informatique']
    },
    'Quatre sources : lois, normes, marché, politiques internes.'
  ),
  q(
    'Dans une matrice pouvoir / intérêt, quelles parties intéressées faut-il gérer de près ?',
    [
      'Celles qui ont à la fois beaucoup de pouvoir et beaucoup d’intérêt',
      'Celles qui ont peu de pouvoir et peu d’intérêt',
      'Uniquement les parties internes'
    ],
    'La matrice sert à prioriser les efforts vers les acteurs les plus influents et les plus concernés.'
  )
]);

// ---------- Section 6 : domaine d'application ----------
PC(
  'contexte',
  `
# Repères de la formation : délimiter le domaine d'application
- Au minimum : **documenter** le domaine d'application, **définir les limites**, **justifier** les exclusions.
- Exclure ce qui n'apporte rien aux parties intéressées. Contre-exemple : une banque qui ne certifie que son centre de formation n'apporte rien à ses clients et risque de les tromper.
- L'étendue du domaine est le **premier facteur** de l'effort à fournir ; certifier une division clé coûte moins que tout le groupe.
- Tenir compte des **fonctions externalisées** et des **interfaces et dépendances** avec d'autres organismes (8.1, 4.3 c).
- **Trois limites** : organisationnelles, du système d'information, physiques.
|Limite|On la définit avec…|
|Organisationnelle|unités (services, filiales), structures et responsabilités des dirigeants, processus métier ; méthode efficace : les **responsabilités des décideurs et leurs domaines d'influence**|
|Système d'information|réseaux, systèmes d'exploitation, applications, bases de données, processus qui transportent l'information, équipements télécoms|
|Physique|bâtiments, salles, et parfois aussi simple qu'une prise murale, un port de commutateur ou un pare-feu|
- Deux façons de tracer une limite : l'**approche réaliste** reprend la limite que les **utilisateurs** emploient eux-mêmes ; l'**approche commune** laisse le responsable du programme choisir celle qui sert ses objectifs d'analyse.
- Méthodes pratiques pour les limites organisationnelles : **géographiques** (le site) et **temporelles** (gestion du temps et applications de bureau).
- Organisation décentralisée : parfois un SMSI par division ; centralisée : un SMSI piloté depuis le siège.
- Modifier le domaine : demande justifiée, approuvée en **revue de direction**, et validée par l'organisme de certification si l'entreprise est certifiée.
`
);
PQ(6, 'Domaine d’application du SMSI', 'contexte', [
  q(
    'Lors de la définition du domaine d’application, que faut-il faire des activités confiées à un prestataire ?',
    [
      'Les prendre en compte, avec leurs interfaces et dépendances',
      'Les ignorer puisqu’elles sont sous la responsabilité du prestataire',
      'Les intégrer automatiquement au certificat du prestataire'
    ],
    'Les fonctions externalisées et les interfaces avec d’autres organismes font partie de la réflexion (4.3).'
  ),
  q(
    'Quelles sont les trois limites du domaine d’application présentées en formation ?',
    [
      'Organisationnelles, du système d’information et physiques',
      'Juridiques, financières et techniques',
      'Stratégiques, tactiques et opérationnelles'
    ],
    'On délimite l’organisation, le SI et les lieux.'
  ),
  q(
    'Le chef de projet analyse ce qui relève du directeur financier pour tracer le périmètre du service financier. Quelles limites définit-il ?',
    ['Les limites organisationnelles', 'Les limites physiques', 'Les limites du système d’information'],
    'Les responsabilités des décideurs et leurs domaines d’influence servent à fixer les limites organisationnelles.'
  ),
  q(
    'L’équipe reprend les frontières que les utilisateurs utilisent eux-mêmes au quotidien. Quelle approche suit-elle ?',
    ['L’approche réaliste', 'L’approche commune', 'L’approche systémique'],
    'Dans l’approche commune, c’est le responsable du programme qui choisit la limite selon ses objectifs.'
  ),
  q(
    'Qu’entend-on par limites temporelles ?',
    [
      'La gestion du temps et les applications de bureau',
      'Les horaires d’ouverture des locaux',
      'La durée de validité du certificat'
    ],
    'Avec les limites géographiques (le site), c’est une méthode pratique pour les limites organisationnelles.'
  ),
  q(
    'Sous quelle forme le domaine d’application doit-il exister ?',
    [
      'Sous forme d’information documentée',
      'Sous forme d’information confidentielle réservée à la direction',
      'Uniquement à l’oral, lors du lancement'
    ],
    'Article 4.3 : le domaine d’application est disponible sous forme documentée.'
  ),
  q(
    'L’entreprise certifiée veut ajouter un nouveau site à son périmètre. Quelle démarche est recommandée ?',
    [
      'Justifier la demande, la faire approuver en revue de direction et en informer l’organisme de certification',
      'Ajouter le site immédiatement, la certification suit automatiquement',
      'Laisser le chef de projet décider seul et documenter après coup'
    ],
    'Une demande de changement justifiée, approuvée en revue de direction, éventuellement validée par l’OC.'
  ),
  q(
    'Une banque ne veut certifier que son centre de formation interne. Quel est le problème ?',
    [
      'Ce périmètre n’apporte aucune valeur aux clients et peut les induire en erreur',
      'Un centre de formation ne peut pas avoir de SMSI',
      'La norme impose de certifier toute l’organisation'
    ],
    'On ne doit pas exclure ce qui compte pour les parties intéressées.'
  ),
  tri(
    'À quelle limite rattacher chaque élément ?',
    {
      Organisationnelle: ['Le service comptable', 'Le processus des ventes'],
      'Système d’information': ['L’ERP et sa base de données', 'Le réseau Wi-Fi interne'],
      Physique: ['Le bâtiment B du siège', 'La salle serveur du 2e étage']
    },
    'Qui, quels systèmes, quels lieux.'
  ),
  vf(
    'Une application de gestion des comptes clients peut être exclue du périmètre alors que le service client, qui l’utilise, est inclus.',
    false,
    'Les systèmes qui supportent un processus inclus doivent être inclus aussi, avec leurs entrées et sorties.'
  )
]);
