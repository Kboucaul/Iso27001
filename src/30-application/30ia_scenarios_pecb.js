/**
 * Études de cas « façon examen » sur les notions de la formation (scénarios rédigés pour l'application)
 *
 * Même format que EXSC (30j_scenarios.js) : [domaine, question, [bonne réponse, leurre, leurre], explication].
 * Ces scénarios entrent dans l'examen blanc et dans l'atelier « Quiz par section ».
 */

const EXSC_PECB = [
  {
    n: 'Polyglotte, agence de traduction',
    c: 'Polyglotte (90 salariés, Bordeaux) traduit des contrats et des dossiers médicaux pour des clients européens. Pour rassurer ses clients et respecter le RGPD, la direction lance un SMSI. L’équipe projet réunit l’informatique, le juridique, la qualité et le service client. Elle retient comme périmètre les équipes et outils que les traducteurs considèrent eux-mêmes comme « la production », puis s’appuie sur les plannings et les applications de bureautique pour préciser les limites. Elle fait le point sur les forces et faiblesses internes et sur les opportunités et menaces du marché. Les entretiens révèlent un logiciel de traduction à l’ergonomie confuse, à l’origine de nombreuses erreurs de saisie, et des traducteurs freelances jamais sensibilisés à la sécurité.',
    qs: [
      [
        3,
        'En reprenant les limites que les traducteurs utilisent eux-mêmes, quelle approche l’équipe applique-t-elle ?',
        ['L’approche réaliste', 'L’approche commune', 'L’approche ad hoc'],
        'L’approche commune laisserait le responsable du programme choisir la limite selon ses objectifs d’analyse.'
      ],
      [
        3,
        'En s’appuyant sur les plannings et les applications de bureautique, quelle méthode pratique utilise-t-elle ?',
        ['Les limites temporelles', 'Les limites géographiques', 'Les limites physiques'],
        'Les limites temporelles reposent sur la gestion du temps et les applications de bureau ; les géographiques sur le site.'
      ],
      [
        1,
        'Dans ce scénario, quel élément est une menace pour la sécurité de l’information ?',
        [
          'Les erreurs de saisie des traducteurs',
          'L’ergonomie confuse du logiciel',
          'L’usage quotidien du logiciel'
        ],
        'L’ergonomie confuse est la vulnérabilité ; l’erreur de saisie est la menace qui l’exploite.'
      ],
      [
        3,
        'Quel outil l’équipe a-t-elle utilisé pour analyser le contexte ?',
        ['L’analyse SWOT', 'L’analyse PEST', 'Les cinq forces de Porter'],
        'Forces et faiblesses internes, opportunités et menaces externes.'
      ],
      [
        1,
        'Que révèle l’absence de sensibilisation des freelances ?',
        [
          'Une vulnérabilité dans les pratiques liées au personnel',
          'Une menace venant des concurrents',
          'Un risque résiduel déjà accepté'
        ],
        'C’est une faiblesse qu’une menace, comme l’hameçonnage, peut exploiter.'
      ]
    ]
  },
  {
    n: 'Datavéo, bureau d’études statistiques',
    c: 'Datavéo (220 salariés, Nantes) produit des études et des tableaux de bord pour des enseignes de distribution. La direction veut un SMSI pour répondre aux exigences de ses clients. Elle nomme Inès, la RSSI, cheffe de projet et compose l’équipe uniquement d’experts en cybersécurité. Inès dresse la liste des ressources : personnes, finances, installations, systèmes TIC, information ; elle ne retient ni les partenaires ni les fournisseurs. L’équipe décrit d’abord les processus et mesures en place, fixe ensuite une cible pour chaque mesure, puis mesure les écarts avec la norme. Inès rédige la politique de sécurité : elle en liste les composantes, écrit les sections et vérifie le format. Pour les risques, l’équipe utilise une échelle faible, moyen, élevé et justifie chaque note dans une note explicative.',
    qs: [
      [
        3,
        'Composer l’équipe uniquement d’experts en cybersécurité est-il une bonne pratique ?',
        [
          'Non : leur expertise est utile, mais l’équipe doit être pluridisciplinaire',
          'Oui : les profils non techniques ralentiraient les décisions',
          'Oui : la norme l’exige pour garantir la qualité'
        ],
        'Les métiers, les RH ou le juridique apportent une vision que les experts techniques n’ont pas.'
      ],
      [
        3,
        'La liste des ressources établie par Inès est-elle complète ?',
        [
          'Non : les partenaires et les fournisseurs font aussi partie des ressources à prévoir',
          'Oui : les fournisseurs relèvent uniquement des achats',
          'Non : il manque seulement le budget publicitaire'
        ],
        'Les ressources d’un SMSI incluent aussi partenaires, fournisseurs et transports.'
      ],
      [
        3,
        'L’équipe a-t-elle mené l’analyse des écarts dans le bon ordre ?',
        [
          'Oui : état actuel, puis cible, puis écarts avec la norme',
          'Non : il fallait fixer les cibles avant de regarder l’existant',
          'Non : une analyse des écarts n’est pas utile dans un SMSI'
        ],
        'C’est la démarche systématique présentée en formation.'
      ],
      [
        3,
        'Quelle étape de rédaction de la politique Inès a-t-elle oubliée ?',
        [
          'La validation auprès des parties intéressées',
          'L’ajout des références des produits de sécurité',
          'La signature par l’organisme de certification'
        ],
        'Les retours des parties intéressées assurent compréhension et adhésion.'
      ],
      [
        3,
        'Quelle technique d’analyse des risques l’équipe utilise-t-elle ?',
        ['Qualitative', 'Quantitative', 'Semi-quantitative'],
        'Des niveaux descriptifs, rendus reproductibles par des notes explicatives.'
      ]
    ]
  },
  {
    n: 'Hélio Énergies, installateur solaire',
    c: 'Hélio Énergies (400 salariés, présente en France, en Espagne et au Maroc) installe des centrales solaires. Après l’appréciation des risques, l’équipe SMSI limite les accès au strict besoin de chaque poste et ajoute l’authentification multifacteur sur les comptes à privilèges. La direction sépare les tâches incompatibles, comme la création d’un fournisseur et la validation de ses paiements. L’équipe prépare la façon de garder la sécurité au bon niveau pendant une catastrophe naturelle ou une cyberattaque. Elle rédige une politique thématique de sauvegarde et programme des copies chaque nuit. Faute d’analyse des coûts, certains chantiers manquent de moyens : la gestion des clés de chiffrement reste floue et aucune restauration n’a jamais été testée.',
    qs: [
      [
        2,
        'Prévoir le maintien de la sécurité pendant une catastrophe correspond à quelle catégorie de mesure ?',
        ['Organisationnelle', 'Physique', 'Technologique'],
        'C’est la mesure 5.29, dans le thème organisationnel.'
      ],
      [
        2,
        'Hélio pourra-t-elle garantir la récupération de ses données après un sinistre ?',
        [
          'Non : la mesure 8.13 exige aussi de tester les sauvegardes',
          'Oui : des copies quotidiennes suffisent',
          'Non : il lui manque seulement une politique de sauvegarde'
        ],
        'Une sauvegarde jamais restaurée n’apporte aucune garantie.'
      ],
      [
        2,
        'Quelle mesure la séparation entre création d’un fournisseur et validation de ses paiements illustre-t-elle ?',
        [
          '5.3 Séparation des tâches',
          '5.2 Fonctions et responsabilités',
          '5.4 Responsabilités de la direction'
        ],
        'Elle réduit fraude, erreur et contournement des contrôles.'
      ],
      [
        2,
        'Qu’a fait l’équipe pour rendre ses données récupérables ?',
        [
          'Elle a rédigé une politique de sauvegarde et programmé des copies régulières',
          'Elle a seulement acheté un second serveur',
          'Elle a seulement chiffré les postes de travail'
        ],
        'La politique et les copies sont là ; il manque les tests de restauration.'
      ],
      [
        4,
        'En négligeant l’analyse des coûts, quelle activité l’équipe a-t-elle mal menée ?',
        [
          'La préparation de la mise en œuvre des mesures',
          'La conception de l’architecture de sécurité',
          'L’évaluation de l’efficacité des mesures'
        ],
        'L’analyse des coûts fait partie de la préparation, avec les ressources et le calendrier.'
      ]
    ]
  },
  {
    n: 'Talento, cabinet de recrutement',
    c: 'Talento (60 salariés, Lille) gère des CV, des pièces d’identité et parfois des données bancaires de candidats. Son SMSI est en place et la direction lance un premier audit interne. Elle confie à Hugo la gestion du programme d’audit, y compris la détermination de ses ressources. Hugo fixe les objectifs du programme mais ne cherche pas ses risques et opportunités, estimant que l’entreprise évolue peu. Il prévoit de revoir les politiques et procédures, l’efficacité opérationnelle, l’usage des ressources et le respect des lois. Il évalue les preuves au regard des critères, rédige les constatations, puis formule les conclusions en tenant compte des objectifs. Talento analyse ensuite les causes profondes des non-conformités avant de choisir ses actions correctives.',
    qs: [
      [
        5,
        'Confier à Hugo la détermination des ressources du programme d’audit est-il conforme aux bonnes pratiques ?',
        [
          'Oui : la personne qui gère le programme détermine ses ressources',
          'Non : c’est le rôle exclusif du service financier',
          'Non : seule la direction peut le faire'
        ],
        'ISO 19011 : le responsable du programme établit, planifie, coordonne et dote le programme.'
      ],
      [
        5,
        'Hugo a-t-il raison de ne pas étudier les risques et opportunités du programme ?',
        [
          'Non : une fois les objectifs fixés, il faut déterminer et évaluer ces risques et opportunités',
          'Oui : c’est inutile dans un environnement stable',
          'Non : c’est l’auditeur de certification qui doit le faire'
        ],
        'Même dans un contexte stable, le programme a ses propres risques (compétences, disponibilité, délais…).'
      ],
      [
        5,
        'Laquelle de ces activités fait partie de ce qu’un auditeur interne doit planifier ?',
        [
          'L’examen de l’affectation et de l’usage des ressources',
          'L’enquête sur chaque réclamation client',
          'L’audit de toute la chaîne logistique'
        ],
        'Il planifie la revue des politiques, l’efficacité opérationnelle, l’usage des ressources et la conformité.'
      ],
      [
        6,
        'Analyser les causes profondes avant de choisir les actions correctives est-il la bonne démarche ?',
        [
          'Oui : on choisit les actions une fois les causes connues',
          'Non : on choisit d’abord les solutions',
          'Non : il faut corriger sans analyse'
        ],
        'Sans cause identifiée, l’action ne fait que traiter le symptôme.'
      ],
      [
        5,
        'Hugo a-t-il formulé ses conclusions correctement ?',
        [
          'Oui : il a tenu compte des objectifs de l’audit et de toutes les constatations',
          'Non : il devait les faire valider par le chef de projet SMSI',
          'Non : seule la direction peut rédiger des conclusions d’audit'
        ],
        'Preuves → constatations → conclusions, selon ISO 19011.'
      ]
    ]
  },
  {
    n: 'Clinéa, réseau de laboratoires d’analyses',
    c: 'Clinéa (12 laboratoires) reçoit un samedi une alerte de son outil de supervision : des connexions inhabituelles sur le serveur des résultats. Le technicien d’astreinte ouvre un ticket. Le coordonnateur des incidents analyse l’alerte, la corrèle avec d’autres journaux et conclut qu’il s’agit bien d’un incident. L’équipe de réponse enquête, isole le serveur et supprime le logiciel malveillant, puis remet le service en route à partir de sauvegardes saines. Un prestataire spécialisé collecte et analyse les traces pour une éventuelle plainte. Trois semaines plus tard, l’équipe se réunit pour tirer les enseignements de l’incident.',
    qs: [
      [
        4,
        'Quand le coordonnateur conclut que l’alerte est un vrai incident, dans quelle phase est-on ?',
        ['Apprécier et décider', 'Détecter et déclarer', 'Répondre'],
        'On y décide s’il s’agit d’un incident ou d’une fausse alerte.'
      ],
      [
        4,
        'Isoler le serveur puis supprimer le logiciel malveillant correspond à…',
        [
          'Le confinement puis l’éradication',
          'L’appréciation puis la décision',
          'La préparation puis la détection'
        ],
        'Dans la phase « répondre », quand l’incident est maîtrisé : confinement, éradication, reprise.'
      ],
      [
        4,
        'Faire appel à un prestataire pour collecter et analyser les traces est-il acceptable pour la mesure 5.28 ?',
        [
          'Oui : on peut développer cette compétence en interne ou la confier à des experts externes',
          'Non : la collecte de preuves doit toujours être interne',
          'Non : la criminalistique est interdite en dehors de la police'
        ],
        'L’important est une procédure définie, des personnes compétentes et des outils adaptés.'
      ],
      [
        4,
        'Que se serait-il passé si l’équipe de réponse n’avait pas maîtrisé l’incident ?',
        [
          'Il aurait fallu le faire remonter à l’équipe de gestion de crise',
          'Il aurait fallu clore le ticket',
          'Il aurait fallu attendre le prochain audit interne'
        ],
        'Escalade prévue par le processus de gestion des incidents.'
      ],
      [
        6,
        'La réunion de retour d’expérience a lieu trois semaines après. Quelle amélioration proposer ?',
        [
          'La tenir peu après la résolution, quand les faits sont encore frais',
          'La supprimer : l’incident est clos',
          'La remplacer par un audit de certification'
        ],
        'Pour un incident grave, on tire les leçons rapidement après sa résolution.'
      ]
    ]
  },
  {
    n: 'Flotto, éditeur SaaS de gestion de flottes',
    c: 'Flotto (75 salariés, Toulouse) édite un logiciel de gestion de véhicules hébergé chez un fournisseur cloud, en IaaS. L’équipe pense que la sécurité des systèmes d’exploitation des machines virtuelles relève du fournisseur. Dans sa DdA, elle exclut la mesure 6.7 Travail à distance alors que la moitié des développeurs travaillent de chez eux, « pour simplifier ». Une procédure interne écrit que les accès administrateurs « doivent » être revus chaque mois ; l’auditeur constate que la dernière revue date de cinq mois. Enfin, une mise à jour majeure a été déployée sans demande de changement ni revue après mise en œuvre.',
    qs: [
      [
        4,
        'En IaaS, qui doit sécuriser les systèmes d’exploitation des machines virtuelles ?',
        ['Flotto, le client', 'Le fournisseur cloud', 'L’organisme de certification'],
        'Le fournisseur sécurise le cloud ; le client sécurise ce qu’il y installe.'
      ],
      [
        3,
        'L’exclusion de la mesure 6.7 est-elle justifiée ?',
        [
          'Non : le télétravail existe, la mesure répond à un risque réel',
          'Oui : toute exclusion est libre si elle est écrite',
          'Oui : le télétravail ne concerne pas la sécurité'
        ],
        'Une exclusion doit reposer sur un motif fondé, par exemple un télétravail interdit.'
      ],
      [
        6,
        'La revue mensuelle des accès n’a pas eu lieu depuis cinq mois. Que retient l’auditeur ?',
        [
          'Une non-conformité : la procédure de Flotto fixe une exigence avec « doivent »',
          'Rien : la norme n’impose pas de fréquence',
          'Une simple bonne pratique non suivie'
        ],
        'En écrivant « doit », l’organisation crée une exigence de son SMSI.'
      ],
      [
        4,
        'Quelle étape de la gestion du changement manque aussi dans le déploiement de la mise à jour ?',
        [
          'La mesure des résultats par une revue après mise en œuvre',
          'L’achat d’un nouvel outil de ticketing',
          'La validation par l’organisme de certification'
        ],
        'Il manque aussi la demande et son examen.'
      ],
      [
        2,
        'Quelle mesure de l’Annexe A la mise à jour déployée sans contrôle met-elle en cause ?',
        [
          '8.32 Gestion des changements',
          '8.13 Sauvegarde des informations',
          '5.12 Classification des informations'
        ],
        'Les changements des systèmes doivent suivre une procédure de gestion des changements.'
      ]
    ]
  },
  {
    n: 'Logistra, transporteur frigorifique',
    c: 'Logistra (300 salariés, Rungis) vise la certification de son SMSI. Elle choisit un organisme qui audite déjà plusieurs transporteurs et qui parle français. Un auditeur proposé a été responsable informatique chez son principal concurrent jusqu’à l’an dernier. Lors de l’étape 1, l’équipe d’audit examine la documentation et la conception du système. À l’étape 2, elle relève deux non-conformités mineures et aucune majeure. Le directeur commercial prévoit déjà d’imprimer le logo de certification sur les camions et les caisses isothermes.',
    qs: [
      [
        7,
        'Logistra peut-elle demander le remplacement de l’auditeur proposé ?',
        [
          'Oui : avoir travaillé chez un concurrent important crée un conflit d’intérêts perçu',
          'Non : un audité ne peut jamais récuser un auditeur',
          'Oui : mais seulement s’il a audité un concurrent'
        ],
        'Un motif valable se signale au responsable de l’équipe et du programme d’audit.'
      ],
      [
        7,
        'Que vérifie principalement l’étape 1 ?',
        [
          'La conception du système, à travers la revue des informations documentées',
          'L’efficacité de toutes les mesures sur le terrain',
          'La satisfaction des clients'
        ],
        'L’efficacité est vérifiée à l’étape 2, sur site.'
      ],
      [
        7,
        'Avec deux non-conformités mineures, quelle suite est la plus probable ?',
        [
          'Une recommandation favorable sous réserve de plans d’actions correctives acceptés',
          'Une recommandation défavorable',
          'Un nouvel audit complet de l’étape 1'
        ],
        'Les actions seront souvent vérifiées lors de la surveillance.'
      ],
      [
        7,
        'Qui prendra la décision finale de certification ?',
        [
          'Le comité de certification de l’organisme',
          'Le responsable de l’équipe d’audit',
          'La direction de Logistra'
        ],
        'Les personnes qui décident sont distinctes de celles qui ont audité.'
      ],
      [
        7,
        'Que penser du projet de logo sur les camions et les caisses ?',
        [
          'C’est à éviter : la marque ne doit pas laisser croire qu’un produit ou un service matériel est certifié',
          'C’est recommandé pour valoriser la certification',
          'C’est obligatoire pour les transporteurs'
        ],
        'La certification porte sur le système de management, pas sur un produit.'
      ]
    ]
  },
  {
    n: 'Mécanova, fabricant de pièces',
    c: 'Mécanova (800 salariés, Saint-Étienne) a déployé son SMSI il y a un an. Pour mesurer la sensibilisation, elle suit le pourcentage de salariés présents aux sessions, puis le nombre de clics dans les campagnes d’hameçonnage simulées. Trois mois après la formation des administrateurs, les managers vérifient que les nouvelles consignes sont appliquées. La revue de direction annuelle se résume à une présentation des chiffres, sans décision. La DSI propose d’acheter un SIEM tout de suite ; le RSSI préfère attendre le cycle d’amélioration suivant. Les équipes ne revoient leurs procédures que lorsqu’un audit relève une non-conformité.',
    qs: [
      [
        5,
        'Le pourcentage de salariés présents aux sessions est une mesure…',
        ['de performance', 'd’efficacité', 'de maturité'],
        'Elle suit la réalisation de l’activité ; la baisse des clics mesure l’efficacité.'
      ],
      [
        4,
        'Vérifier trois mois après que les consignes sont appliquées correspond à quel niveau de Kirkpatrick ?',
        ['Comportement', 'Réaction', 'Apprentissage'],
        'On mesure le transfert au poste de travail.'
      ],
      [
        5,
        'Que manque-t-il à la revue de direction de Mécanova ?',
        [
          'Des décisions sur l’amélioration et les modifications du SMSI',
          'Un auditeur externe pour l’animer',
          'L’évaluation individuelle des salariés'
        ],
        'Article 9.3.3 : la revue produit des décisions.'
      ],
      [
        6,
        'Revoir les procédures seulement après une non-conformité est-il une bonne pratique ?',
        [
          'Non : il faut les évaluer et les mettre à jour régulièrement',
          'Oui : c’est la règle de la norme',
          'Oui : sinon l’auditeur ne trouve rien à relever'
        ],
        'Le SMSI doit suivre les évolutions de l’organisation, sans attendre un écart.'
      ],
      [
        6,
        'Le RSSI préfère prévoir le SIEM pour le cycle suivant. Que penser de ce choix ?',
        [
          'Il est cohérent : on démarre avec l’existant et on améliore ensuite',
          'Il est contraire à la norme qui impose un SIEM',
          'Il est risqué : le SIEM est obligatoire avant la certification'
        ],
        'Aucun outil n’est imposé ; les nouvelles technologies arrivent avec l’amélioration continue.'
      ]
    ]
  }
];
