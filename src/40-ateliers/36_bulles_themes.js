/**
 * Bulles de mots : les thèmes
 *
 * Banque de familles de mots de l'ISO 27001 Lead Implementer pour le jeu « Bulles de mots ».
 * Chaque thème : n = nom affiché, f = famille (les thèmes d'une même famille se mélangent dans les niveaux
 * difficiles), d = explication montrée dans la correction, w = mots (au moins 4).
 * Un mot n'appartient qu'à un seul thème (vérifié au chargement dans 36b_bulles.js).
 */

const BT = (f, n, d, w) => ({ f, n, d, w });
const BUL_THEMES = [
  // ---------- Fondamentaux ----------
  BT(
    'fond',
    'Les trois propriétés DIC',
    'La sécurité de l’information préserve la confidentialité, l’intégrité et la disponibilité.',
    ['Confidentialité', 'Intégrité', 'Disponibilité', 'DIC', 'CIA']
  ),
  BT(
    'fond',
    'Autres propriétés de sécurité',
    'Au-delà du DIC : prouver qui a fait quoi et que c’est bien lui.',
    ['Authenticité', 'Imputabilité', 'Non-répudiation', 'Traçabilité', 'Fiabilité']
  ),
  BT(
    'fond',
    'Vocabulaire du risque',
    'Le scénario de risque relie une menace, une vulnérabilité et un actif.',
    ['Menace', 'Vulnérabilité', 'Vraisemblance', 'Conséquence', 'Niveau de risque']
  ),
  BT('fond', 'Types de mesures', 'Selon l’effet : empêcher, repérer, réparer.', [
    'Préventive',
    'Détective',
    'Corrective',
    'Dissuasive',
    'Compensatoire'
  ]),
  BT('fond', 'Grands principes', 'Les principes qui guident le choix des mesures.', [
    'Moindre privilège',
    'Besoin d’en connaître',
    'Défense en profondeur',
    'Séparation des tâches',
    'Sécurité par défaut'
  ]),
  BT('fond', 'Niveaux de classification', 'Un schéma courant à quatre niveaux, du moins au plus sensible.', [
    'Public',
    'Interne',
    'Confidentiel',
    'Secret',
    'Diffusion restreinte'
  ]),
  BT('fond', 'Actifs primordiaux', 'Ce qui a la valeur métier : les informations et les processus.', [
    'Fichier clients',
    'Processus de paie',
    'Secrets de fabrication',
    'Données de santé',
    'Plans stratégiques'
  ]),
  BT('fond', 'Actifs supports', 'Ce qui porte les actifs primordiaux.', [
    'Serveur',
    'Ordinateur portable',
    'Réseau local',
    'Locaux',
    'Prestataire'
  ]),
  BT('fond', 'Sources de menace', 'À l’origine des menaces : des personnes ou la nature.', [
    'Cybercriminel',
    'Salarié malveillant',
    'État étranger',
    'Hacktiviste',
    'Catastrophe naturelle'
  ]),
  // ---------- Normes et textes ----------
  BT('norm', 'Normes certifiables', 'Les normes d’exigences, sur lesquelles on peut être certifié.', [
    'ISO/IEC 27001',
    'ISO 22301',
    'ISO 9001',
    'ISO 14001',
    'ISO/IEC 27701'
  ]),
  BT('norm', 'Guides de la famille 27000', 'Des lignes directrices, pas des exigences.', [
    'ISO/IEC 27002',
    'ISO/IEC 27003',
    'ISO/IEC 27004',
    'ISO/IEC 27005',
    'ISO/IEC 27035'
  ]),
  BT(
    'norm',
    'Normes de l’audit et de la certification',
    'Elles encadrent les auditeurs et les organismes de certification.',
    ['ISO 19011', 'ISO/IEC 27007', 'ISO/IEC 17021-1', 'ISO/IEC 27006-1']
  ),
  BT('norm', 'Normes du cloud', 'Des compléments à la 27001 pour les services en nuage.', [
    'ISO/IEC 27017',
    'ISO/IEC 27018',
    'SecNumCloud',
    'Responsabilité partagée'
  ]),
  BT('norm', 'Textes européens', 'Règlements et directives de l’Union européenne.', [
    'RGPD',
    'NIS2',
    'DORA',
    'Cyber Resilience Act',
    'eIDAS'
  ]),
  BT('norm', 'Délais de notification', 'Les délais qui courent dès la prise de connaissance d’un incident.', [
    '24 heures',
    '72 heures',
    'Un mois',
    'Sans délai injustifié'
  ]),
  BT('norm', 'Articles du RGPD', 'Les articles du RGPD les plus utiles en sécurité.', [
    'Article 28',
    'Article 30',
    'Article 32',
    'Article 33',
    'Article 35'
  ]),
  BT('norm', 'Autorités et organismes', 'Ceux qui contrôlent, conseillent ou accréditent.', [
    'CNIL',
    'ANSSI',
    'COFRAC',
    'AFNOR',
    'CERT-FR'
  ]),
  BT('norm', 'Formulations des normes', 'Les mots qui disent si c’est obligatoire ou conseillé.', [
    'Doit',
    'Il convient de',
    'Peut',
    'Exigence',
    'Recommandation'
  ]),
  BT('norm', 'Étapes du PDCA', 'La roue de Deming.', ['Plan', 'Do', 'Check', 'Act', 'Roue de Deming']),
  BT('norm', 'Articles 4 à 10', 'Les titres des articles d’exigences de la structure harmonisée.', [
    'Contexte',
    'Leadership',
    'Planification',
    'Support',
    'Fonctionnement',
    'Amélioration'
  ]),
  BT('norm', 'Thèmes de l’Annexe A', 'Les quatre thèmes de mesures de l’ISO 27001:2022.', [
    'Organisationnelles',
    'Liées aux personnes',
    'Physiques',
    'Technologiques'
  ]),
  BT('norm', 'Données personnelles : les rôles', 'Les acteurs du RGPD.', [
    'Responsable de traitement',
    'Sous-traitant',
    'DPO',
    'Personne concernée',
    'Autorité de contrôle'
  ]),
  BT('norm', 'Principes du RGPD', 'Les principes de l’article 5.', [
    'Minimisation',
    'Limitation des finalités',
    'Exactitude',
    'Limitation de conservation',
    'Licéité'
  ]),
  // ---------- Risques ----------
  BT('risk', 'Étapes de l’appréciation', 'L’appréciation des risques en trois temps.', [
    'Identification',
    'Analyse',
    'Évaluation',
    'Appréciation'
  ]),
  BT('risk', 'Options de traitement', 'Les quatre options de l’ISO 27005.', [
    'Réduire',
    'Maintenir',
    'Éviter',
    'Partager'
  ]),
  BT('risk', 'Méthodes d’analyse de risques', 'Des méthodes compatibles avec l’ISO 27001.', [
    'EBIOS Risk Manager',
    'MEHARI',
    'OCTAVE',
    'ISO 31000',
    'Méthode maison'
  ]),
  BT('risk', 'Calcul quantitatif', 'Le vocabulaire de l’analyse chiffrée.', [
    'ALE',
    'SLE',
    'ARO',
    'ROSI',
    'Facteur d’exposition'
  ]),
  BT('risk', 'Contenu de la DdA', 'Ce que doit contenir la Déclaration d’applicabilité.', [
    'Mesures nécessaires',
    'Justification d’inclusion',
    'État de mise en œuvre',
    'Justification d’exclusion'
  ]),
  BT('risk', 'Le registre des risques', 'Les colonnes d’une ligne du registre.', [
    'Propriétaire du risque',
    'Risque inhérent',
    'Risque résiduel',
    'Date de revue',
    'Décision de traitement'
  ]),
  BT('risk', 'Critères de risque', 'Ce qu’on fixe avant d’apprécier les risques.', [
    'Seuil d’acceptation',
    'Échelle de gravité',
    'Échelle de vraisemblance',
    'Matrice des risques'
  ]),
  BT('risk', 'Couleurs de la matrice', 'Du moins au plus grave.', ['Vert', 'Jaune', 'Orange', 'Rouge']),
  BT(
    'risk',
    'Partager le risque',
    'Confier une part des conséquences à un tiers, jamais la responsabilité.',
    ['Assurance cyber', 'Externalisation', 'Clause contractuelle', 'Franchise']
  ),
  // ---------- Annexe A : organisationnelles ----------
  BT('org', 'Gestion des accès', 'Les mesures 5.15 à 5.18.', [
    'Contrôle d’accès',
    'Gestion des identités',
    'Informations d’authentification',
    'Droits d’accès',
    'Revue des droits'
  ]),
  BT('org', 'Gestion des incidents (5.24 à 5.28)', 'Préparer, évaluer, répondre, apprendre, prouver.', [
    'Préparation',
    'Qualification',
    'Réponse',
    'Retour d’expérience',
    'Collecte des preuves'
  ]),
  BT('org', 'Relation fournisseur', 'Les mesures 5.19 à 5.22.', [
    'Évaluation du fournisseur',
    'Clauses de sécurité',
    'Droit d’audit',
    'Réversibilité',
    'Suivi de la prestation'
  ]),
  BT('org', 'Gestion des actifs', 'Inventaire, usage, restitution, classification.', [
    'Inventaire',
    'Usage acceptable',
    'Restitution',
    'Marquage',
    'Propriétaire de l’actif'
  ]),
  BT('org', 'Renseignement sur les menaces', 'Les trois niveaux de la mesure 5.7.', [
    'Stratégique',
    'Tactique',
    'Opérationnel',
    'IOC'
  ]),
  BT('org', 'Conformité (5.31 à 5.36)', 'Lois, licences, enregistrements, vie privée, revues.', [
    'Exigences légales',
    'Propriété intellectuelle',
    'Protection des enregistrements',
    'Vie privée',
    'Revue indépendante'
  ]),
  BT('org', 'Nouvelles mesures organisationnelles', 'Les mesures du thème 5 apparues en 2022.', [
    '5.7',
    '5.23',
    '5.30'
  ]),
  BT('org', 'Politiques thématiques', 'Elles complètent la politique générale (5.1).', [
    'Politique de sauvegarde',
    'Politique de télétravail',
    'Politique de mots de passe',
    'Politique de classification',
    'Politique de chiffrement'
  ]),
  // ---------- Personnes et physique ----------
  BT('phys', 'Cycle de vie du salarié', 'Avant, pendant et après l’emploi.', [
    'Sélection des candidats',
    'Contrat de travail',
    'Sensibilisation',
    'Processus disciplinaire',
    'Fin de contrat'
  ]),
  BT('phys', 'Contrôle des entrées', 'Mesure 7.2 : savoir qui entre.', [
    'Badge',
    'Registre des visiteurs',
    'Accompagnement',
    'Sas',
    'Tourniquet'
  ]),
  BT('phys', 'Menaces environnementales', 'Mesure 7.5 : ce que la nature et les accidents peuvent faire.', [
    'Incendie',
    'Inondation',
    'Séisme',
    'Foudre',
    'Canicule'
  ]),
  BT('phys', 'Services généraux', 'Mesure 7.11 : ce dont le matériel a besoin pour tourner.', [
    'Onduleur',
    'Groupe électrogène',
    'Climatisation',
    'Double alimentation',
    'Ventilation'
  ]),
  BT('phys', 'Effacer ou détruire', 'Mesure 7.14 : avant de jeter ou de réutiliser.', [
    'Effacement sécurisé',
    'Broyage',
    'Démagnétisation',
    'Effacement cryptographique',
    'Certificat de destruction'
  ]),
  BT('phys', 'Bureau propre et écran vide', 'Mesure 7.7 : ne rien laisser traîner.', [
    'Verrouiller sa session',
    'Ranger ses dossiers',
    'Effacer le tableau blanc',
    'Impression sécurisée',
    'Tiroir fermé'
  ]),
  BT('phys', 'Ingénierie sociale', 'Manipuler une personne pour obtenir un accès.', [
    'Hameçonnage',
    'Talonnage',
    'Fraude au président',
    'Faux support technique',
    'Vishing'
  ]),
  BT('phys', 'Bons réflexes en télétravail', 'Mesure 6.7.', [
    'VPN',
    'Filtre de confidentialité',
    'Wi-Fi domestique sécurisé',
    'Pas de prêt du portable',
    'Discrétion au téléphone'
  ]),
  BT('phys', 'Supports amovibles', 'Mesure 7.10.', [
    'Clé USB',
    'Disque externe',
    'Carte SD',
    'Bande magnétique',
    'DVD'
  ]),
  // ---------- Technologies ----------
  BT('tech', 'Facteurs d’authentification', 'Ce que je sais, ce que je possède, ce que je suis.', [
    'Mot de passe',
    'Code PIN',
    'Clé de sécurité',
    'Empreinte digitale',
    'Reconnaissance faciale'
  ])
];
