/**
 * Atelier Annexe A en 3D : pièces 6 à 10 (télétravail, local technique, entrepôt, salle informatique, direction)
 */

B3_SC.push(
  {
    t: 'Bureau à domicile (télétravail)',
    W: 4,
    D: 3.5,
    o: [
      [0.4, 0.3, 1.6, 0.7, 0.75, '#c8a27a', 'Bureau'],
      [
        0.8,
        0.4,
        0.6,
        0.12,
        0.4,
        '#263238',
        'Portable pro utilisé par l’enfant pour ses jeux',
        ['6.7', 'Le matériel professionnel n’est pas partagé avec la famille (travail à distance, 8.1).'],
        null,
        0.75
      ],
      [
        2.4,
        0.3,
        0.5,
        0.3,
        0.2,
        '#eceff1',
        'Box Internet : mot de passe d’usine',
        [
          '6.7',
          'Le télétravail suppose un réseau domestique sécurisé (mot de passe changé, chiffrement Wi-Fi).'
        ],
        null,
        0.9
      ],
      [
        1.5,
        0.5,
        0.5,
        0.35,
        0.04,
        '#fafafa',
        'Dossiers clients imprimés sur la table',
        ['7.7', 'À la maison aussi : documents rangés, impression limitée.'],
        null,
        0.75
      ],
      [
        3.0,
        2.4,
        0.6,
        0.6,
        0.9,
        '#78909c',
        'Caisson fermé à clé',
        null,
        'Rangement fermé pour les documents : conforme.'
      ],
      [
        0.05,
        1.5,
        0.1,
        1.2,
        1.1,
        '#81d4fa',
        'Fenêtre avec écran visible de la rue',
        ['7.8', 'Placer l’écran hors de vue depuis l’extérieur (ou filtre de confidentialité).'],
        null,
        0.9
      ]
    ]
  },
  {
    t: 'Local technique d’étage',
    W: 3.5,
    D: 3,
    o: [
      [
        0.3,
        0.3,
        0.8,
        0.8,
        1.8,
        '#455a64',
        'Baie réseau porte ouverte, sans clé',
        ['7.12', 'Les équipements de câblage sont dans un local ou une baie fermés.']
      ],
      [
        1.5,
        0.3,
        0.5,
        0.5,
        0.6,
        '#90a4ae',
        'Poubelle : vieux disques durs',
        ['7.14', 'Les disques s’effacent de façon sûre ou se détruisent : jamais à la poubelle.']
      ],
      [
        2.3,
        1.5,
        0.5,
        0.4,
        1.7,
        '#ffb74d',
        'Technicien extérieur seul, sans badge visiteur',
        ['7.13', 'Une maintenance par un tiers est autorisée, tracée et supervisée (7.13, 7.2).']
      ],
      [
        0.3,
        2.3,
        1.2,
        0.4,
        0.8,
        '#37474f',
        'Panneau de brassage étiqueté',
        null,
        'Câbles étiquetés : conforme.'
      ],
      [3.2, 2.0, 0.25, 0.8, 2.0, '#8d6e63', 'Porte du local fermée à clé', null, 'Local fermé : conforme.']
    ]
  },
  {
    t: 'Entrepôt et quai de livraison',
    W: 6,
    D: 5,
    o: [
      [0.5, 0.5, 1.5, 1.0, 1.2, '#a1887f', 'Palettes de marchandises'],
      [
        5.7,
        0.5,
        0.25,
        1.2,
        2.2,
        '#8d6e63',
        'Porte vers la salle informatique, ouverte',
        [
          '7.1',
          'Un quai de livraison est une zone publique : il ne doit pas donner un accès direct aux zones sécurisées.'
        ]
      ],
      [
        3.0,
        2.2,
        0.5,
        0.4,
        1.7,
        '#ffb74d',
        'Livreur seul dans les bureaux',
        ['7.2', 'Les livreurs restent dans la zone de livraison ou sont accompagnés.']
      ],
      [
        2.0,
        4.0,
        0.8,
        0.6,
        0.5,
        '#cfd8dc',
        'Cartons de portables neufs sans surveillance',
        ['7.9', 'Le matériel en transit est protégé et surveillé.']
      ],
      [
        0.05,
        3.5,
        0.3,
        0.3,
        0.3,
        '#212121',
        'Caméra sur le quai',
        null,
        'Surveillance du quai : conforme (7.4).',
        2.4
      ],
      [
        4.0,
        0.3,
        1.0,
        0.6,
        0.9,
        '#78909c',
        'Bureau du magasinier, poste verrouillé',
        null,
        'Poste verrouillé : conforme.'
      ]
    ]
  },
  {
    t: 'Salle informatique d’une PME',
    W: 5,
    D: 4,
    o: [
      [
        0.3,
        0.3,
        0.8,
        1.0,
        2.0,
        '#455a64',
        'Baie serveurs, une seule alimentation',
        ['7.11', 'Le matériel critique est alimenté par deux sources (double alimentation, onduleur).']
      ],
      [
        1.3,
        0.3,
        0.5,
        0.5,
        1.0,
        '#37474f',
        'Onduleur : maintenance périmée depuis 3 ans',
        ['7.13', 'La maintenance suit les préconisations du constructeur.']
      ],
      [
        0.4,
        1.4,
        0.6,
        0.3,
        0.2,
        '#ffcf1a',
        'Bandes de sauvegarde posées sur le serveur',
        [
          '8.13',
          'Une copie de sauvegarde doit être stockée hors site ou hors ligne, pas à côté des serveurs.'
        ],
        null,
        2.0
      ],
      [
        3.5,
        0.4,
        0.6,
        0.6,
        2.2,
        '#e53935',
        'Extinction automatique par gaz',
        null,
        'Système d’extinction adapté : conforme (7.5).'
      ],
      [3.2, 3.0, 1.2, 0.6, 0.75, '#c8a27a', 'Bureau de l’administrateur'],
      [
        3.4,
        3.1,
        0.5,
        0.12,
        0.4,
        '#263238',
        'Session admin verrouillée',
        null,
        'Session verrouillée : conforme.',
        0.75
      ]
    ]
  },
  {
    t: 'Bureau de la direction',
    W: 5,
    D: 4,
    o: [
      [1.0, 0.5, 2.0, 0.9, 0.75, '#6d4c41', 'Bureau du directeur'],
      [
        1.3,
        0.6,
        0.9,
        0.6,
        0.05,
        '#fafafa',
        'Projet de rachat « Strictement confidentiel » ouvert',
        ['7.7', 'Les documents très sensibles ne restent jamais visibles en l’absence du directeur.'],
        null,
        0.75
      ],
      [4.2, 0.3, 0.6, 0.6, 1.0, '#455a64', 'Coffre-fort ouvert', ['7.3', 'Un coffre ne protège que fermé.']],
      [
        2.4,
        0.6,
        0.4,
        0.3,
        0.15,
        '#90caf9',
        '6 clés USB non chiffrées',
        ['7.10', 'Les supports amovibles contenant des données sensibles sont chiffrés et inventoriés.'],
        null,
        0.75
      ],
      [0.3, 3.0, 0.5, 0.5, 0.8, '#546e7a', 'Destructeur de documents', null, 'Bonne pratique.'],
      [3.6, 3.0, 1.2, 0.6, 1.0, '#78909c', 'Tiroirs fermés à clé', null, 'Rangement verrouillé : conforme.']
    ]
  }
);
