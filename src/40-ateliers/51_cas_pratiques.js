/**
 * Atelier « Cas pratiques à rédiger »
 *
 * Les exercices et devoirs du type de ceux de la formation, reformulés autour d'une entreprise fictive (Trottinéo),
 * plus quelques cas supplémentaires. On rédige sa réponse, puis on la compare au corrigé type et on coche les points
 * clés qu'on avait bien traités : le score est la part des points couverts.
 */

if (!IC.pen) IC.pen = '<path d="M4 20h4L19 9l-4-4L4 16z"/><path d="M14 6l4 4"/>';

const CP_CTX = `Trottinéo loue des trottinettes électriques en libre-service dans six villes. Les clients s'inscrivent et paient dans l'application mobile ; les données d'identité, les trajets et les moyens de paiement sont stockés chez un hébergeur cloud, et l'historique des locations est inscrit dans une blockchain privée gérée par l'équipe de développement. Quarante personnes travaillent au siège (développement, support client, marketing, finance), cent vingt techniciens rechargent et réparent les engins sur le terrain. Ces derniers mois : un ancien développeur a encore pu se connecter, un serveur de développement est tombé après une commande erronée, la version bêta de l'application a été perdue avec des disques défaillants, et un technicien a photographié avec son téléphone personnel l'écran d'un client pour « dépanner plus vite ». Seule l'équipe de développement a suivi une sensibilisation à la sécurité. La direction lance un SMSI conforme à ISO/IEC 27001 et veut un premier périmètre utile aux clients mais limité.`;

// { id, t, lvl (0-3), q : consigne, pts : points clés attendus, r : corrigé type (markdown du cours) }
const CP = [
  {
    id: 'cp1',
    t: 'Pourquoi un SMSI chez Trottinéo ?',
    lvl: 0,
    q: 'À partir des événements récents, cite les principaux bénéfices que Trottinéo peut attendre d’un SMSI conforme à ISO/IEC 27001.',
    pts: [
      'Réduire les risques révélés par les incidents (accès, pannes, pertes de données)',
      'Protéger les données des clients et faciliter la conformité au RGPD',
      'Rassurer clients, villes partenaires et investisseurs (confiance, appels d’offres)',
      'Engager la direction et clarifier les rôles et responsabilités',
      'Diffuser une culture de sécurité à tout le personnel, terrain compris',
      'Améliorer en continu grâce aux audits, aux indicateurs et à la revue de direction'
    ],
    r: `- **Moins d'incidents** : l'appréciation des risques aurait repéré le compte de l'ancien développeur, l'absence de sauvegarde de la bêta et l'absence de procédure pour les commandes sensibles.
- **Conformité** : les mesures de 27001 couvrent une grande partie des obligations de sécurité du RGPD (données d'identité, de trajet et de paiement).
- **Confiance** : un certificat reconnu rassure les clients, les villes qui délivrent les autorisations d'exploitation et les investisseurs.
- **Gouvernance** : la direction fixe la politique, les objectifs et donne les moyens ; les rôles sont clairs.
- **Culture** : sensibiliser tout le monde, pas seulement les développeurs.
- **Amélioration continue** : indicateurs, audits internes, revue de direction.
> Un SMSI réduit les risques à un niveau acceptable ; il ne promet pas le risque zéro.`
  },
  {
    id: 'cp2',
    t: 'Menaces, vulnérabilités et critères touchés',
    lvl: 0,
    q: 'Pour chacun des trois premiers incidents (compte d’un ancien développeur encore actif, serveur arrêté par une commande erronée, bêta perdue avec des disques défaillants), donne la menace, la vulnérabilité, les conséquences et le ou les critères touchés (C, I, D).',
    pts: [
      'Compte actif : menace = accès non autorisé ; vulnérabilité = droits non retirés au départ',
      'Compte actif : confidentialité et intégrité touchées',
      'Commande erronée : menace = erreur humaine ; vulnérabilité = absence de procédure, de contrôle ou de séparation des environnements',
      'Commande erronée : disponibilité touchée',
      'Bêta perdue : menace = panne matérielle ; vulnérabilité = absence de sauvegarde ou de redondance',
      'Bêta perdue : disponibilité (et intégrité) touchées'
    ],
    r: `|Scénario|Menace|Vulnérabilité|Conséquences|Critères|
|Ancien développeur encore connecté|accès non autorisé (délibéré)|retrait des accès non lié au départ RH (5.18, 6.5)|vol ou modification de code et de données, atteinte à l'image|C, I|
|Commande erronée sur le serveur de développement|erreur de manipulation (accidentelle)|pas de procédure documentée (5.37), droits trop larges, pas de contrôle des changements (8.32)|arrêt du développement, retards|D|
|Bêta perdue avec des disques défaillants|panne matérielle (accidentelle)|aucune sauvegarde testée (8.13), pas de redondance (8.14)|perte de travail, retard de lancement|D, I|
> Piège classique : l'absence de sauvegarde n'est pas une menace, c'est la vulnérabilité.`
  },
  {
    id: 'cp3',
    t: 'Plans d’action pour des exigences et des mesures',
    lvl: 1,
    q: 'Propose au moins deux actions pour répondre à chacun de ces points : article 7.2 a) compétences ; article 10.2 a) réagir à une non-conformité ; mesure 8.6 dimensionnement ; mesure 8.7 protection contre les logiciels malveillants ; mesure 5.14 transfert des informations.',
    pts: [
      '7.2 : définir les compétences requises par rôle et évaluer l’écart avec l’existant',
      '7.2 : former, accompagner ou recruter, puis garder les preuves',
      '10.2 : maîtriser et corriger la non-conformité, gérer ses conséquences',
      '8.6 : surveiller l’usage des ressources et prévoir les besoins futurs (alertes de capacité)',
      '8.7 : antimalware à jour sur tous les postes et serveurs, et sensibilisation des utilisateurs',
      '5.14 : règles et moyens sécurisés de transfert (chiffrement, accords de transfert)'
    ],
    r: `- **7.2 a)** : établir une matrice des compétences par rôle (développeur, support, technicien) ; mesurer l'écart entre l'actuel et le requis ; planifier formations, tutorat ou recrutements ; conserver attestations et évaluations.
- **10.2 a)** : réagir vite (corriger, limiter les effets), consigner la non-conformité dans un registre, prévenir les personnes concernées, puis lancer l'analyse des causes.
- **8.6** : superviser processeurs, stockage et réseau ; fixer des seuils d'alerte ; anticiper les pics (été, événements) dans un plan de capacité.
- **8.7** : antimalware géré centralement et à jour, blocage des pièces jointes à risque, contrôle des applications, sensibilisation à l'hameçonnage.
- **5.14** : politique de transfert (e-mail, partage, API), chiffrement en transit, accords avec les partenaires, interdiction des messageries personnelles pour les données clients.`
  },
  {
    id: 'cp4',
    t: 'Indicateurs de performance',
    lvl: 1,
    q: 'Propose deux indicateurs pour chacun de ces points : article 10.2 non-conformités et actions correctives ; article 5.3 rôles et responsabilités ; mesure 5.9 inventaire des actifs ; mesure 5.17 informations d’authentification.',
    pts: [
      '10.2 : délai moyen de clôture des actions correctives',
      '10.2 : taux de non-conformités récurrentes (actions efficaces)',
      '5.3 : % de rôles SMSI attribués et formalisés (fiches de poste)',
      '5.9 : % d’actifs inventoriés avec un propriétaire désigné',
      '5.17 : % de comptes protégés par une authentification forte',
      'Indicateurs chiffrés, avec une cible et une fréquence'
    ],
    r: `|Point|Indicateur 1|Indicateur 2|
|10.2|délai moyen de clôture des actions correctives|% de non-conformités qui réapparaissent dans les 12 mois|
|5.3|% de rôles du SMSI attribués par écrit|% de salariés qui connaissent leurs responsabilités (quiz)|
|5.9|% d'actifs inventoriés avec un propriétaire|nombre d'écarts entre l'inventaire et un contrôle terrain|
|5.17|% de comptes avec authentification multifacteur|nombre de mots de passe par défaut détectés|
> Un bon indicateur a une définition, une source, une fréquence, une cible et un responsable.`
  },
  {
    id: 'cp5',
    t: 'Classer des mesures (fonction et type)',
    lvl: 0,
    q: 'Pour chaque mesure, indique sa fonction (préventive, détective, corrective) et son type (administrative, technique, managériale, légale) : séparation des rôles de sécurité ; vérification des candidats avant l’embauche ; journalisation des activités des utilisateurs ; enquête sur un incident ; prise en compte de la législation applicable.',
    pts: [
      'Séparation des rôles : préventive, administrative',
      'Vérification des candidats : préventive, administrative',
      'Journalisation : détective, technique',
      'Enquête sur incident : corrective, administrative ou managériale',
      'Législation : préventive, légale'
    ],
    r: `|Mesure|Fonction|Type|
|Séparation des rôles|préventive|administrative|
|Vérification des candidats|préventive|administrative|
|Journalisation des activités|détective|technique|
|Enquête sur un incident|corrective|administrative (managériale selon qui la conduit)|
|Prise en compte de la législation|préventive|légale|
> La formation précise qu'il n'est pas obligatoire de classer ses mesures : c'est un outil pour comprendre.`
  },
  {
    id: 'cp6',
    t: 'Exigences, actifs et processus',
    lvl: 0,
    q: 'Cite au moins deux exigences de conformité, trois actifs informationnels critiques et trois processus métier de Trottinéo.',
    pts: [
      'Exigence : RGPD (données des clients)',
      'Exigence : exigences de paiement par carte (PCI DSS) ou contrats avec les villes',
      'Actifs : base clients, données de paiement, code source de l’application ou historique des trajets',
      'Processus : inscription et paiement, location et suivi des trajets, maintenance et recharge'
    ],
    r: `- **Exigences** : RGPD ; PCI DSS si les données de carte transitent par Trottinéo ; conventions d'occupation de l'espace public avec les villes ; contrats avec l'hébergeur et le prestataire de paiement.
- **Actifs informationnels** : base des comptes clients, données de paiement, historique des locations (blockchain), code source de l'application, données de géolocalisation des engins.
- **Processus métier** : inscription et vérification d'identité, location et facturation, maintenance et recharge sur le terrain, support client, développement et mise en production.`
  },
  {
    id: 'cp7',
    t: 'Domaine d’application et limites',
    lvl: 2,
    q: 'Rédige le domaine d’application du premier SMSI de Trottinéo, justifie-le, puis décris ses limites organisationnelles, du système d’information et physiques. La direction veut un périmètre utile aux clients, mais limité.',
    pts: [
      'Périmètre centré sur le service aux clients : application, inscription, paiement, location',
      'Justification : là où sont les données clients et la valeur perçue par les clients',
      'Limites organisationnelles : développement, exploitation, support client ; hors marketing ou finance par exemple',
      'Limites SI : application, API, base clients, blockchain, hébergement cloud',
      'Limites physiques : siège ; interface avec l’hébergeur traitée par contrat',
      'Exclusions justifiées et interfaces avec les prestataires identifiées'
    ],
    r: `**Domaine d'application** : « La conception, l'exploitation et le support de la plateforme de location en libre-service (application mobile, inscription, paiement, suivi des locations), réalisés depuis le siège de Lyon. »
- **Justification** : c'est là que se trouvent les données des clients et ce qui compte pour eux ; un périmètre resserré permet une première certification plus rapide.
- **Limites organisationnelles** : équipes développement, exploitation et support client ; marketing et finance exclus dans un premier temps (pas d'accès aux données clients au-delà de rapports anonymisés).
- **Limites du SI** : application et API, base clients, blockchain des locations, environnement cloud de production ; la paie et le site vitrine sont exclus.
- **Limites physiques** : bureaux du siège ; les centres de données de l'hébergeur sont une **interface** maîtrisée par contrat et par les mesures fournisseurs (5.19 à 5.23).
> Exclure le cœur du service pour aller plus vite n'apporterait aucune valeur aux clients.`
  },
  {
    id: 'cp8',
    t: 'Maturité de l’accès aux données de la blockchain',
    lvl: 2,
    q: 'Les développeurs partagent un compte administrateur unique pour lire et corriger l’historique des locations dans la blockchain ; aucune règle écrite n’existe et chacun fait « comme il a appris ». Évalue le niveau de maturité de ce processus et propose des améliorations pour satisfaire la mesure 5.15 Contrôle d’accès.',
    pts: [
      'Niveau évalué : 1 Initial (pratiques sans procédure standard)',
      'Rédiger une politique thématique de contrôle d’accès (besoin d’en connaître, moindre privilège)',
      'Supprimer le compte partagé : comptes nominatifs et droits attribués par rôle',
      'Authentification forte et journalisation des accès',
      'Revue périodique des droits et retrait au départ',
      'Former les développeurs à la procédure pour viser le niveau 3'
    ],
    r: `- **Niveau actuel : 1 Initial.** Il existe une pratique, mais aucune procédure standard ni formation ; le compte partagé empêche toute traçabilité.
- **Pour satisfaire 5.15** : politique de contrôle d'accès approuvée (besoin d'en connaître, moindre privilège) ; comptes nominatifs ; profils par rôle (lecture pour le support, écriture limitée et validée pour les corrections) ; authentification multifacteur ; journalisation et revue des journaux ; revue trimestrielle des droits ; retrait à la sortie.
- **Trajectoire** : procédures documentées et formation (niveau 3 Défini), puis indicateurs et contrôles réguliers (niveau 4 Géré quantitativement).`
  },
  {
    id: 'cp9',
    t: 'Politique d’usage des smartphones',
    lvl: 2,
    q: 'Après l’incident de la photo prise par un technicien, rédige les grandes lignes d’une politique d’usage des smartphones et appareils mobiles : introduction, objectif, domaine d’application, principes, responsabilités, résultats attendus, sanctions, politiques connexes.',
    pts: [
      'Objectif : protéger les informations accessibles ou stockées sur les appareils mobiles',
      'Domaine : tous les salariés et prestataires, appareils professionnels et personnels',
      'Principes : pas de photo ou de copie de données clients, appareil verrouillé et chiffré, gestion de flotte, perte signalée',
      'Responsabilités : direction, RSSI, managers, utilisateurs',
      'Sanctions graduées selon le processus disciplinaire',
      'Politiques connexes : contrôle d’accès, classification, télétravail, gestion des incidents'
    ],
    r: `- **Introduction** : les appareils mobiles donnent accès aux données des clients ; un incident récent montre le besoin de règles claires.
- **Objectif** : protéger la confidentialité et l'intégrité des informations consultées ou stockées sur les appareils mobiles.
- **Domaine d'application** : tous les salariés et prestataires ; smartphones et tablettes professionnels ou personnels utilisés pour le travail.
- **Principes** : aucune photo ou copie d'écran de données clients ; verrouillage automatique et chiffrement ; appareils professionnels gérés par un outil de gestion de flotte ; applications installées depuis les magasins officiels ; perte ou vol signalé immédiatement ; données professionnelles séparées sur les appareils personnels.
- **Responsabilités** : la direction approuve ; le RSSI tient la politique à jour ; les managers la font appliquer ; chaque utilisateur la respecte.
- **Principaux résultats** : moins de fuites et d'incidents liés aux mobiles, appareils conformes.
- **Sanctions** : selon le processus disciplinaire (6.4), proportionnées à la gravité.
- **Politiques connexes** : contrôle d'accès, classification, travail à distance, gestion des incidents.
> Une politique dit pourquoi et quoi ; le paramétrage de l'outil de gestion de flotte va dans une procédure.`
  },
  {
    id: 'cp10',
    t: 'Quatre options de traitement d’un risque',
    lvl: 2,
    q: 'L’appréciation montre que 0,5 % des paiements par carte (sur 10 millions d’euros de chiffre d’affaires) sont exposés à un accès non autorisé. Propose les quatre options de traitement et les activités associées.',
    pts: [
      'Éviter : ne plus traiter ou stocker les données de carte (arrêter l’activité porteuse du risque)',
      'Modifier : chiffrement, tokenisation, authentification forte, tests d’intrusion',
      'Partager : externaliser le paiement à un prestataire certifié, cyberassurance',
      'Conserver : accepter le risque résiduel s’il respecte les critères, avec décision du propriétaire',
      'Choix selon le coût et le bénéfice, documenté dans le plan de traitement'
    ],
    r: `- **Exposition** : 0,5 % de 10 M€ = **50 000 €** de transactions concernées.
- **Éviter** : ne plus manipuler de données de carte du tout (paiement uniquement par un tiers ou par d'autres moyens).
- **Modifier** : tokenisation, chiffrement de bout en bout, authentification forte du client, correction des failles, tests d'intrusion réguliers, surveillance des transactions.
- **Partager** : confier tout le paiement à un prestataire conforme PCI DSS ; souscrire une cyberassurance.
- **Conserver** : si le risque résiduel reste sous les critères d'acceptation, le propriétaire du risque l'accepte par écrit et on le surveille.
> En pratique on combine souvent : partager (prestataire) et modifier (tokenisation), puis accepter le résiduel.`
  },
  {
    id: 'cp11',
    t: 'Surveiller et revoir la gestion des risques',
    lvl: 1,
    q: 'Explique pourquoi Trottinéo doit surveiller et revoir son processus de gestion des risques, et cite trois risques si elle ne le fait pas.',
    pts: [
      'Les risques évoluent : nouvelles villes, nouvelles fonctions, nouvelles menaces, nouvelles lois',
      'Vérifier que les mesures restent efficaces et que les critères restent adaptés',
      'Risque 1 : nouvelles vulnérabilités non traitées (ex. nouvelle version de l’application)',
      'Risque 2 : non-conformité à une nouvelle exigence légale ou contractuelle',
      'Risque 3 : mesures devenues inefficaces, incidents répétés, perte de confiance des clients'
    ],
    r: `- Les risques ne sont pas figés : ouverture de nouvelles villes, nouveaux prestataires, nouvelles menaces, nouvelles lois. La norme demande une appréciation à intervalles planifiés et lors de changements importants (8.2).
- La surveillance vérifie aussi que les mesures restent efficaces et que les critères d'acceptation reflètent toujours la volonté de la direction.
- **Sans surveillance** : une faille d'une nouvelle version de l'application n'est pas traitée ; une nouvelle obligation (par exemple liée à une ville ou à NIS 2) est ignorée ; des mesures dépassées laissent revenir les incidents et la confiance des clients chute.`
  },
  {
    id: 'cp12',
    t: 'Documents pour la mesure 5.29',
    lvl: 1,
    q: 'Cite au moins trois documents à produire pour la mesure 5.29 Sécurité de l’information pendant une perturbation.',
    pts: [
      'Plan de continuité ou de reprise intégrant les exigences de sécurité',
      'Analyse d’impact (BIA) et exigences de sécurité en mode dégradé',
      'Procédures de crise : rôles, contacts, communication',
      'Comptes rendus de tests et d’exercices'
    ],
    r: `- Plan de continuité d'activité et plan de reprise qui précisent comment garder la sécurité (accès, chiffrement, journalisation) en mode dégradé.
- Analyse d'impact sur l'activité et exigences de sécurité associées à chaque activité critique.
- Procédure de gestion de crise : cellule, rôles, contacts, messages préparés.
- Comptes rendus d'exercices et de tests, avec les actions d'amélioration.`
  },
  {
    id: 'cp13',
    t: 'Paiements en ligne et en espèces',
    lvl: 2,
    q: 'Trottinéo veut accepter le paiement direct depuis le compte bancaire du client dans l’application, en plus de l’espèce chez des commerçants partenaires. Quelles mesures prévoir pour protéger les informations ?',
    pts: [
      'Prestataire de paiement agréé et conforme, contrat avec clauses de sécurité',
      'Chiffrement des échanges et authentification forte du client',
      'Ne stocker que le minimum (tokens), protection de la vie privée',
      'Tests de sécurité de l’application et gestion des vulnérabilités',
      'Journalisation et détection des fraudes',
      'Côté espèces : procédures pour les commerçants, rapprochement et séparation des tâches'
    ],
    r: `- Passer par un prestataire de paiement agréé ; contrat avec exigences de sécurité (5.19, 5.20).
- Chiffrement des communications, authentification forte du client et des transactions.
- Minimisation : aucun identifiant bancaire stocké en clair, utilisation de jetons (8.11, 5.34).
- Développement sécurisé et tests d'intrusion avant chaque version majeure (8.25 à 8.29), gestion des vulnérabilités (8.8).
- Journalisation et surveillance des transactions anormales (8.15, 8.16).
- Espèces : procédure pour les commerçants partenaires, rapprochements réguliers, séparation entre encaissement et contrôle (5.3).`
  },
  {
    id: 'cp14',
    t: 'Sensibilisation de tout le personnel',
    lvl: 1,
    q: 'Seuls les développeurs ont été sensibilisés. Explique pourquoi former et sensibiliser tout le personnel, et propose des actions pour que le programme soit efficace.',
    pts: [
      'Tout salarié peut être la cible ou la cause d’un incident (techniciens, support, marketing)',
      'Exigences 7.2 et 7.3 de la norme',
      'Messages adaptés à chaque public (terrain, support, siège)',
      'Rappels réguliers, exercices d’hameçonnage, tests de compréhension',
      'Mesurer l’efficacité (Kirkpatrick, indicateurs) et ajuster'
    ],
    r: `- Les incidents viennent souvent des personnes : l'incident de la photo vient d'un technicien, pas d'un développeur. Les articles 7.2 et 7.3 visent toutes les personnes qui travaillent sous le contrôle de l'organisation.
- Actions : programme par public (techniciens : mobile et données clients ; support : hameçonnage et vérification d'identité ; siège : politique, mots de passe, partage de fichiers) ; formats courts et réguliers ; campagnes d'hameçonnage simulées ; quiz ; rappel à l'arrivée et chaque année ; exemples de bons et de mauvais comportements.
- Mesurer : présence, résultats des quiz, taux de clic, incidents liés au facteur humain ; ajuster le programme.`
  },
  {
    id: 'cp15',
    t: 'Constats positifs d’un audit interne',
    lvl: 2,
    q: 'Donne trois constatations d’audit interne qui montreraient que le SMSI de Trottinéo est efficace et conforme.',
    pts: [
      'Constat appuyé sur une preuve vérifiable (enregistrement, échantillon)',
      'Exemple : revues des droits réalisées et tracées, comptes des partants supprimés le jour du départ',
      'Exemple : sauvegardes testées avec succès selon le calendrier',
      'Exemple : objectifs mesurés et suivis en revue de direction, actions correctives clôturées et efficaces',
      'Référence à l’exigence ou à la mesure concernée'
    ],
    r: `- **5.18 / 6.5** : sur 10 départs échantillonnés, tous les comptes ont été désactivés le jour du départ (preuve : tickets et journaux).
- **8.13** : les quatre tests de restauration trimestriels ont réussi et sont consignés.
- **9.1 / 9.3** : les indicateurs du SMSI sont calculés chaque mois et la dernière revue de direction a décidé de trois actions, toutes engagées.
> Une constatation se rattache toujours à un critère et à une preuve vérifiable.`
  },
  {
    id: 'cp16',
    t: 'Préparer la revue de direction',
    lvl: 2,
    q: 'Explique le but de la revue de direction, les éléments à examiner et les étapes pour la préparer.',
    pts: [
      'But : vérifier que le SMSI reste pertinent, adéquat et efficace',
      'Entrées : actions précédentes, changements d’enjeux, performance (NC, mesures, audits, objectifs), retours des parties intéressées, risques, opportunités',
      'Sorties : décisions d’amélioration et de modification du SMSI, ressources',
      'Préparation : collecter et synthétiser les données, ordre du jour, participants, date',
      'Compte rendu documenté avec actions, responsables et délais'
    ],
    r: `- **But** : la direction s'assure que le SMSI reste **pertinent, adéquat et efficace** et décide de ses évolutions (9.3).
- **À examiner** : suite des actions précédentes ; changements d'enjeux internes et externes ; besoins des parties intéressées ; performance (non-conformités et actions correctives, indicateurs, audits, objectifs) ; retours des parties intéressées ; résultats des risques et du plan de traitement ; opportunités d'amélioration.
- **Préparer** : planifier la date et les participants ; collecter et synthétiser les données (tableau de bord) ; envoyer l'ordre du jour et les documents à l'avance ; préparer des propositions de décision.
- **Après** : compte rendu avec décisions, responsables et échéances ; suivi des actions jusqu'à la revue suivante.`
  },
  {
    id: 'cp17',
    t: 'Analyse des causes et plan d’action',
    lvl: 3,
    q: 'L’audit interne relève une non-conformité : trois comptes d’anciens techniciens sont encore actifs. Rédige le plan d’action : correction, analyse des causes, action corrective, vérification de l’efficacité.',
    pts: [
      'Correction immédiate : désactiver les trois comptes et vérifier leurs connexions',
      'Analyse des causes profondes (5 pourquoi, Ishikawa) : pas de lien entre départ RH et informatique',
      'Action corrective : processus de sortie automatisé ou checklist RH-DSI',
      'Responsable et délai pour chaque action',
      'Vérification de l’efficacité : revue des comptes quelques mois plus tard'
    ],
    r: `- **Correction** : désactiver les trois comptes, vérifier les journaux de connexion depuis les départs, changer les secrets partagés éventuels.
- **Causes (5 pourquoi)** : les techniciens partent souvent en fin de saison → les RH ne préviennent pas la DSI → aucune procédure de sortie commune → personne n'en est responsable.
- **Action corrective** : relier le départ RH à la désactivation automatique (ou checklist signée RH + DSI le dernier jour) ; responsable : DRH et DSI ; délai : 2 mois.
- **Vérification** : revue des comptes à 3 et 6 mois ; indicateur « comptes actifs de personnes parties = 0 ».`
  },
  {
    id: 'cp18',
    t: 'Communication de crise',
    lvl: 3,
    q: 'Une fuite de données clients est confirmée un vendredi soir. Décris qui communique, avec qui, quand et comment, en respectant les principes d’une communication efficace.',
    pts: [
      'Porte-parole désignés à l’avance (direction, communication), messages préparés',
      'Autorité de contrôle sous 72 heures si risque pour les personnes',
      'Clients concernés informés si le risque est élevé, avec des conseils clairs',
      'Communication interne pour éviter les rumeurs et les fuites',
      'Principes : transparence sans divulguer d’informations sensibles, clarté, réactivité, crédibilité'
    ],
    r: `- **Qui** : la cellule de crise ; un porte-parole unique désigné à l'avance pour l'externe ; le RSSI pour l'interne et les autorités ; personne d'autre ne s'exprime.
- **Avec qui et quand** : l'autorité de contrôle dans les 72 heures si la fuite présente un risque pour les personnes ; les clients concernés si le risque est élevé ; les partenaires (villes, prestataire de paiement) selon les contrats ; les salariés le plus tôt possible.
- **Comment** : canaux officiels (e-mail, application, site), messages préparés et validés, faits vérifiés, conseils concrets aux clients (changer de mot de passe, vigilance face aux faux messages).
- **Principes** : transparence (sans révéler ce qui aiderait un attaquant), clarté, réactivité, crédibilité, adéquation au public.`
  }
];

function cpHome(back = home) {
  atelHome('cas', back, {
    title: 'Cas pratiques à rédiger',
    c: '#4e342e',
    ic: 'pen',
    intro: `${CP.length} exercices de rédaction comme ceux de la formation, autour d’une entreprise fictive. Écris ta réponse, puis compare-la au corrigé et coche les points que tu avais traités.`,
    extra: `<details class="note"><summary><b>Le cas Trottinéo</b> (à lire avant de commencer)</summary><p>${esc(CP_CTX)}</p></details>`,
    list: CP,
    open: cpOpen
  });
}
function cpOpen(c, back) {
  const st = S.cpTxt || (S.cpTxt = {});
  app.innerHTML = `<div class="wrap player" style="--c:#4e342e">
 <div class="phead"><button class="x" id="quit" aria-label="Fermer">${ic('x')}</button><div class="alt"><b>Cas pratique · ${LVL[c.lvl]}</b><small>${esc(c.t)}</small></div></div>
 <details class="note"><summary><b>Rappel du cas Trottinéo</b></summary><p>${esc(CP_CTX)}</p></details>
 <section class="card"><div class="kind">${ic('pen')} Consigne</div><p style="font-size:19px;font-weight:700">${esc(c.q)}</p>
 <textarea id="cpt" rows="9" style="width:100%;font-size:16px;font-family:inherit" placeholder="Rédige ta réponse ici (elle reste enregistrée sur ton appareil)">${esc(st[c.id] || '')}</textarea>
 <div class="acts"><button class="btn y" id="see">Voir le corrigé</button></div></section>
 <div id="cpr"></div></div>`;
  $('#quit').onclick = () => go(back);
  const ta = $('#cpt');
  ta.oninput = () => {
    st[c.id] = ta.value;
    save();
  };
  $('#see').onclick = () => {
    $('#see').remove();
    $('#cpr').innerHTML =
      `<section class="card"><div class="kind">${ic('check')} Corrigé type</div><div class="cours">${md(c.r)}</div></section>
  <section class="card"><div class="kind">${ic('qcm')} Coche les points que tu avais traités</div>
  <div class="cpts">${c.pts.map((p, i) => `<label class="cpt"><input type="checkbox" data-i="${i}"> <span>${esc(p)}</span></label>`).join('')}</div>
  <div class="acts"><button class="btn y" id="note">Valider mon auto-évaluation</button></div></section><div id="cpres"></div>`;
    $('#note').onclick = () => {
      const n = $$('.cpts input:checked').length,
        sc = (n / c.pts.length) * 100;
      atelSave('cas', c.id, sc);
      atelResult(
        $('#cpres'),
        sc,
        [`${n} point${n > 1 ? 's' : ''} clé${n > 1 ? 's' : ''} sur ${c.pts.length} traités`],
        sc >= 60 ? '' : 'Relis le corrigé, puis reformule les points manquants avec tes propres mots.',
        () => cpOpen(c, back),
        back
      );
    };
    $('#cpr').scrollIntoView({ block: 'start', behavior: 'smooth' });
  };
}
atelReg('cas', {
  n: 'Cas pratiques à rédiger',
  s: `${CP.length} exercices et devoirs avec corrigé type`,
  ic: 'pen',
  mods: ['projet', 'risques', 'traitement', 'leader', 'audit'],
  go: cpHome
});
