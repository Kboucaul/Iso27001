/**
 * Module : la famille ISO/IEC 27000 et la structure harmonisée (domaine 1)
 */

M({
  id: 'normes',
  t: 'La famille ISO/IEC 27000 et la structure des normes',
  ic: 'book',
  col: '#3949ab',
  ep: 'Domaine 1 · Principes et concepts',
  gens: [],
  cours: `
# 1. ISO, IEC et le JTC 1/SC 27
- L'**ISO** (Organisation internationale de normalisation) et l'**IEC** (Commission électrotechnique internationale) publient ensemble les normes de sécurité de l'information.
- Elles sont préparées par le comité **ISO/IEC JTC 1/SC 27** (sécurité de l'information, cybersécurité et protection de la vie privée).
- En France, l'**AFNOR** publie les versions françaises (NF EN ISO/IEC 27001).
> Une norme est d'application **volontaire**. Elle devient obligatoire seulement si un contrat, un client ou une loi l'impose.

# 2. Les normes à connaître
|Norme|Contenu|Certifiable ?|
|ISO/IEC 27000|vue d'ensemble et vocabulaire du SMSI|non|
|ISO/IEC 27001|**exigences** du SMSI (articles 4 à 10 + Annexe A)|**oui**|
|ISO/IEC 27002|lignes directrices détaillées pour les 93 mesures|non|
|ISO/IEC 27003|recommandations pour mettre en œuvre le SMSI|non|
|ISO/IEC 27004|surveillance, mesure, analyse et évaluation|non|
|ISO/IEC 27005|gestion des risques de sécurité de l'information|non|
|ISO/IEC 27006-1|exigences pour les organismes qui certifient les SMSI|non (vise les certificateurs)|
|ISO/IEC 27007|lignes directrices pour l'audit des SMSI|non|
|ISO/IEC 27017|mesures pour les services en nuage|non (en complément)|
|ISO/IEC 27018|protection des données personnelles dans le cloud public|non (en complément)|
|ISO/IEC 27035|gestion des incidents de sécurité|non|
|ISO/IEC 27701|management de la protection de la vie privée (PIMS), norme autonome depuis 2025|oui|
|ISO 22301|management de la continuité d'activité|oui|
|ISO 31000|management du risque, principes généraux|non|
|ISO 19011|lignes directrices pour l'audit des systèmes de management|non|
|ISO/IEC 17021-1|exigences pour les organismes de certification de systèmes de management|non|
! Seule l'ISO/IEC 27001 contient des **exigences** (« doit », en anglais *shall*) pour un SMSI. La 27002 contient des **recommandations** (« il convient de », *should*). On ne se fait **pas** certifier ISO 27002.

# 3. L'ISO/IEC 27001:2022 en bref
- Publiée en **octobre 2022**, elle remplace la version 2013. Un amendement (**Amd 1:2024**) ajoute le **changement climatique** aux articles 4.1 et 4.2.
- Les certificats à la version 2013 ont pris fin le **31 octobre 2025** (fin de la période de transition de 3 ans).
- Articles 0 à 3 : introduction, domaine d'application, références, termes. **Articles 4 à 10 : les exigences**, toutes obligatoires.
- **Annexe A** : 93 mesures de référence, réparties en 4 thèmes.
|Thème de l'Annexe A|Numéros|Nombre|
|Mesures organisationnelles|5.1 à 5.37|37|
|Mesures liées aux personnes|6.1 à 6.8|8|
|Mesures physiques|7.1 à 7.14|14|
|Mesures technologiques|8.1 à 8.34|34|
- Par rapport à 2013 (114 mesures en 14 chapitres) : **11 nouvelles** mesures, 24 fusionnées, 58 mises à jour.
- Les 11 nouvelles : 5.7 renseignement sur les menaces, 5.23 services en nuage, 5.30 préparation des TIC pour la continuité, 7.4 surveillance physique, 8.9 gestion de la configuration, 8.10 suppression des informations, 8.11 masquage des données, 8.12 prévention de la fuite de données, 8.16 activités de surveillance, 8.23 filtrage web, 8.28 codage sécurisé.
> Aucune exclusion n'est possible dans les articles 4 à 10. Une mesure de l'Annexe A peut être exclue, mais seulement avec une **justification** dans la Déclaration d'applicabilité.

# 4. La structure harmonisée (ex-Annexe SL)
Toutes les normes ISO de systèmes de management récentes (9001, 14001, 22301, 27001, 45001…) suivent la même structure de 10 articles, avec un texte de base identique.
|Article|Titre|Étape PDCA|
|4|Contexte de l'organisation|Plan|
|5|Leadership|Plan|
|6|Planification|Plan|
|7|Support|Do|
|8|Fonctionnement (réalisation des activités opérationnelles)|Do|
|9|Évaluation des performances|Check|
|10|Amélioration|Act|
- Avantage : on peut construire un **système de management intégré** (qualité + sécurité + environnement) sans tout refaire.
- La version 2022 de la 27001 reprend la structure harmonisée de 2021 : ajout de l'article **6.3 Planification des modifications**, et précisions sur les processus (4.4) et les objectifs (6.2).

# 5. Le cycle PDCA (roue de Deming)
|Étape|Pour le SMSI|
|Plan (planifier)|contexte, périmètre, politique, appréciation et plan de traitement des risques, objectifs|
|Do (faire)|mettre en œuvre les mesures, former, communiquer, exploiter|
|Check (vérifier)|surveiller, mesurer, auditer, revue de direction|
|Act (agir)|corriger les non-conformités, améliorer en continu|
- La 27001:2022 ne cite plus le PDCA explicitement, mais sa structure l'applique.

# 6. Vocabulaire des normes
|Formulation|Sens|
|« doit » (shall)|exigence|
|« il convient de » (should)|recommandation|
|« peut » (may)|autorisation|
|« peut » (can)|possibilité ou capacité|
- **Information documentée** : information que l'organisme doit maîtriser et tenir à jour, et son support. Elle remplace les anciens mots « document » et « enregistrement ».
- **Organisme** : personne ou groupe ayant ses propres fonctions, responsabilités et autorités pour atteindre ses objectifs.
- **Partie intéressée** : personne ou organisme qui peut affecter, être affecté ou se sentir affecté par une décision ou une activité.
`,
  gloss: [
    ['ISO/IEC 27001', 'Norme d’exigences pour un SMSI, la seule certifiable de la famille'],
    ['ISO/IEC 27002', 'Recueil de lignes directrices pour les mesures de sécurité'],
    ['ISO/IEC 27005', 'Norme de recommandations sur la gestion des risques de sécurité de l’information'],
    ['ISO/IEC 27003', 'Recommandations pour mettre en œuvre un SMSI'],
    ['ISO/IEC 27004', 'Recommandations pour la surveillance et la mesure du SMSI'],
    ['ISO/IEC 27007', 'Lignes directrices pour l’audit des SMSI'],
    ['ISO/IEC 27006-1', 'Exigences pour les organismes qui auditent et certifient les SMSI'],
    ['ISO/IEC 27017', 'Mesures de sécurité pour les services en nuage'],
    ['ISO/IEC 27018', 'Protection des données personnelles dans le cloud public'],
    ['ISO/IEC 27701', 'Système de management de la protection de la vie privée (PIMS)'],
    ['ISO/IEC 27035', 'Gestion des incidents de sécurité de l’information'],
    ['ISO 22301', 'Système de management de la continuité d’activité'],
    ['ISO 31000', 'Principes et lignes directrices du management du risque'],
    ['ISO 19011', 'Lignes directrices pour l’audit des systèmes de management'],
    ['ISO/IEC 17021-1', 'Exigences pour les organismes de certification de systèmes de management'],
    ['Annexe A', 'Liste de référence des 93 mesures de sécurité de l’ISO 27001:2022'],
    [
      'Structure harmonisée',
      'Plan commun en 10 articles des normes de systèmes de management (ex-Annexe SL)'
    ],
    ['PDCA', 'Cycle Planifier, Faire, Vérifier, Agir (roue de Deming)'],
    ['Exigence', 'Besoin ou attente formulé, signalé par « doit »'],
    ['Recommandation', 'Bonne pratique conseillée, signalée par « il convient de »'],
    ['Information documentée', 'Information à maîtriser et tenir à jour, avec son support'],
    ['Organisme', 'Personne ou groupe ayant ses propres fonctions, responsabilités et autorités'],
    [
      'Partie intéressée',
      'Personne ou organisme pouvant affecter ou être affecté par une décision ou activité'
    ],
    ['Système de management', 'Ensemble d’éléments corrélés pour établir politiques, objectifs et processus'],
    ['Amendement 2024', 'Ajout du changement climatique aux articles 4.1 et 4.2 de l’ISO 27001'],
    ['SC 27', 'Sous-comité ISO/IEC qui rédige les normes de sécurité de l’information'],
    ['AFNOR', 'Organisme français de normalisation qui publie les versions NF'],
    [
      'Système de management intégré',
      'Système unique couvrant plusieurs normes (qualité, sécurité, environnement)'
    ]
  ],
  ex: [
    q(
      'Quelle norme une entreprise peut-elle faire certifier pour son système de management de la sécurité de l’information ?',
      ['ISO/IEC 27001', 'ISO/IEC 27002', 'ISO/IEC 27005'],
      'Seule la 27001 contient des exigences auditables. La 27002 et la 27005 sont des guides.'
    ),
    q(
      "Combien de mesures compte l'Annexe A de l'ISO/IEC 27001:2022 ?",
      ['93', '114', '133'],
      '93 mesures en 4 thèmes. 114, c’était la version 2013 ; 133, la version 2005.'
    ),
    q(
      "Combien de mesures de l'Annexe A sont nouvelles dans la version 2022 ?",
      ['11', '24', '58'],
      '11 nouvelles, 24 fusionnées, 58 mises à jour.'
    ),
    q(
      "Les mesures technologiques de l'Annexe A sont numérotées :",
      ['de 8.1 à 8.34', 'de 7.1 à 7.14', 'de 5.1 à 5.37'],
      '5 = organisationnelles, 6 = personnes, 7 = physiques, 8 = technologiques.'
    ),
    q(
      "Quel article de l'ISO 27001 correspond à l'étape « Check » du PDCA ?",
      ['Article 9 : évaluation des performances', 'Article 8 : fonctionnement', 'Article 10 : amélioration'],
      '9 = surveiller, mesurer, auditer, revue de direction : c’est la vérification.'
    ),
    q(
      'Quelle formulation signale une exigence dans une norme ISO ?',
      ['« doit »', '« il convient de »', '« peut »'],
      '« Doit » (shall) = exigence. « Il convient de » (should) = recommandation.'
    ),
    q(
      'Quelle norme donne des lignes directrices pour auditer spécifiquement un SMSI ?',
      ['ISO/IEC 27007', 'ISO/IEC 27004', 'ISO 22301'],
      'La 27007 complète l’ISO 19011 (audit de tout système de management) pour le cas du SMSI.'
    ),
    q(
      'Un hébergeur cloud veut montrer qu’il protège les données personnelles de ses clients. Quelle norme complète la 27001 sur ce point ?',
      ['ISO/IEC 27018', 'ISO/IEC 27035', 'ISO 19011'],
      'La 27018 traite la protection des données personnelles dans le cloud public.'
    ),
    q(
      'Quelle norme fixe les exigences applicables aux organismes qui certifient les SMSI ?',
      ['ISO/IEC 27006-1 (avec l’ISO/IEC 17021-1)', 'ISO/IEC 27003', 'ISO 31000'],
      'La 17021-1 vaut pour tout système de management ; la 27006-1 ajoute les spécificités du SMSI.'
    ),
    q(
      "Qu'a ajouté l'amendement 1 de 2024 à l'ISO/IEC 27001 ?",
      [
        'La prise en compte du changement climatique dans les articles 4.1 et 4.2',
        'Dix nouvelles mesures dans l’Annexe A',
        'Un article 11 sur l’intelligence artificielle'
      ],
      "L'organisme doit déterminer si le changement climatique est un enjeu pertinent, et les parties intéressées peuvent avoir des exigences à ce sujet."
    ),
    q(
      'Quel article a été ajouté par la structure harmonisée dans la version 2022 ?',
      ['6.3 Planification des modifications', '5.4 Responsabilités du DSI', '9.4 Audit fournisseur'],
      'Les modifications du SMSI doivent maintenant être réalisées de manière planifiée (6.3).'
    ),
    q(
      'Quelle mesure fait partie des 11 nouvelles mesures de 2022 ?',
      ['8.12 Prévention de la fuite de données', '5.15 Contrôle d’accès', '8.13 Sauvegarde des informations'],
      'La DLP (8.12) est nouvelle. Contrôle d’accès et sauvegarde existaient déjà en 2013.'
    ),
    q(
      "Peut-on exclure l'article 7.5 « Informations documentées » du SMSI ?",
      [
        'Non, les articles 4 à 10 sont tous obligatoires',
        'Oui, avec une justification dans la DdA',
        'Oui, si l’entreprise a moins de 50 salariés'
      ],
      'La DdA ne concerne que les mesures de l’Annexe A. Les exigences 4 à 10 ne sont jamais exclues.'
    ),
    q(
      "Jusqu'à quelle date un certificat ISO/IEC 27001:2013 restait-il valable ?",
      ['31 octobre 2025', '31 décembre 2022', '25 mai 2018'],
      'La période de transition de 3 ans après la publication d’octobre 2022 s’est terminée le 31 octobre 2025.'
    ),
    vf(
      "L'ISO/IEC 27002 est certifiable.",
      false,
      'La 27002 donne des recommandations détaillées pour chaque mesure. Elle sert à mettre en œuvre, pas à certifier.'
    ),
    vf(
      "L'ISO/IEC 27701:2025 peut être utilisée comme système de management autonome de la vie privée.",
      true,
      "Depuis l'édition 2025, la 27701 n'est plus une extension obligatoire de la 27001 : c'est une norme autonome et certifiable."
    ),
    vf(
      'La structure harmonisée permet d’intégrer ISO 9001 et ISO 27001 dans un même système de management.',
      true,
      'Même plan en 10 articles, même texte de base : on mutualise politique, audits, revues de direction, documentation.'
    ),
    vf(
      'Une norme ISO est toujours obligatoire en France.',
      false,
      'Elle est volontaire, sauf si une loi, un contrat ou un client l’exige.'
    ),
    vf(
      "Les articles 0 à 3 de l'ISO 27001 contiennent les exigences du SMSI.",
      false,
      'Ils présentent la norme (introduction, domaine, références, termes). Les exigences sont aux articles 4 à 10.'
    ),
    tr(
      "L'ISO 27001 contient des [exigences] ; l'ISO 27002 contient des [recommandations].",
      ['obligations légales', 'sanctions'],
      '« Doit » dans la 27001, « il convient de » dans la 27002.'
    ),
    tr(
      "L'Annexe A compte [37] mesures organisationnelles, [8] liées aux personnes, [14] physiques et [34] technologiques.",
      ['12', '20', '93'],
      '37 + 8 + 14 + 34 = 93.'
    ),
    tr(
      'Les normes de systèmes de management suivent la [structure harmonisée], anciennement appelée [Annexe SL].',
      ['Annexe A', 'roue de Deming'],
      'Même plan en 10 articles pour toutes les normes de systèmes de management.'
    ),
    rel(
      'Relie chaque norme à son sujet',
      [
        ['ISO/IEC 27005', 'Gestion des risques'],
        ['ISO/IEC 27004', 'Mesure et indicateurs'],
        ['ISO/IEC 27035', 'Gestion des incidents'],
        ['ISO 22301', 'Continuité d’activité'],
        ['ISO 19011', 'Audit des systèmes de management']
      ],
      'Ce sont les normes satellites les plus utiles pour un Lead Implementer.'
    ),
    rel(
      'Relie chaque étape du PDCA aux articles de la 27001',
      [
        ['Plan', 'Articles 4, 5 et 6'],
        ['Do', 'Articles 7 et 8'],
        ['Check', 'Article 9'],
        ['Act', 'Article 10']
      ],
      'Planifier (contexte, leadership, planification), faire (support, fonctionnement), vérifier (évaluation), agir (amélioration).'
    ),
    tri(
      'Certifiable ou non ?',
      {
        Certifiable: ['ISO/IEC 27001', 'ISO 22301', 'ISO/IEC 27701:2025'],
        'Pas certifiable': ['ISO/IEC 27002', 'ISO/IEC 27005', 'ISO 31000', 'ISO 19011']
      },
      'Les normes d’exigences sont certifiables ; les guides et lignes directrices ne le sont pas.'
    ),
    tri(
      'Range ces mesures dans leur thème',
      {
        Organisationnelles: [
          'Classification des informations',
          'Contrôle d’accès',
          'Contacts avec les autorités'
        ],
        Personnes: ['Sélection des candidats', 'Travail à distance'],
        Physiques: ['Bureau propre et écran vide', 'Sécurité du câblage'],
        Technologiques: ['Journalisation', 'Filtrage web']
      },
      'Thème 5 = organisationnelles, 6 = personnes, 7 = physiques, 8 = technologiques.'
    ),
    ord(
      "Remets les articles d'exigences de l'ISO 27001 dans l'ordre",
      [
        'Contexte de l’organisation',
        'Leadership',
        'Planification',
        'Support',
        'Fonctionnement',
        'Évaluation des performances',
        'Amélioration'
      ],
      'Articles 4 à 10 de la structure harmonisée.'
    ),
    er("L'ISO/IEC 27001:2022 compte {114|93} mesures dans son Annexe A.", '114, c’était la version 2013.'),
    er('Le texte « il convient de » exprime une {exigence|recommandation}.', '« Doit » = exigence.'),
    er(
      'La gestion des risques de sécurité de l’information est détaillée dans l’ISO/IEC {27004|27005}.',
      '27004 = mesure ; 27005 = risques.'
    ),
    cw(
      'Mots croisés : les normes',
      [
        ['ANNEXE', 'Elle liste les 93 mesures'],
        ['EXIGENCE', 'Elle s’écrit avec « doit »'],
        ['DEMING', 'Le nom de la roue PDCA'],
        ['AFNOR', 'Elle publie les normes françaises'],
        ['AUDIT', 'Sujet de l’ISO 19011'],
        ['CLIMAT', 'Ajouté en 2024 aux articles 4.1 et 4.2']
      ],
      'Le vocabulaire des normes.'
    )
  ]
});
