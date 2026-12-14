/**
 * Scénarios d'examen (format PECB)
 *
 * Études de cas de 5 questions à 3 choix. Chaque question rappelle le contexte pour se comprendre seule.
 * Le domaine (1 à 7) sert à respecter la répartition de l'examen blanc.
 */

const EXSC = [
  {
    n: 'Médicalis, éditeur de logiciels de santé',
    c: 'Médicalis (180 salariés, Lyon) édite un logiciel de dossiers patients hébergé chez un prestataire certifié HDS. La direction veut la certification ISO 27001 en 9 mois pour un appel d’offres hospitalier.',
    qs: [
      [
        3,
        'Quelle est la première étape à réaliser par le Lead Implementer ?',
        [
          'Obtenir l’engagement formel de la direction et définir les objectifs du projet',
          'Rédiger les 37 politiques thématiques',
          'Commander l’audit de certification'
        ],
        'Sans engagement de la direction (5.1), pas de ressources ni d’arbitrages.'
      ],
      [
        3,
        'Comment traiter l’hébergeur HDS dans le périmètre ?',
        [
          'Comme une interface et une dépendance, maîtrisées par les mesures fournisseurs',
          'Il faut l’exclure sans autre action puisqu’il est certifié',
          'Il doit obligatoirement entrer dans le SMSI de Médicalis'
        ],
        '4.3 c : interfaces et dépendances ; 5.19 à 5.22 pour les maîtriser.'
      ],
      [
        2,
        'Médicalis développe son logiciel en interne. Quelle mesure ne peut PAS être exclue de la DdA avec la justification « pas de développement » ?',
        ['8.25 Cycle de développement sécurisé', '7.4 Surveillance physique', '6.7 Travail à distance'],
        'L’activité de développement existe : 8.25 est applicable.'
      ],
      [
        1,
        'Une fuite de dossiers patients surviendrait chez Médicalis. Quelle propriété serait atteinte ?',
        ['La confidentialité', 'La disponibilité', 'L’intégrité'],
        'Divulgation à des personnes non autorisées.'
      ],
      [
        7,
        'Le DG veut faire réaliser l’audit de certification par le cabinet qui accompagne le projet. Que répondre ?',
        [
          'C’est impossible : conflit d’intérêts entre conseil et certification',
          'C’est possible si le cabinet est accrédité',
          'C’est obligatoire pour gagner du temps'
        ],
        'ISO/IEC 17021-1 : l’organisme certificateur ne conseille pas.'
      ]
    ]
  },
  {
    n: 'Transports Rival, transporteur routier',
    c: 'Transports Rival (600 salariés, 12 agences) a subi un rançongiciel l’an dernier. Le SMSI couvre le siège et le système de gestion des tournées. Les sauvegardes sont sur un NAS du siège.',
    qs: [
      [
        3,
        'Pour apprécier le risque rançongiciel, que faut-il d’abord avoir défini ?',
        [
          'Les critères de risque, dont les critères d’acceptation',
          'La liste des fournisseurs de NAS',
          'Le budget de l’audit de certification'
        ],
        '6.1.2 a : critères établis avant l’analyse et l’évaluation.'
      ],
      [
        4,
        'Quelle amélioration de la sauvegarde réduit le plus le risque rançongiciel ?',
        [
          'Ajouter une copie hors ligne ou immuable, stockée hors site',
          'Sauvegarder deux fois par jour sur le même NAS',
          'Acheter un NAS plus grand'
        ],
        'Les copies en ligne sont chiffrées par le rançongiciel.'
      ],
      [
        4,
        'Le responsable des tournées est-il le bon propriétaire du risque « indisponibilité du logiciel de tournées » ?',
        [
          'Oui, il a l’autorité et la responsabilité sur cette activité',
          'Non, ce doit être le RSSI',
          'Non, ce doit être l’auditeur interne'
        ],
        'Le propriétaire du risque est un responsable métier.'
      ],
      [
        5,
        'Quel indicateur montre l’efficacité du dispositif de sauvegarde ?',
        [
          'Le pourcentage de restaurations testées réussies',
          'Le nombre de NAS achetés',
          'Le nombre de pages de la procédure'
        ],
        'Efficacité = atteint son but : restaurer.'
      ],
      [
        6,
        'Après le rançongiciel, l’équipe a seulement réinstallé les postes. Que manque-t-il selon l’article 10.2 ?',
        [
          'L’analyse des causes et une action corrective dont l’efficacité est vérifiée',
          'Un communiqué de presse',
          'Une nouvelle politique générale'
        ],
        'Correction ≠ action corrective.'
      ]
    ]
  },
  {
    n: 'Mairie de Valbrune',
    c: 'La mairie de Valbrune (15 000 habitants, 220 agents) lance un SMSI sur l’état civil et la paie. Les agents n’ont jamais été sensibilisés. Le maire demande des résultats visibles en 6 mois.',
    qs: [
      [
        4,
        'Quelle exigence couvre la sensibilisation des agents ?',
        ['7.3 Sensibilisation', '9.2 Audit interne', '4.3 Domaine d’application'],
        'Politique, contribution, conséquences.'
      ],
      [
        3,
        'Quel objectif de sécurité respecte l’article 6.2 ?',
        [
          'Former 90 % des agents à l’hameçonnage avant le 30 juin',
          'Être plus sécurisés',
          'Ne plus avoir aucun incident pour toujours'
        ],
        'Mesurable, daté, cohérent avec la politique.'
      ],
      [
        5,
        'Que doit contenir le programme d’audit interne ?',
        [
          'Fréquence, méthodes, responsabilités, planification et compte rendu',
          'La liste des mots de passe des agents',
          'Le prix du certificat'
        ],
        '9.2.2.'
      ],
      [
        1,
        'Le registre d’état civil doit être exact et complet. Quelle propriété est en jeu ?',
        ['L’intégrité', 'La disponibilité', 'La non-répudiation'],
        'Exactitude et complétude.'
      ],
      [
        2,
        'La mairie n’a ni développement ni développement externalisé. Que peut-elle faire pour la mesure 8.30 ?',
        [
          'L’exclure en justifiant l’absence de développement externalisé',
          'L’appliquer obligatoirement',
          'La supprimer de la norme'
        ],
        'Exclusion factuelle, sans risque ni exigence qui l’impose.'
      ]
    ]
  },
  {
    n: 'Factulo, éditeur SaaS',
    c: 'Factulo (45 salariés) vend un logiciel de facturation en ligne. Il vient d’obtenir la certification ISO 27001. Le premier audit de surveillance approche ; trois NC mineures avaient été relevées à l’étape 2.',
    qs: [
      [
        7,
        'Quand a lieu au plus tard le premier audit de surveillance ?',
        [
          'Dans les 12 mois suivant la décision de certification',
          'Dans les 3 ans',
          'Seulement si un client le demande'
        ],
        'ISO/IEC 17021-1.'
      ],
      [
        7,
        'Que vérifiera l’auditeur au sujet des 3 NC mineures ?',
        [
          'La mise en œuvre et l’efficacité des actions correctives',
          'Rien, elles sont oubliées',
          'Qu’elles ont été transformées en observations'
        ],
        'Les plans d’actions acceptés sont vérifiés à l’audit suivant.'
      ],
      [
        6,
        'Un compte d’ancien développeur est trouvé actif. Quelle est la correction ?',
        [
          'Désactiver immédiatement le compte',
          'Automatiser la désactivation depuis le SIRH',
          'Former tous les développeurs'
        ],
        'Correction = traiter le symptôme ; l’automatisation est l’action corrective.'
      ],
      [
        5,
        'Quel élément d’entrée de la revue de direction a été ajouté en 2022 ?',
        [
          'Les modifications des besoins et attentes des parties intéressées',
          'Le chiffre d’affaires du trimestre',
          'La liste des congés'
        ],
        '9.3.2 c.'
      ],
      [
        4,
        'Factulo veut changer d’hébergeur cloud. Quelle mesure encadre la sortie du fournisseur actuel ?',
        [
          '5.23 Sécurité dans l’utilisation de services en nuage',
          '7.2 Entrées physiques',
          '6.1 Sélection des candidats'
        ],
        '5.23 couvre aussi la sortie (réversibilité).'
      ]
    ]
  }
];
const EXSC_ALL = EXSC.concat(EXSC_PECB);
const EXSC_ITEMS = EXSC_ALL.map((s, si) =>
  s.qs.map(([d, t, a, x], k) => ({
    ...q(`Étude de cas « ${s.n} » : ${s.c} ${t}`, a, x),
    id: `exsc:${si}:${k}`,
    dom: d,
    m: { t: 'Étude de cas', id: 'cas' }
  }))
);
