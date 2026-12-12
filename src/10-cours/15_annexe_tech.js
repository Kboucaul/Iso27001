/**
 * Module : Annexe A, les 34 mesures technologiques 8.1 à 8.34 (domaine 2)
 */

M({
  id: 'atech',
  t: 'Annexe A : les 34 mesures technologiques',
  ic: 'server',
  col: '#00897b',
  ep: 'Domaine 2 · Exigences et mesures',
  gens: ['entropie', 'dispo'],
  cours: `
# 1. Vue d'ensemble
${ctlTable('T')}
> Retiens les blocs : 8.1-8.5 terminaux et accès · 8.6-8.14 exploitation et protection des données · 8.15-8.17 journaux et surveillance · 8.18-8.24 systèmes et réseaux · 8.25-8.34 développement et changements.

# 2. Accès techniques (8.1 à 8.5)
- **8.1 Terminaux** : postes, portables, smartphones : chiffrement du disque, verrouillage automatique, gestion de flotte (MDM), effacement à distance.
- **8.2 Accès privilégiés** : comptes administrateurs **nominatifs**, séparés des comptes du quotidien, attribués au cas par cas, tracés, avec MFA, revus souvent.
- **8.3 Restriction d'accès** : l'application applique techniquement la politique de 5.15.
- **8.4 Code source** : accès en lecture et écriture limité et tracé.
- **8.5 Authentification sécurisée** : **MFA**, verrouillage après échecs, pas d'affichage du mot de passe, protection contre la force brute.
= Entropie d'un mot de passe aléatoire = longueur × log2(taille de l'alphabet)
- Exemple : 12 caractères tirés dans 62 symboles (a-z, A-Z, 0-9) → 12 × 5,95 ≈ 71 bits.

# 3. Exploitation et protection des données (8.6 à 8.14)
- **8.6 Dimensionnement** : surveiller les capacités (disque, CPU, bande passante) et anticiper.
- **8.7 Malwares** : antivirus/EDR, mais aussi sensibilisation et contrôle des installations.
- **8.8 Vulnérabilités techniques** : veille, scans, **correctifs** dans des délais fixés selon la criticité.
- **8.9 Configuration** (nouvelle) : configurations de référence durcies (guides de l'ANSSI, benchmarks CIS), écarts détectés et corrigés.
- **8.10 Suppression** (nouvelle) : supprimer les informations qui ne sont plus nécessaires (durées de conservation, RGPD).
- **8.11 Masquage** (nouvelle) : **pseudonymisation**, anonymisation, masquage partiel (n° de carte ****1234).
- **8.12 Prévention de la fuite de données** (nouvelle) : DLP qui surveille et bloque les envois d'informations sensibles.
- **8.13 Sauvegarde** : selon une politique (quoi, quelle fréquence, combien de temps), copies **hors site** et au moins une **hors ligne** ou **immuable**, **restaurations testées**.
- **8.14 Redondance** : doubler les équipements critiques (alimentations, liens réseau, serveurs en grappe).
> Règle **3-2-1** : 3 copies des données, sur 2 supports différents, dont 1 hors site. Variante 3-2-1-1-0 : + 1 copie hors ligne ou immuable, 0 erreur à la restauration testée.

# 4. Journaux et surveillance (8.15 à 8.17)
- **8.15 Journalisation** : produire, conserver, **protéger** et analyser les journaux (connexions, actions des administrateurs, erreurs). Les administrateurs ne doivent pas pouvoir effacer leurs propres traces.
- **8.16 Activités de surveillance** (nouvelle) : surveiller réseaux, systèmes et applications pour détecter les comportements anormaux (SIEM, SOC).
- **8.17 Synchronisation des horloges** : toutes les horloges sur une source de référence (NTP), sinon impossible de corréler les journaux.

# 5. Systèmes et réseaux (8.18 à 8.24)
- **8.18 Utilitaires à privilèges** : outils capables de contourner les contrôles, réservés et tracés.
- **8.19 Installation de logiciels** : seuls les administrateurs installent, à partir de sources validées.
- **8.20 Sécurité des réseaux**, **8.21 services réseau** (accords de niveau de service, sécurité des fournisseurs réseau), **8.22 cloisonnement** (VLAN, DMZ, réseau invités séparé).
- **8.23 Filtrage web** (nouvelle) : bloquer les sites malveillants ou interdits.
- **8.24 Cryptographie** : politique de chiffrement et **gestion des clés** (génération, stockage, rotation, révocation).

# 6. Développement et changements (8.25 à 8.34)
- **8.25** cycle de développement sécurisé, **8.26** exigences de sécurité des applications, **8.27** architecture sécurisée (défense en profondeur, zero trust).
- **8.28 Codage sécurisé** (nouvelle) : règles de programmation (validation des entrées, requêtes paramétrées contre l'injection SQL, pas de secret dans le code).
- **8.29** tests de sécurité avant la mise en production, **8.30** développement externalisé piloté et contrôlé.
- **8.31** séparer développement, test et production.
- **8.32 Gestion des changements** : demande, analyse d'impact, approbation, test, retour arrière prévu, communication.
- **8.33 Informations de test** : ne pas copier des données de production réelles sans protection (masquage).
- **8.34** tests d'audit planifiés pour ne pas perturber la production.
! Copier la base clients de production dans l'environnement de test sans la masquer viole 8.33 (et souvent le RGPD).
`,
  gloss: [
    ['MFA', 'Authentification multifacteur : au moins deux facteurs différents'],
    ['Compte à privilèges', 'Compte d’administration capable de modifier les systèmes'],
    ['EDR', 'Outil de détection et de réponse sur les terminaux'],
    ['Correctif', 'Mise à jour qui corrige une vulnérabilité'],
    ['Durcissement', 'Réduction de la surface d’attaque par une configuration sûre'],
    ['Pseudonymisation', 'Remplacement des identifiants directs par un pseudonyme réversible avec une clé'],
    ['Anonymisation', 'Traitement irréversible qui empêche toute réidentification'],
    ['DLP', 'Prévention de la fuite de données (8.12)'],
    ['Règle 3-2-1', '3 copies, 2 supports, 1 hors site'],
    ['Sauvegarde immuable', 'Copie qui ne peut être ni modifiée ni supprimée pendant sa durée de rétention'],
    ['SIEM', 'Outil qui centralise et corrèle les journaux pour détecter les incidents'],
    ['SOC', 'Centre opérationnel de sécurité qui surveille en continu'],
    ['NTP', 'Protocole de synchronisation des horloges'],
    ['Cloisonnement', 'Séparation du réseau en zones (VLAN, DMZ)'],
    ['DMZ', 'Zone démilitarisée : réseau tampon entre Internet et le réseau interne'],
    ['VPN', 'Tunnel chiffré pour accéder au réseau à distance'],
    [
      'Gestion des clés',
      'Génération, stockage, distribution, rotation et révocation des clés cryptographiques'
    ],
    ['Injection SQL', 'Attaque qui insère du code SQL dans une entrée mal validée'],
    ['Requête paramétrée', 'Requête qui sépare le code SQL des données saisies'],
    ['Environnement de production', 'Systèmes réellement utilisés par le métier'],
    ['Retour arrière', 'Procédure pour revenir à l’état précédent si un changement échoue'],
    ['Entropie', 'Mesure en bits de l’imprévisibilité d’un secret'],
    ['Zero trust', 'Modèle où aucun accès n’est accordé par défaut, même en interne'],
    ['MDM', 'Gestion centralisée des terminaux mobiles']
  ],
  ex: [
    q(
      'Un administrateur utilise son compte « admin » pour lire ses courriels. Quelle mesure est mal appliquée ?',
      ['8.2 Droits d’accès privilégiés', '8.5 Authentification sécurisée', '8.19 Installation de logiciels'],
      'Les comptes à privilèges sont réservés aux tâches d’administration ; on utilise un compte standard pour le reste.'
    ),
    q(
      'Les développeurs copient la base clients réelle dans l’environnement de test, sans la masquer. Quelle mesure est violée ?',
      ['8.33 Informations de test', '8.31 Séparation des environnements', '8.4 Accès au code source'],
      'Les données de test doivent être choisies et protégées ; les données réelles doivent être masquées.'
    ),
    q(
      'Les journaux de trois serveurs ont 7 minutes d’écart : impossible de reconstituer l’attaque. Quelle mesure manque ?',
      ['8.17 Synchronisation des horloges', '8.15 Journalisation', '8.6 Dimensionnement'],
      'Sans horloge commune (NTP), on ne peut pas corréler les événements.'
    ),
    q(
      'Un outil bloque l’envoi par courriel d’un fichier contenant 500 numéros de sécurité sociale. Quelle mesure ?',
      ['8.12 Prévention de la fuite de données', '8.23 Filtrage web', '8.7 Protection contre les malwares'],
      'C’est la DLP, nouvelle mesure 8.12.'
    ),
    q(
      'Le serveur web est placé dans une zone séparée du réseau interne, avec un pare-feu entre les deux. Quelle mesure ?',
      ['8.22 Cloisonnement des réseaux', '8.21 Sécurité des services réseau', '8.14 Redondance'],
      'DMZ et VLAN : cloisonnement (segmentation).'
    ),
    q(
      'Pour respecter 8.13, que faut-il faire en plus de sauvegarder ?',
      [
        'Tester régulièrement les restaurations',
        'Garder toutes les copies sur le même serveur',
        'Supprimer les anciennes sauvegardes chaque jour'
      ],
      'Une sauvegarde jamais restaurée est une hypothèse, pas une garantie.'
    ),
    q(
      'Que signifie la règle de sauvegarde 3-2-1 ?',
      [
        '3 copies, sur 2 supports différents, dont 1 hors site',
        '3 sauvegardes par jour, 2 par nuit, 1 par semaine',
        '3 serveurs, 2 pare-feu, 1 antivirus'
      ],
      '3 copies des données, 2 types de supports, 1 copie hors site. On y ajoute souvent 1 copie hors ligne ou immuable.'
    ),
    q(
      'Les numéros de carte bancaire s’affichent « **** **** **** 4821 » pour le service client. Quelle mesure ?',
      ['8.11 Masquage des données', '8.24 Cryptographie', '8.10 Suppression des informations'],
      'On cache une partie de la donnée selon le besoin d’en connaître : masquage.'
    ),
    q(
      'Quelle différence entre pseudonymisation et anonymisation ?',
      [
        'La pseudonymisation est réversible avec une information supplémentaire ; l’anonymisation est irréversible',
        'Ce sont deux mots pour la même chose',
        'L’anonymisation est réversible, la pseudonymisation non'
      ],
      'Des données pseudonymisées restent des données personnelles au sens du RGPD ; des données vraiment anonymes, non.'
    ),
    q(
      'Un correctif critique est publié pour le VPN exposé sur Internet. Quelle mesure demande de l’appliquer rapidement ?',
      [
        '8.8 Gestion des vulnérabilités techniques',
        '8.32 Gestion des changements',
        '8.20 Sécurité des réseaux'
      ],
      '8.8 : connaître et corriger les vulnérabilités dans des délais adaptés à la criticité. Le déploiement passe par 8.32.'
    ),
    q(
      'Les postes sont configurés à partir d’un modèle durci et un outil signale tout écart. Quelle mesure ?',
      ['8.9 Gestion de la configuration', '8.1 Terminaux', '8.19 Installation de logiciels'],
      'Configurations de référence définies, appliquées et surveillées : nouvelle mesure 8.9.'
    ),
    q(
      'Une modification en production est faite un vendredi soir sans validation ni retour arrière prévu. Quelle mesure est ignorée ?',
      ['8.32 Gestion des changements', '8.29 Tests de sécurité', '8.6 Dimensionnement'],
      'Demande, analyse, approbation, test, retour arrière : c’est la gestion des changements.'
    ),
    q(
      'Un mot de passe de 10 caractères tirés au hasard parmi 26 lettres minuscules a une entropie d’environ :',
      ['47 bits', '26 bits', '260 bits'],
      'Entropie = 10 × log2(26) ≈ 10 × 4,7 = 47 bits.'
    ),
    q(
      'Le développeur valide toutes les saisies et utilise des requêtes paramétrées. Quelle mesure applique-t-il ?',
      ['8.28 Codage sécurisé', '8.26 Exigences de sécurité des applications', '8.4 Accès au code source'],
      'Les bonnes pratiques de programmation, nouvelle mesure 8.28.'
    ),
    vf(
      'Les administrateurs doivent pouvoir supprimer les journaux qui retracent leurs propres actions.',
      false,
      '8.15 : les journaux sont protégés contre la falsification et l’effacement, y compris par les administrateurs.'
    ),
    vf(
      'Le filtrage web (8.23) fait partie des nouvelles mesures 2022.',
      true,
      'Avec 8.9, 8.10, 8.11, 8.12, 8.16 et 8.28 côté technologique.'
    ),
    vf(
      'Le chiffrement sans gestion des clés suffit à respecter 8.24.',
      false,
      'La mesure couvre la politique d’usage de la cryptographie ET la gestion des clés tout au long de leur vie.'
    ),
    vf(
      'Une sauvegarde immuable ne peut pas être chiffrée par un rançongiciel pendant sa durée de rétention.',
      true,
      "Elle ne peut être ni modifiée ni supprimée : c'est une protection forte contre les rançongiciels."
    ),
    vf(
      'Un mot de passe de 8 caractères suffit toujours, même sans MFA, pour un compte administrateur exposé sur Internet.',
      false,
      'Les comptes à privilèges exposés exigent une authentification forte (MFA).'
    ),
    tr(
      'Les nouvelles mesures technologiques 2022 : 8.9 [configuration], 8.10 suppression, 8.11 [masquage], 8.12 [fuite de données], 8.16 surveillance, 8.23 filtrage web, 8.28 codage sécurisé.',
      ['sauvegarde', 'journalisation'],
      '7 des 11 nouvelles mesures sont technologiques.'
    ),
    tr(
      'Pour une authentification sécurisée, on combine au moins deux [facteurs] : ce que je [sais], ce que je possède, ce que je suis.',
      ['comptes', 'veux'],
      'Mot de passe + téléphone ou clé + empreinte : MFA.'
    ),
    rel(
      'Relie l’outil à la mesure',
      [
        ['SIEM', '8.16 Activités de surveillance'],
        ['Serveur NTP', '8.17 Synchronisation des horloges'],
        ['EDR', '8.7 Protection contre les malwares'],
        ['MDM', '8.1 Terminaux des utilisateurs'],
        ['Proxy de filtrage', '8.23 Filtrage web']
      ],
      'Chaque outil sert une mesure.'
    ),
    ...ctlPairs('T', 'Mesures technologiques'),
    tri(
      'Préventive, détective ou corrective ?',
      {
        Préventive: ['MFA', 'Filtrage web', 'Cloisonnement réseau'],
        Détective: ['SIEM', 'Journalisation', 'Scan de vulnérabilités'],
        Corrective: ['Restauration de sauvegarde', 'Application d’un correctif après incident']
      },
      'Selon l’effet principal de la mesure.'
    ),
    ord(
      'Remets dans l’ordre une gestion des changements (8.32)',
      [
        'Demande de changement',
        'Analyse d’impact et des risques',
        'Approbation',
        'Test dans un environnement séparé',
        'Mise en production avec retour arrière prêt',
        'Revue après mise en œuvre'
      ],
      'Un changement maîtrisé, de la demande à la revue.'
    ),
    er(
      'La DLP correspond à la mesure {8.23|8.12}.',
      '8.23 = filtrage web ; 8.12 = prévention de la fuite de données.'
    ),
    er(
      'La synchronisation des horloges utilise généralement le protocole {VPN|NTP}.',
      'NTP = Network Time Protocol.'
    ),
    er(
      'Des données pseudonymisées {ne sont plus|restent} des données personnelles au sens du RGPD.',
      'Elles restent personnelles car la réidentification est possible.'
    ),
    num(
      'Un mot de passe aléatoire de 12 caractères est tiré parmi 64 symboles. Quelle est son entropie, en bits ?',
      72,
      'bits',
      0.01,
      'log2(64) = 6 bits par caractère ; 12 × 6 = 72 bits.'
    ),
    cw(
      'Mots croisés : mesures technologiques',
      [
        ['SAUVEGARDE', 'Mesure 8.13'],
        ['JOURNAL', 'Il trace les événements'],
        ['CORRECTIF', 'Il comble une vulnérabilité'],
        ['MASQUAGE', 'Mesure 8.11'],
        ['HORLOGE', 'À synchroniser (8.17)'],
        ['CHIFFREMENT', 'Usage de la cryptographie']
      ],
      'Thème 8.'
    )
  ]
});
