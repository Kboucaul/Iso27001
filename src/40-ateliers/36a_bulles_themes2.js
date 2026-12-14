/**
 * Bulles : thèmes ISO 27001 (suite)
 */

BUL_THEMES.push(
  BT('tech', 'Outils de détection', 'Ils repèrent les attaques en cours.', [
    'SIEM',
    'SOC',
    'EDR',
    'Sonde IDS',
    'Honeypot'
  ]),
  BT('tech', 'Protection des données', 'Les nouvelles mesures 8.10 à 8.12.', [
    'Suppression des informations',
    'Masquage',
    'Pseudonymisation',
    'Anonymisation',
    'DLP'
  ]),
  BT('tech', 'Cloisonnement réseau', 'Mesure 8.22 : séparer en zones.', [
    'VLAN',
    'DMZ',
    'Réseau invités',
    'Pare-feu interne',
    'Microsegmentation'
  ]),
  BT('tech', 'Règle de sauvegarde 3-2-1-1-0', 'Copies, supports, hors site, hors ligne, zéro erreur.', [
    'Trois copies',
    'Deux supports',
    'Une copie hors site',
    'Une copie hors ligne',
    'Zéro erreur'
  ]),
  BT('tech', 'Développement sécurisé', 'Mesures 8.25 à 8.31.', [
    'Codage sécurisé',
    'Revue de code',
    'Tests de sécurité',
    'Séparation des environnements',
    'Requête paramétrée'
  ]),
  BT('tech', 'Gestion des changements', 'Mesure 8.32 : les étapes d’un changement maîtrisé.', [
    'Demande de changement',
    'Analyse d’impact',
    'Approbation',
    'Retour arrière',
    'Fenêtre de maintenance'
  ]),
  BT('tech', 'Cryptographie', 'Mesure 8.24 : chiffrer et gérer les clés.', [
    'AES',
    'RSA',
    'TLS',
    'Rotation des clés',
    'HSM'
  ]),
  BT('tech', 'Gestion des vulnérabilités', 'Mesure 8.8 : connaître et corriger.', [
    'CVE',
    'CVSS',
    'Correctif',
    'Scan de vulnérabilités',
    'Test d’intrusion'
  ]),
  BT('tech', 'Journaux et horloges', 'Mesures 8.15 à 8.17.', [
    'Journalisation',
    'NTP',
    'Horodatage',
    'Corrélation',
    'Rétention des journaux'
  ]),
  BT('tech', 'Comptes à privilèges', 'Mesure 8.2.', [
    'Compte administrateur',
    'Bastion',
    'Coffre-fort de mots de passe',
    'Élévation temporaire',
    'Compte nominatif'
  ]),
  BT('tech', 'Nouvelles mesures technologiques', 'Les mesures du thème 8 apparues en 2022.', [
    '8.9',
    '8.10',
    '8.11',
    '8.12',
    '8.16',
    '8.23',
    '8.28'
  ]),
  BT('tech', 'Logiciels malveillants', 'Les familles de logiciels malveillants.', [
    'Rançongiciel',
    'Cheval de Troie',
    'Ver',
    'Logiciel espion',
    'Botnet'
  ]),
  BT('tech', 'Attaques techniques', 'Les grandes familles d’attaques.', [
    'Injection SQL',
    'Déni de service',
    'Force brute',
    'Homme du milieu',
    'Bourrage d’identifiants'
  ]),
  // ---------- Incidents et continuité ----------
  BT('inc', 'Réponse à un rançongiciel', 'Dans l’ordre : confiner, éradiquer, rétablir.', [
    'Isoler',
    'Éradiquer',
    'Restaurer',
    'Réinitialiser les mots de passe',
    'Porter plainte'
  ]),
  BT('inc', 'Sigles de la continuité', 'Les objectifs et les plans.', [
    'BIA',
    'RTO',
    'RPO',
    'PCA',
    'PRA',
    'DMIA'
  ]),
  BT('inc', 'Exercices de crise', 'Pour tester les plans.', [
    'Exercice sur table',
    'Test de bascule',
    'Revue documentaire',
    'Exercice grandeur nature',
    'Test de restauration'
  ]),
  BT('inc', 'Qui prévenir après une fuite', 'Selon les cas et les textes applicables.', [
    'Cellule de crise',
    'Personnes concernées',
    'Assureur',
    'Police ou gendarmerie',
    'Direction générale'
  ]),
  BT('inc', 'Preuves numériques', 'Mesure 5.28.', [
    'Image disque',
    'Copie de la mémoire',
    'Chaîne de traçabilité',
    'Empreinte de hachage',
    'Journal système'
  ]),
  BT('inc', 'Cellule de crise', 'Les rôles autour de la table.', [
    'Directeur de crise',
    'Porte-parole',
    'Responsable technique',
    'Juriste',
    'Secrétaire de crise'
  ]),
  BT('inc', 'Sites de secours', 'Du plus rapide au plus lent à démarrer.', [
    'Site chaud',
    'Site tiède',
    'Site froid',
    'Réplication synchrone'
  ]),
  // ---------- Mesure, audit, certification ----------
  BT('audit', 'Types d’audit', 'Selon qui audite.', [
    'Première partie',
    'Seconde partie',
    'Tierce partie',
    'Audit à blanc'
  ]),
  BT('audit', 'Classement des constats', 'Du plus grave au conforme.', [
    'NC majeure',
    'NC mineure',
    'Observation',
    'Conforme',
    'Piste de progrès'
  ]),
  BT('audit', 'Principes de l’audit', 'Les principes de l’ISO 19011.', [
    'Approche par les risques',
    'Présentation impartiale',
    'Conscience professionnelle',
    'Indépendance',
    'Approche fondée sur la preuve'
  ]),
  BT('audit', 'Déroulé d’un audit', 'De la préparation au suivi.', [
    'Plan d’audit',
    'Réunion d’ouverture',
    'Échantillonnage',
    'Réunion de clôture',
    'Rapport d’audit'
  ]),
  BT('audit', 'Cycle de certification', 'Le cycle de trois ans.', [
    'Étape 1',
    'Étape 2',
    'Audit de surveillance',
    'Audit de renouvellement',
    'Décision de certification'
  ]),
  BT('audit', 'Sorts d’un certificat', 'Ce qui peut arriver à un certificat.', [
    'Délivrance',
    'Maintien',
    'Suspension',
    'Retrait',
    'Extension de périmètre'
  ]),
  BT('audit', 'Éléments d’entrée de la revue', 'Article 9.3.2.', [
    'Actions précédentes',
    'Enjeux modifiés',
    'Retours des parties intéressées',
    'Résultats d’audit',
    'Opportunités d’amélioration'
  ]),
  BT('audit', 'Analyse des causes', 'Méthodes pour trouver la cause racine.', [
    '5 pourquoi',
    'Ishikawa',
    'Pareto',
    'Arbre des causes',
    'Brainstorming'
  ]),
  BT('audit', 'Les 5M d’Ishikawa', 'Les familles de causes.', [
    'Méthode',
    'Main-d’œuvre',
    'Matériel',
    'Milieu',
    'Matière'
  ]),
  BT('audit', 'Indicateurs de SMSI', 'Ce qu’on mesure pour piloter (9.1).', [
    'Taux de clic',
    'Délai de correction',
    'Restaurations réussies',
    'Actions clôturées',
    'Taux de formation'
  ]),
  BT('audit', 'Mesurer un SMSI', 'Les quatre verbes de l’article 9.1.', [
    'Surveiller',
    'Mesurer',
    'Analyser',
    'Évaluer'
  ]),
  // ---------- Projet et organisation ----------
  BT('proj', 'Rôles du projet SMSI', 'Qui porte, qui pilote, qui décide.', [
    'Sponsor',
    'Comité de pilotage',
    'Chef de projet',
    'RSSI',
    'Correspondant métier'
  ]),
  BT('proj', 'Matrice RACI', 'Qui réalise, approuve, est consulté, est informé.', [
    'Responsible',
    'Accountable',
    'Consulted',
    'Informed'
  ]),
  BT('proj', 'Échelle de maturité', 'De 0 à 5, pour l’analyse d’écarts.', [
    'Inexistant',
    'Initial',
    'Géré',
    'Défini',
    'Géré quantitativement',
    'Optimisé'
  ]),
  BT('proj', 'Analyse du contexte', 'Outils pour déterminer les enjeux (4.1).', [
    'PESTEL',
    'SWOT',
    'Enjeu externe',
    'Enjeu interne',
    'Changement climatique'
  ]),
  BT('proj', 'Parties intéressées', 'Ceux qui attendent quelque chose du SMSI (4.2).', [
    'Clients',
    'Actionnaires',
    'Salariés',
    'Fournisseurs',
    'Régulateurs'
  ]),
  BT('proj', 'Pyramide documentaire', 'Du plus général au plus détaillé.', [
    'Politique',
    'Processus',
    'Procédure',
    'Mode opératoire',
    'Enregistrement'
  ]),
  BT('proj', 'Objectif SMART', 'Les qualités d’un bon objectif (6.2).', [
    'Spécifique',
    'Mesurable',
    'Atteignable',
    'Réaliste',
    'Temporel'
  ]),
  BT('proj', 'Informations documentées exigées', 'Des documents que la norme exige explicitement.', [
    'Domaine d’application',
    'Politique de sécurité',
    'Déclaration d’applicabilité',
    'Programme d’audit',
    'Preuves de compétence'
  ]),
  BT('proj', 'Gestion de projet', 'Les outils du chef de projet.', [
    'Diagramme de Gantt',
    'Jalon',
    'Business case',
    'Lettre de mission',
    'Registre des risques projet'
  ]),
  BT('proj', 'Conduite du changement', 'Faire adopter le SMSI.', [
    'Communication',
    'Ambassadeurs',
    'Exemplarité',
    'Formation',
    'Implication des métiers'
  ]),
  // ---------- Culture ----------
  BT('cult', 'Chiffrements historiques', 'Des chiffrements célèbres, du plus ancien au plus récent.', [
    'Scytale',
    'Chiffre de César',
    'Vigenère',
    'Enigma',
    'Masque jetable'
  ]),
  BT('cult', 'Pionniers de la cryptographie', 'Ceux qui ont fait avancer la cryptographie.', [
    'Alan Turing',
    'Claude Shannon',
    'Whitfield Diffie',
    'Auguste Kerckhoffs',
    'Al-Kindi'
  ]),
  BT('cult', 'Attaques célèbres', 'Des attaques qui ont marqué l’histoire.', [
    'WannaCry',
    'NotPetya',
    'Stuxnet',
    'SolarWinds',
    'Mirai'
  ]),
  BT('cult', 'Premiers virus et vers', 'Les ancêtres des logiciels malveillants.', [
    'Creeper',
    'Brain',
    'Ver Morris',
    'ILOVEYOU',
    'Melissa'
  ]),
  BT('cult', 'Mots anglais de la sécurité', 'Le vocabulaire qu’on croise en anglais.', [
    'Threat',
    'Asset',
    'Breach',
    'Patch',
    'Firewall',
    'Backup'
  ])
);
