/**
 * Référentiel ISO/IEC 27001:2022
 *
 * CTRL : les 93 mesures de l'Annexe A (numéro, titre, thème, finalité, nouveauté 2022).
 * CLAUSES : les articles 4 à 10 (exigences). SYM / symSvg : badges utilisés par les jeux
 * « Quel est ce contrôle ? » et « Trouve le bon contrôle ».
 * Titres : formulation française usuelle de la norme ; la version officielle achetée fait foi.
 */

const THEMES = {
  O: ['Organisationnelles', '#2457c5', 37],
  P: ['Liées aux personnes', '#8e24aa', 8],
  Ph: ['Physiques', '#ef6c00', 14],
  T: ['Technologiques', '#00897b', 34]
};
// [numéro, titre, thème, finalité, nouvelle en 2022 ?]
const CTRL_RAW = [
  [
    '5.1',
    "Politiques de sécurité de l'information",
    'O',
    'donner un cadre approuvé par la direction et communiqué'
  ],
  [
    '5.2',
    'Fonctions et responsabilités liées à la sécurité',
    'O',
    'définir et attribuer qui fait quoi en sécurité'
  ],
  ['5.3', 'Séparation des tâches', 'O', 'éviter qu’une seule personne cumule des tâches incompatibles'],
  ['5.4', 'Responsabilités de la direction', 'O', 'exiger que les managers fassent appliquer la sécurité'],
  ['5.5', 'Contacts avec les autorités', 'O', 'savoir qui appeler (CNIL, ANSSI, police) et quand'],
  [
    '5.6',
    "Contacts avec des groupes d'intérêt spécifiques",
    'O',
    'rester en lien avec les clubs, forums et CERT'
  ],
  ['5.7', 'Renseignement sur les menaces', 'O', 'collecter et analyser les informations sur les menaces', 1],
  [
    '5.8',
    'Sécurité de l’information dans la gestion de projet',
    'O',
    'intégrer la sécurité dans chaque projet'
  ],
  [
    '5.9',
    'Inventaire des informations et autres actifs associés',
    'O',
    'tenir un inventaire des actifs avec leurs propriétaires'
  ],
  [
    '5.10',
    'Utilisation correcte des informations et actifs associés',
    'O',
    'fixer les règles d’usage acceptable'
  ],
  ['5.11', 'Restitution des actifs', 'O', 'récupérer le matériel et les données au départ'],
  [
    '5.12',
    'Classification des informations',
    'O',
    'classer selon les besoins de confidentialité, intégrité, disponibilité'
  ],
  ['5.13', 'Marquage des informations', 'O', 'étiqueter les informations selon leur classification'],
  ['5.14', 'Transfert des informations', 'O', 'protéger les échanges internes et externes'],
  ['5.15', "Contrôle d'accès", 'O', 'définir les règles d’accès selon le besoin d’en connaître'],
  ['5.16', 'Gestion des identités', 'O', 'gérer le cycle de vie complet des identités'],
  ['5.17', "Informations d'authentification", 'O', 'attribuer et protéger mots de passe et secrets'],
  ['5.18', "Droits d'accès", 'O', 'attribuer, revoir et retirer les droits d’accès'],
  [
    '5.19',
    'Sécurité dans les relations avec les fournisseurs',
    'O',
    'maîtriser les risques liés aux fournisseurs'
  ],
  [
    '5.20',
    'Sécurité dans les accords avec les fournisseurs',
    'O',
    'mettre les exigences de sécurité dans les contrats'
  ],
  [
    '5.21',
    "Sécurité dans la chaîne d'approvisionnement TIC",
    'O',
    'maîtriser les risques des produits et services TIC'
  ],
  [
    '5.22',
    'Surveillance et gestion des changements des services fournisseurs',
    'O',
    'suivre et revoir la prestation des fournisseurs'
  ],
  [
    '5.23',
    "Sécurité de l'information dans l'utilisation de services en nuage",
    'O',
    'acquérir, utiliser et quitter le cloud en sécurité',
    1
  ],
  [
    '5.24',
    'Planification et préparation de la gestion des incidents',
    'O',
    'préparer rôles, procédures et moyens de réponse'
  ],
  ['5.25', 'Évaluation des événements et prise de décision', 'O', 'décider si un événement est un incident'],
  [
    '5.26',
    'Réponse aux incidents de sécurité de l’information',
    'O',
    'traiter les incidents selon les procédures'
  ],
  ['5.27', 'Tirer des enseignements des incidents', 'O', 'utiliser le retour d’expérience pour s’améliorer'],
  ['5.28', 'Collecte des preuves', 'O', 'recueillir et conserver les preuves de façon fiable'],
  [
    '5.29',
    'Sécurité de l’information durant une perturbation',
    'O',
    'maintenir la sécurité pendant une crise'
  ],
  [
    '5.30',
    'Préparation des TIC pour la continuité d’activité',
    'O',
    'garantir la reprise des TIC selon les objectifs',
    1
  ],
  [
    '5.31',
    'Exigences légales, statutaires, réglementaires et contractuelles',
    'O',
    'identifier et respecter les obligations applicables'
  ],
  ['5.32', 'Droits de propriété intellectuelle', 'O', 'respecter licences et droits d’auteur'],
  [
    '5.33',
    'Protection des enregistrements',
    'O',
    'protéger les enregistrements contre perte et falsification'
  ],
  [
    '5.34',
    'Vie privée et protection des données personnelles',
    'O',
    'respecter les obligations sur les données personnelles'
  ],
  [
    '5.35',
    'Revue indépendante de la sécurité de l’information',
    'O',
    'faire revoir l’approche sécurité à intervalles planifiés'
  ],
  [
    '5.36',
    'Conformité aux politiques, règles et normes',
    'O',
    'vérifier régulièrement le respect des règles internes'
  ],
  ['5.37', "Procédures d'exploitation documentées", 'O', 'documenter les procédures d’exploitation'],
  ['6.1', 'Sélection des candidats', 'P', 'vérifier les antécédents avant l’embauche'],
  [
    '6.2',
    'Termes et conditions du contrat de travail',
    'P',
    'inscrire les responsabilités sécurité dans le contrat'
  ],
  ['6.3', 'Sensibilisation, enseignement et formation', 'P', 'sensibiliser et former le personnel'],
  ['6.4', 'Processus disciplinaire', 'P', 'formaliser les sanctions en cas de violation'],
  [
    '6.5',
    'Responsabilités après la fin ou le changement d’un emploi',
    'P',
    'maintenir les obligations après le départ'
  ],
  [
    '6.6',
    'Accords de confidentialité ou de non-divulgation',
    'P',
    'faire signer des engagements de confidentialité'
  ],
  ['6.7', 'Travail à distance', 'P', 'sécuriser le télétravail'],
  ['6.8', 'Déclaration des événements de sécurité', 'P', 'permettre à chacun de signaler vite un événement'],
  ['7.1', 'Périmètres de sécurité physique', 'Ph', 'définir des zones protégées'],
  ['7.2', 'Les entrées physiques', 'Ph', 'contrôler les accès aux zones sécurisées'],
  ['7.3', 'Sécurisation des bureaux, salles et installations', 'Ph', 'protéger bureaux et locaux techniques'],
  ['7.4', 'Surveillance de la sécurité physique', 'Ph', 'détecter les intrusions (vidéo, alarmes)', 1],
  [
    '7.5',
    'Protection contre les menaces physiques et environnementales',
    'Ph',
    'se protéger du feu, de l’eau, des catastrophes'
  ],
  ['7.6', 'Travail dans les zones sécurisées', 'Ph', 'fixer les règles de travail en zone sécurisée'],
  ['7.7', 'Bureau propre et écran vide', 'Ph', 'ne rien laisser traîner, verrouiller les écrans'],
  ['7.8', 'Emplacement et protection du matériel', 'Ph', 'placer le matériel à l’abri des risques'],
  ['7.9', 'Sécurité des actifs hors des locaux', 'Ph', 'protéger le matériel utilisé à l’extérieur'],
  ['7.10', 'Supports de stockage', 'Ph', 'gérer clés USB, disques, bandes tout au long de leur vie'],
  ['7.11', 'Services généraux', 'Ph', 'protéger contre les coupures d’électricité, de climatisation'],
  ['7.12', 'Sécurité du câblage', 'Ph', 'protéger les câbles d’énergie et de données'],
  ['7.13', 'Maintenance du matériel', 'Ph', 'entretenir le matériel pour garantir sa disponibilité'],
  [
    '7.14',
    'Élimination ou recyclage sécurisé du matériel',
    'Ph',
    'effacer les données avant de jeter ou réutiliser'
  ],
  ['8.1', 'Terminaux des utilisateurs', 'T', 'protéger postes, portables et smartphones'],
  ['8.2', "Droits d'accès privilégiés", 'T', 'restreindre et surveiller les comptes à privilèges'],
  [
    '8.3',
    "Restriction d'accès aux informations",
    'T',
    'limiter l’accès selon la politique de contrôle d’accès'
  ],
  ['8.4', 'Accès au code source', 'T', 'protéger le code source et les outils de développement'],
  ['8.5', 'Authentification sécurisée', 'T', 'mettre en œuvre une authentification robuste (MFA)'],
  ['8.6', 'Dimensionnement', 'T', 'gérer les capacités selon les besoins'],
  ['8.7', 'Protection contre les programmes malveillants', 'T', 'se protéger des logiciels malveillants'],
  ['8.8', 'Gestion des vulnérabilités techniques', 'T', 'connaître et corriger les vulnérabilités'],
  ['8.9', 'Gestion de la configuration', 'T', 'définir, appliquer et surveiller les configurations', 1],
  ['8.10', 'Suppression des informations', 'T', 'supprimer les données qui ne sont plus nécessaires', 1],
  ['8.11', 'Masquage des données', 'T', 'masquer ou pseudonymiser les données sensibles', 1],
  ['8.12', 'Prévention de la fuite de données', 'T', 'détecter et bloquer les fuites de données (DLP)', 1],
  ['8.13', 'Sauvegarde des informations', 'T', 'sauvegarder et tester les restaurations'],
  ['8.14', 'Redondance des moyens de traitement', 'T', 'doubler les équipements pour la disponibilité'],
  ['8.15', 'Journalisation', 'T', 'produire, protéger et analyser les journaux'],
  ['8.16', 'Activités de surveillance', 'T', 'surveiller réseaux et systèmes pour détecter les anomalies', 1],
  ['8.17', 'Synchronisation des horloges', 'T', 'aligner les horloges sur une source de référence'],
  [
    '8.18',
    'Utilisation de programmes utilitaires à privilèges',
    'T',
    'restreindre les outils capables de contourner les contrôles'
  ],
  [
    '8.19',
    'Installation de logiciels sur des systèmes opérationnels',
    'T',
    'maîtriser l’installation de logiciels'
  ],
  ['8.20', 'Sécurité des réseaux', 'T', 'protéger les réseaux et leurs équipements'],
  ['8.21', 'Sécurité des services réseau', 'T', 'définir et surveiller la sécurité des services réseau'],
  ['8.22', 'Cloisonnement des réseaux', 'T', 'séparer les réseaux en zones (segmentation)'],
  ['8.23', 'Filtrage web', 'T', 'bloquer l’accès aux sites malveillants', 1],
  ['8.24', 'Utilisation de la cryptographie', 'T', 'chiffrer et gérer les clés'],
  [
    '8.25',
    'Cycle de vie de développement sécurisé',
    'T',
    'intégrer la sécurité à chaque étape du développement'
  ],
  ['8.26', 'Exigences de sécurité des applications', 'T', 'définir les exigences sécurité des applications'],
  [
    '8.27',
    'Principes d’ingénierie et d’architecture sécurisées',
    'T',
    'concevoir des systèmes sûrs par construction'
  ],
  ['8.28', 'Codage sécurisé', 'T', 'appliquer les bonnes pratiques de programmation', 1],
  [
    '8.29',
    'Tests de sécurité dans le développement et l’acceptation',
    'T',
    'tester la sécurité avant la mise en production'
  ],
  ['8.30', 'Développement externalisé', 'T', 'piloter et contrôler le développement sous-traité'],
  [
    '8.31',
    'Séparation des environnements de développement, test et production',
    'T',
    'isoler dev, test et prod'
  ],
  ['8.32', 'Gestion des changements', 'T', 'maîtriser les changements des systèmes'],
  ['8.33', 'Informations de test', 'T', 'protéger les données utilisées pour les tests'],
  [
    '8.34',
    "Protection des systèmes pendant les tests d'audit",
    'T',
    'planifier les audits techniques sans perturber la production'
  ]
];
const CTRL = CTRL_RAW.map(([id, n, th, but, nw]) => ({ id, n, th, c: THEMES[th][0], but, nw: !!nw }));
// Badges pour les jeux de reconnaissance (remplacent les symboles électriques)
const SYM = CTRL;
const symSvg = (s, cls = '') => {
  const col = THEMES[s.th][1];
  return `<svg class="sym ctl ${cls}" viewBox="0 0 120 80" aria-label="Contrôle ${s.id}"><rect x="6" y="6" width="108" height="68" rx="12" fill="${col}" stroke="#1d2b4f" stroke-width="2.5"/><rect x="6" y="54" width="108" height="20" rx="0" fill="#1d2b4f" opacity=".22"/><text x="60" y="44" text-anchor="middle" font-family="Patrick Hand, cursive" font-size="34" fill="#fff">A.${s.id}</text><text x="60" y="68" text-anchor="middle" font-family="Nunito, sans-serif" font-weight="800" font-size="10" fill="#fff">${s.c.toUpperCase()}</text></svg>`;
};

// Articles 4 à 10 : [numéro, titre, résumé de l'exigence, information documentée exigée]
const CLAUSES = [
  [
    '4.1',
    "Compréhension de l'organisation et de son contexte",
    'déterminer les enjeux externes et internes (y compris le changement climatique depuis l’amendement 2024)',
    ''
  ],
  [
    '4.2',
    'Besoins et attentes des parties intéressées',
    'déterminer les parties intéressées, leurs exigences, et celles que le SMSI traitera',
    ''
  ],
  [
    '4.3',
    'Domaine d’application du SMSI',
    'fixer les limites et l’applicabilité du SMSI, interfaces et dépendances comprises',
    'domaine d’application'
  ],
  [
    '4.4',
    'Système de management de la sécurité de l’information',
    'établir, mettre en œuvre, tenir à jour et améliorer en continu le SMSI et ses processus',
    ''
  ],
  [
    '5.1',
    'Leadership et engagement',
    'la direction démontre son engagement : politique, ressources, intégration aux processus métier',
    ''
  ],
  [
    '5.2',
    'Politique',
    'établir une politique de sécurité adaptée, avec objectifs ou cadre d’objectifs et engagement d’amélioration',
    'politique de sécurité'
  ],
  [
    '5.3',
    'Rôles, responsabilités et autorités',
    'attribuer et communiquer les responsabilités, dont le rapport sur la performance du SMSI',
    ''
  ],
  [
    '6.1.1',
    'Actions face aux risques et opportunités : généralités',
    'déterminer risques et opportunités du SMSI et planifier les actions',
    ''
  ],
  [
    '6.1.2',
    'Appréciation des risques de sécurité de l’information',
    'définir un processus (critères, identification, analyse, évaluation) aux résultats cohérents et comparables',
    'processus d’appréciation des risques'
  ],
  [
    '6.1.3',
    'Traitement des risques de sécurité de l’information',
    'choisir les options, déterminer les mesures, comparer à l’Annexe A, produire la DdA et le plan de traitement',
    'processus de traitement, DdA'
  ],
  [
    '6.2',
    'Objectifs de sécurité et planification',
    'fixer des objectifs mesurables, cohérents avec la politique, et planifier qui, quoi, quand, comment évaluer',
    'objectifs de sécurité'
  ],
  [
    '6.3',
    'Planification des modifications',
    'réaliser les modifications du SMSI de manière planifiée (ajout 2022)',
    ''
  ],
  ['7.1', 'Ressources', 'déterminer et fournir les ressources nécessaires au SMSI', ''],
  [
    '7.2',
    'Compétences',
    'déterminer les compétences, assurer la formation, évaluer l’efficacité des actions',
    'preuves des compétences'
  ],
  [
    '7.3',
    'Sensibilisation',
    'chacun connaît la politique, sa contribution et les conséquences d’un manquement',
    ''
  ],
  ['7.4', 'Communication', 'déterminer sur quoi, quand, avec qui et comment communiquer', ''],
  [
    '7.5',
    'Informations documentées',
    'créer, mettre à jour et maîtriser les documents et enregistrements',
    'informations jugées nécessaires'
  ],
  [
    '8.1',
    'Planification et maîtrise opérationnelles',
    'planifier, mettre en œuvre et maîtriser les processus, y compris externalisés',
    'preuves que les processus se déroulent comme prévu'
  ],
  [
    '8.2',
    'Appréciation des risques (en exploitation)',
    'réaliser l’appréciation à intervalles planifiés et lors de changements importants',
    'résultats des appréciations'
  ],
  [
    '8.3',
    'Traitement des risques (en exploitation)',
    'mettre en œuvre le plan de traitement des risques',
    'résultats du traitement'
  ],
  [
    '9.1',
    'Surveillance, mesure, analyse et évaluation',
    'déterminer quoi mesurer, comment, quand, qui analyse ; évaluer la performance et l’efficacité',
    'résultats de surveillance et de mesure'
  ],
  [
    '9.2',
    'Audit interne',
    'auditer à intervalles planifiés selon un programme, avec des auditeurs objectifs et impartiaux',
    'programme et résultats d’audit'
  ],
  [
    '9.3',
    'Revue de direction',
    'revoir le SMSI à intervalles planifiés avec des éléments d’entrée définis',
    'résultats des revues'
  ],
  [
    '10.1',
    'Amélioration continue',
    'améliorer en continu la pertinence, l’adéquation et l’efficacité du SMSI',
    ''
  ],
  [
    '10.2',
    'Non-conformité et action corrective',
    'réagir, analyser les causes, corriger, vérifier l’efficacité',
    'nature des NC et résultats des actions'
  ]
];
