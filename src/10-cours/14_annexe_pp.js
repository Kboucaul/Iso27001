/**
 * Module : Annexe A, mesures liées aux personnes (6.x) et physiques (7.x) (domaine 2)
 */

M({
  id: 'app',
  t: 'Annexe A : personnes et sécurité physique',
  ic: 'users',
  col: '#8e24aa',
  ep: 'Domaine 2 · Exigences et mesures',
  gens: [],
  cours: `
# 1. Les 8 mesures liées aux personnes
${ctlTable('P')}
- Elles suivent le **cycle de vie du salarié** : avant l'embauche (6.1, 6.2), pendant (6.3, 6.4, 6.6, 6.7, 6.8), au départ (6.5).
> Le facteur humain est en cause dans la grande majorité des incidents : hameçonnage, erreur d'envoi, mot de passe réutilisé.

# 2. Avant, pendant, après l'emploi
- **6.1 Sélection** : vérifier les antécédents des candidats (diplômes, références, identité), de façon **proportionnée** au poste et dans le respect du droit du travail et de la vie privée.
- **6.2 Contrat** : les responsabilités de sécurité figurent dans le contrat de travail ou ses annexes (charte, clause de confidentialité).
- **6.3 Sensibilisation, enseignement, formation** : un programme pour tout le personnel (accueil des nouveaux, rappels réguliers, campagnes de faux hameçonnage), et des formations poussées pour les rôles clés.
- **6.4 Processus disciplinaire** : formalisé et communiqué. Il ne démarre qu'après **vérification** qu'une violation a bien eu lieu.
- **6.5 Après le départ** : certaines obligations continuent (confidentialité), et elles sont rappelées au salarié qui part ou change de poste.
- **6.6 Accords de confidentialité** : signés par le personnel et les tiers, revus régulièrement.
- **6.7 Travail à distance** : règles pour le télétravail (VPN, écran de confidentialité, Wi-Fi public à éviter, rangement des documents, verrouillage).
- **6.8 Déclaration des événements** : un moyen **simple et connu de tous** pour signaler vite un événement (adresse, bouton, numéro).
! 6.8 concerne la **déclaration** par chacun. La **gestion** des incidents est en 5.24 à 5.28.

# 3. Les 14 mesures physiques
${ctlTable('Ph')}

# 4. Zones, entrées et surveillance (7.1 à 7.6)
- **7.1 Périmètres** : définir des zones de sécurité (accueil, bureaux, salle serveur) avec des protections croissantes vers le cœur.
- **7.2 Entrées** : contrôle d'accès par badge, registre des visiteurs, accompagnement, retrait des badges perdus.
- **7.3 Bureaux et salles** : locaux sensibles discrets (pas de panneau « Salle serveur »), fermés à clé.
- **7.4 Surveillance** (nouvelle) : vidéoprotection, détection d'intrusion, gardiennage.
- **7.5 Menaces physiques et environnementales** : incendie, inondation, séisme, foudre, émeute. Exemples : détection et extinction automatiques, pas de canalisation d'eau au-dessus des baies.
- **7.6 Zones sécurisées** : règles de travail (pas de photo, pas de travail seul sans nécessité, zones vides fermées).

# 5. Le matériel (7.7 à 7.14)
- **7.7 Bureau propre et écran vide** : rien de sensible sur le bureau, à l'imprimante ou au tableau blanc ; écran **verrouillé** quand on s'absente.
- **7.8 Emplacement** : placer le matériel à l'abri (pas face à une fenêtre visible de la rue, pas au sol en zone inondable).
- **7.9 Hors des locaux** : portables jamais laissés dans une voiture, chiffrement, autorisation de sortie pour le matériel sensible.
- **7.10 Supports de stockage** : clés USB, disques, bandes : gestion du cycle de vie, chiffrement, destruction sûre.
- **7.11 Services généraux** : électricité, climatisation, ventilation, eau : onduleur, groupe électrogène, redondance, alarmes de température.
- **7.12 Câblage** : câbles protégés (goulottes, chemins séparés énergie/données, locaux techniques fermés).
- **7.13 Maintenance** : selon les préconisations du constructeur, par du personnel autorisé, avec effacement ou supervision si un tiers intervient.
- **7.14 Élimination ou recyclage** : **effacer de façon sûre** ou détruire les supports avant de jeter, revendre ou réaffecter le matériel.
|Effacement|Quand l'utiliser|
|Suppression simple / formatage rapide|jamais suffisant : les données restent récupérables|
|Effacement sécurisé (réécriture, effacement cryptographique)|réemploi du support|
|Destruction physique (broyage, démagnétisation)|supports très sensibles ou défectueux|
> Supprimer un fichier ou formater rapidement un disque **n'efface pas** les données : un outil gratuit suffit à les récupérer.
`,
  gloss: [
    ['Sélection des candidats', 'Vérification proportionnée des antécédents avant l’embauche (6.1)'],
    ['Clause de confidentialité', 'Engagement à ne pas divulguer les informations de l’organisme'],
    ['Programme de sensibilisation', 'Actions régulières pour faire connaître les règles et les risques'],
    ['Hameçonnage', 'Message frauduleux qui pousse à cliquer, payer ou donner ses identifiants (phishing)'],
    ['Faux hameçonnage', 'Campagne de test interne pour entraîner le personnel au phishing'],
    ['Processus disciplinaire', 'Procédure formalisée de sanction en cas de violation (6.4)'],
    ['Télétravail', 'Travail à distance encadré par la mesure 6.7'],
    ['Déclaration des événements', 'Moyen simple pour que chacun signale un événement de sécurité (6.8)'],
    ['Périmètre de sécurité', 'Limite d’une zone protégée (7.1)'],
    ['Zone sécurisée', 'Local protégé où s’appliquent des règles de travail particulières'],
    ['Registre des visiteurs', 'Liste des personnes extérieures entrées dans les locaux'],
    ['Bureau propre', 'Aucun document ou support sensible laissé sans surveillance (7.7)'],
    ['Écran vide', 'Session verrouillée dès qu’on quitte son poste (7.7)'],
    ['Onduleur', 'Équipement qui maintient l’alimentation électrique pendant une coupure'],
    ['Groupe électrogène', 'Production de secours d’électricité pour une longue coupure'],
    ['Effacement sécurisé', 'Effacement qui rend les données irrécupérables'],
    ['Démagnétisation', 'Destruction des données d’un support magnétique par un champ puissant'],
    ['Talonnage', 'Entrer derrière une personne autorisée sans badger (tailgating)'],
    ['Vidéoprotection', 'Surveillance par caméras (7.4)'],
    ['Support amovible', 'Clé USB, disque externe ou carte mémoire'],
    ['Services généraux', 'Électricité, climatisation, eau et ventilation nécessaires au matériel (7.11)'],
    ['Ingénierie sociale', 'Manipulation d’une personne pour obtenir un accès ou une information']
  ],
  ex: [
    q(
      'Un visiteur entre dans les locaux en suivant un salarié qui lui tient la porte, sans badger. Comment s’appelle cette technique ?',
      ['Le talonnage (tailgating)', "L'hameçonnage", 'Le rançongiciel'],
      'Le talonnage contourne le contrôle des entrées (7.2). Parade : sas, sensibilisation, accompagnement des visiteurs.'
    ),
    q(
      'Un service imprime des fiches de paie et les laisse dans le bac de l’imprimante partagée. Quelle mesure est en défaut ?',
      ['7.7 Bureau propre et écran vide', '7.10 Supports de stockage', '7.12 Sécurité du câblage'],
      'Rien de sensible ne doit traîner, imprimantes comprises : 7.7. L’impression sécurisée par badge aide.'
    ),
    q(
      'Une entreprise revend ses vieux PC après un simple formatage rapide. Quelle mesure est mal appliquée ?',
      [
        '7.14 Élimination ou recyclage sécurisé du matériel',
        '7.13 Maintenance du matériel',
        '8.13 Sauvegarde'
      ],
      'Un formatage rapide laisse les données récupérables. Il faut un effacement sécurisé ou une destruction.'
    ),
    q(
      'Quand le processus disciplinaire (6.4) doit-il démarrer ?',
      [
        'Après vérification qu’une violation a bien eu lieu',
        'Dès qu’une rumeur circule',
        'Uniquement si la CNIL le demande'
      ],
      'La norme précise que le processus ne commence qu’après vérification de la violation : équité et preuve.'
    ),
    q(
      'Un salarié trouve un courriel suspect. Quelle mesure lui permet de le signaler facilement ?',
      ['6.8 Déclaration des événements', '5.26 Réponse aux incidents', '8.7 Protection contre les malwares'],
      '6.8 : un canal simple et connu de tous pour déclarer vite.'
    ),
    q(
      'La salle serveur est sous une salle de bains, avec des canalisations au plafond. Quelle mesure est concernée ?',
      [
        '7.5 Protection contre les menaces physiques et environnementales',
        '7.12 Sécurité du câblage',
        '7.2 Entrées physiques'
      ],
      'Le risque de dégât des eaux relève de 7.5 (et de 7.8 pour l’emplacement du matériel).'
    ),
    q(
      'Un onduleur et un groupe électrogène protègent le datacenter. Quelle mesure ?',
      ['7.11 Services généraux', '8.14 Redondance', '7.4 Surveillance physique'],
      'Électricité, climatisation, eau : ce sont les services généraux (supporting utilities).'
    ),
    q(
      'Quelle pratique respecte la mesure 6.7 « travail à distance » ?',
      [
        'Utiliser le VPN et verrouiller sa session dans le train',
        'Travailler sur le Wi-Fi public sans VPN',
        'Laisser son portable dans la voiture pendant le déjeuner'
      ],
      'Le télétravail exige VPN, verrouillage, discrétion et garde du matériel.'
    ),
    q(
      'Les vérifications d’antécédents d’un candidat doivent être :',
      [
        'proportionnées au poste et conformes à la loi',
        'identiques pour tous les postes',
        'réalisées à son insu sur ses réseaux sociaux privés'
      ],
      '6.1 : proportionnalité au poste, à la classification des informations et aux risques, dans le respect du droit.'
    ),
    q(
      'Quelle mesure physique est nouvelle en 2022 ?',
      [
        '7.4 Surveillance de la sécurité physique',
        '7.7 Bureau propre et écran vide',
        '7.2 Les entrées physiques'
      ],
      '7.4 (vidéo, alarmes, détection) est l’une des 11 nouvelles mesures.'
    ),
    q(
      'Un technicien d’un prestataire vient réparer un serveur contenant des données sensibles. Quelle précaution prévoit 7.13 ?',
      [
        'Intervention autorisée et supervisée, ou données effacées avant',
        'Lui donner le mot de passe administrateur pour la journée',
        'Laisser la salle serveur ouverte pendant son intervention'
      ],
      'Maintenance par du personnel autorisé, avec supervision ou effacement préalable si nécessaire.'
    ),
    q(
      'Que faut-il rappeler à un salarié qui quitte l’entreprise (6.5) ?',
      [
        'Que ses obligations de confidentialité continuent après son départ',
        'Qu’il peut emporter ses fichiers clients',
        'Qu’il garde son accès VPN pendant un mois'
      ],
      'Certaines responsabilités restent valables après la fin du contrat.'
    ),
    vf(
      'Le registre des visiteurs fait partie du contrôle des entrées physiques (7.2).',
      true,
      'Enregistrer, badger, accompagner : on sait qui est entré et quand.'
    ),
    vf(
      'Supprimer un fichier puis vider la corbeille suffit à effacer définitivement les données.',
      false,
      "Les données restent sur le disque jusqu'à réécriture. Il faut un effacement sécurisé."
    ),
    vf(
      "Il est conseillé d'afficher « Salle serveur » en grand sur la porte pour aider les pompiers.",
      false,
      'Les locaux sensibles restent discrets (7.3). Les pompiers disposent des plans d’intervention.'
    ),
    vf(
      'La sensibilisation (6.3) doit être répétée régulièrement, pas seulement à l’embauche.',
      true,
      'Un programme continu : accueil, rappels, campagnes, mises à jour après les incidents.'
    ),
    vf(
      'Les accords de confidentialité (6.6) ne concernent que les salariés, pas les prestataires.',
      false,
      'Ils concernent aussi les tiers : prestataires, intérimaires, stagiaires.'
    ),
    tr(
      'Le cycle de vie du salarié : avant l’embauche [sélection] (6.1), pendant l’emploi [sensibilisation] (6.3), au départ [restitution] des actifs (5.11).',
      ['démagnétisation', 'journalisation'],
      'Le facteur humain se gère avant, pendant et après.'
    ),
    tr(
      'Bureau [propre] et écran [vide] : on range ses documents et on [verrouille] sa session.',
      ['ouvert', 'allume'],
      'Mesure 7.7.'
    ),
    rel(
      'Relie la mesure à l’exemple',
      [
        ['7.1 Périmètres', 'Zones de sécurité de plus en plus protégées'],
        ['7.9 Actifs hors des locaux', 'Portable chiffré, jamais laissé en voiture'],
        ['7.10 Supports de stockage', 'Clés USB chiffrées et inventoriées'],
        ['7.12 Câblage', 'Goulottes et chemins séparés énergie/données'],
        ['7.6 Zones sécurisées', 'Interdiction de photographier en salle serveur']
      ],
      'Les mesures physiques en situation.'
    ),
    ...ctlPairs('Ph', 'Mesures physiques'),
    rel(
      'Mesures liées aux personnes : relie le numéro à la mesure',
      CTRL.filter(c => c.th === 'P')
        .slice(0, 5)
        .map(c => [c.id, c.n]),
      'Les mesures 6.1 à 6.5.'
    ),
    tri(
      'Avant, pendant ou après l’emploi ?',
      {
        Avant: ['Vérifier les références', 'Clause sécurité dans le contrat'],
        Pendant: ['Campagne de faux hameçonnage', 'Règles de télétravail', 'Signaler un courriel suspect'],
        Après: ['Rappel de la confidentialité', 'Restitution du portable', 'Désactivation du compte']
      },
      'Le cycle de vie RH de la sécurité.'
    ),
    tri(
      'Choisis la bonne méthode pour chaque support',
      {
        'Effacement sécurisé': ['PC réaffecté à un collègue', 'Smartphone revendu'],
        'Destruction physique': [
          'Disque défectueux de la base RH',
          'Bande de sauvegarde très sensible hors d’usage'
        ],
        Insuffisant: ['Formatage rapide', 'Corbeille vidée']
      },
      'Réemploi → effacement sécurisé ; très sensible ou défectueux → destruction.'
    ),
    ord(
      'Remets dans l’ordre l’accueil d’un visiteur',
      [
        'Vérifier son identité à l’accueil',
        'L’inscrire au registre des visiteurs',
        'Lui remettre un badge visiteur visible',
        'L’accompagner pendant toute la visite',
        'Récupérer le badge à la sortie'
      ],
      'Contrôle des entrées physiques (7.2).'
    ),
    er(
      'Le talonnage contourne la mesure {7.12|7.2} sur les entrées physiques.',
      '7.12 = câblage ; 7.2 = entrées physiques.'
    ),
    er(
      'Pour déclarer un événement, chacun utilise le canal prévu par la mesure {5.26|6.8}.',
      '5.26 = réponse aux incidents ; 6.8 = déclaration par le personnel.'
    ),
    er(
      'Un onduleur relève de la mesure {7.13|7.11} sur les services généraux.',
      '7.13 = maintenance ; 7.11 = services généraux.'
    ),
    cw(
      'Mots croisés : personnes et physique',
      [
        ['BADGE', 'Il ouvre les portes'],
        ['ONDULEUR', 'Il tient pendant la coupure de courant'],
        ['VISITEUR', 'Il doit être accompagné'],
        ['DESTRUCTION', 'Le sort d’un disque très sensible hors d’usage'],
        ['TELETRAVAIL', 'Travail à distance (6.7)'],
        ['CONFIDENTIALITE', 'Accord à signer (6.6)']
      ],
      'Thèmes 6 et 7.'
    )
  ]
});
