/**
 * Atelier Annexe A en 3D : chasse aux non-conformités
 *
 * Pièces dessinées en isométrique (rotation 4 vues). Chaque objet est une boîte (x, y, l, p, h) ; certains
 * cachent une non-conformité, expliquée avec la mesure de l'Annexe A. On touche les objets suspects.
 */

// Objet : [x, y, l, p, h, couleur, étiquette, erreur [mesure, explication] ou null, remarque si conforme]
const B3_SC = [
  {
    t: 'Open space du service RH',
    W: 6,
    D: 5,
    o: [
      [0.4, 0.3, 1.6, 0.8, 0.75, '#c8a27a', 'Bureau 1'],
      [
        0.9,
        0.4,
        0.6,
        0.15,
        0.45,
        '#263238',
        'Écran : session ouverte, personne',
        ['7.7', 'Un poste laissé sans surveillance doit être verrouillé (écran vide).'],
        null,
        0.75
      ],
      [3.4, 0.3, 1.6, 0.8, 0.75, '#c8a27a', 'Bureau 2'],
      [
        3.6,
        0.5,
        0.8,
        0.5,
        0.06,
        '#fafafa',
        'Dossiers « Salaires 2026 » ouverts',
        [
          '7.7',
          'Bureau propre : aucun document sensible laissé sur le bureau en l’absence de son utilisateur.'
        ],
        null,
        0.75
      ],
      [
        4.3,
        0.45,
        0.4,
        0.1,
        0.4,
        '#263238',
        'Écran avec post-it « MDP : Soleil2026 »',
        [
          '5.17',
          'Un mot de passe ne s’écrit jamais en clair à côté du poste (informations d’authentification).'
        ],
        null,
        0.75
      ],
      [
        0.3,
        3.8,
        0.9,
        0.7,
        1.0,
        '#90a4ae',
        'Imprimante : contrats oubliés',
        ['7.7', 'Documents oubliés à l’imprimante : impression sécurisée par badge et ramassage immédiat.']
      ],
      [
        2.2,
        4.2,
        0.5,
        0.5,
        0.8,
        '#546e7a',
        'Destructeur de documents',
        null,
        'Un destructeur à disposition : bonne pratique (7.14).'
      ],
      [
        5.2,
        2.0,
        0.6,
        1.2,
        1.8,
        '#78909c',
        'Armoire fermée à clé',
        null,
        'Armoire verrouillée pour les dossiers : conforme.'
      ],
      [
        0.05,
        1.8,
        0.1,
        1.6,
        1.3,
        '#fafafa',
        'Tableau blanc : plan réseau et IP des serveurs',
        ['7.7', 'Le bureau propre vaut aussi pour les tableaux blancs : effacer les informations sensibles.']
      ]
    ]
  },
  {
    t: 'Salle serveur',
    W: 5,
    D: 4,
    o: [
      [0.3, 0.3, 0.8, 1.0, 2.0, '#455a64', 'Baie serveurs A', null, 'Baie fermée à clé : conforme.'],
      [1.3, 0.3, 0.8, 1.0, 2.0, '#455a64', 'Baie serveurs B', null, 'Baie fermée et étiquetée.'],
      [
        0.2,
        0.2,
        2.4,
        0.2,
        0.15,
        '#4fc3f7',
        'Canalisation d’eau au-dessus des baies',
        [
          '7.5',
          'Une canalisation au-dessus du matériel expose à un dégât des eaux (menaces environnementales, emplacement 7.8).'
        ],
        null,
        2.3
      ],
      [
        3.2,
        0.4,
        1.2,
        0.8,
        0.7,
        '#a1887f',
        'Cartons d’emballage stockés',
        ['7.5', 'Des combustibles stockés en salle serveur aggravent le risque d’incendie.']
      ],
      [
        4.6,
        2.5,
        0.25,
        0.9,
        2.0,
        '#8d6e63',
        'Porte calée ouverte avec une cale',
        ['7.2', 'Une zone sécurisée reste fermée : une porte calée annule le contrôle d’accès (7.2, 7.3).']
      ],
      [
        2.6,
        2.8,
        0.6,
        0.6,
        1.2,
        '#37474f',
        'Onduleur',
        null,
        'Onduleur en service : protection contre les coupures (7.11).'
      ],
      [
        0.4,
        3.3,
        0.3,
        0.3,
        0.6,
        '#e53935',
        'Extincteur CO2 vérifié',
        null,
        'Extincteur adapté et vérifié : conforme.'
      ],
      [
        3.0,
        1.6,
        1.4,
        0.6,
        0.05,
        '#212121',
        'Câbles en vrac au sol',
        ['7.12', 'Câbles non protégés au sol : risque d’arrachement et de coupure (sécurité du câblage).']
      ],
      [
        0.05,
        2.0,
        0.1,
        0.6,
        0.4,
        '#ffcf1a',
        'Thermomètre : 34 °C, clim en panne',
        [
          '7.11',
          'La climatisation fait partie des services généraux : surveillance et redondance nécessaires.'
        ],
        null,
        1.4
      ]
    ]
  },
  {
    t: 'Accueil de l’entreprise',
    W: 6,
    D: 4,
    o: [
      [2.0, 0.6, 2.0, 0.8, 1.1, '#c8a27a', 'Comptoir d’accueil'],
      [
        2.2,
        0.8,
        0.5,
        0.4,
        0.05,
        '#ffcf1a',
        'Badges visiteurs en libre-service',
        [
          '7.2',
          'Les badges sont remis après vérification d’identité et inscription, puis récupérés à la sortie.'
        ],
        null,
        1.1
      ],
      [
        3.2,
        0.7,
        0.6,
        0.15,
        0.45,
        '#263238',
        'Écran tourné vers les visiteurs : annuaire interne',
        [
          '7.8',
          'Le matériel est placé pour que les informations ne soient pas visibles des personnes non autorisées.'
        ],
        null,
        1.1
      ],
      [
        3.9,
        0.9,
        0.4,
        0.3,
        0.05,
        '#fafafa',
        'Registre des visiteurs',
        null,
        'Registre tenu à jour : conforme (7.2).'
      ],
      [
        0.05,
        0.3,
        0.3,
        0.3,
        0.3,
        '#212121',
        'Caméra de surveillance',
        null,
        'Vidéoprotection de l’entrée : conforme (7.4).',
        2.2
      ],
      [
        5.7,
        1.4,
        0.25,
        1.0,
        2.1,
        '#8d6e63',
        'Porte des bureaux avec lecteur de badge',
        null,
        'Accès aux bureaux contrôlé par badge : conforme.'
      ],
      [
        0.05,
        2.5,
        0.1,
        1.0,
        0.8,
        '#fafafa',
        'Affiche : Wi-Fi invités = réseau interne',
        ['8.22', 'Le réseau des invités doit être cloisonné du réseau interne.'],
        null,
        1.0
      ]
    ]
  },
  {
    t: 'Salle de réunion',
    W: 5,
    D: 4,
    o: [
      [1.0, 1.2, 3.0, 1.4, 0.75, '#bcaaa4', 'Table de réunion'],
      [
        1.3,
        1.5,
        0.6,
        0.4,
        0.05,
        '#cfd8dc',
        'Portable seul, session ouverte',
        ['7.7', 'Un portable sans surveillance doit être verrouillé, voire emporté.'],
        null,
        0.75
      ],
      [
        2.0,
        1.6,
        0.12,
        0.06,
        0.04,
        '#e53935',
        'Clé USB « trouvée sur le parking » branchée',
        ['7.10', 'Un support inconnu ne se branche jamais : risque de logiciel malveillant (7.10, 8.7).'],
        null,
        0.8
      ],
      [
        0.05,
        1.0,
        0.1,
        2.0,
        1.2,
        '#fafafa',
        'Tableau blanc : résultats financiers non publiés',
        ['7.7', 'Effacer le tableau après la réunion : bureau propre.'],
        null,
        0.8
      ],
      [
        3.2,
        1.8,
        0.4,
        0.4,
        0.1,
        '#37474f',
        'Pieuvre de visioconférence',
        null,
        'Équipement de réunion : rien à signaler.',
        0.75
      ],
      [4.3, 3.3, 0.5, 0.5, 0.8, '#546e7a', 'Destructeur de documents', null, 'Bonne pratique (7.14).']
    ]
  },
  {
    t: 'Local d’archives',
    W: 4,
    D: 4,
    o: [
      [
        0.3,
        0.3,
        1.0,
        2.6,
        2.0,
        '#8d6e63',
        'Rayonnages d’archives',
        null,
        'Archives rangées en rayonnage : conforme.'
      ],
      [
        2.0,
        0.3,
        0.6,
        0.6,
        1.4,
        '#eceff1',
        'Chauffe-eau qui fuit',
        ['7.5', 'Un équipement à eau dans un local d’archives : risque de dégât des eaux.']
      ],
      [
        2.0,
        1.2,
        1.0,
        0.8,
        0.5,
        '#a1887f',
        'Cartons posés au sol près du chauffe-eau',
        ['7.5', 'Archives au sol, sous un risque d’eau : à déplacer et surélever.']
      ],
      [
        3.75,
        2.6,
        0.2,
        0.9,
        2.0,
        '#8d6e63',
        'Porte sans serrure',
        ['7.3', 'Un local d’archives sensibles doit fermer à clé.']
      ],
      [
        1.6,
        3.2,
        0.6,
        0.5,
        0.7,
        '#90a4ae',
        'Bac ouvert « à détruire »',
        ['7.14', 'Les documents à détruire vont dans un conteneur fermé, puis sont détruits de façon sûre.']
      ],
      [
        0.05,
        3.3,
        0.2,
        0.2,
        0.15,
        '#fafafa',
        'Détecteur de fumée',
        null,
        'Détection incendie : conforme (7.5).',
        2.3
      ],
      [
        1.4,
        0.3,
        0.5,
        0.5,
        1.2,
        '#455a64',
        'Armoire forte marquée « Confidentiel »',
        null,
        'Armoire forte avec marquage : conforme (5.13).'
      ]
    ]
  }
];
