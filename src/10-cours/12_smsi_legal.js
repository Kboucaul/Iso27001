/**
 * Module : le SMSI et le cadre légal (domaine 1)
 *
 * Système de management, approche processus, avantages, RGPD, NIS2, DORA.
 */

M({
  id: 'smsi',
  t: 'Le SMSI et le cadre légal (RGPD, NIS2, DORA)',
  ic: 'scale',
  col: '#5e35b1',
  ep: 'Domaine 1 · Principes et concepts',
  gens: ['delai72', 'amende'],
  cours: `
# 1. Qu'est-ce qu'un SMSI ?
Un **SMSI** (système de management de la sécurité de l'information, en anglais **ISMS**) est l'ensemble des politiques, processus, rôles, ressources et mesures qu'un organisme met en place pour **gérer ses risques** de sécurité de l'information et **s'améliorer en continu**.
- Ce n'est pas un logiciel ni un projet ponctuel : c'est une **façon de piloter** la sécurité, qui dure.
- Il repose sur une **approche par les risques** : on choisit les mesures selon les risques identifiés, pas selon une liste imposée.
- Il est **adapté à la taille** de l'organisme : le SMSI d'une start-up de 15 personnes n'a pas la même ampleur que celui d'une banque.
> Le SMSI fait partie des processus de l'organisme et de sa structure de management globale (ISO 27001, art. 0.1).

# 2. L'approche processus
Un **processus** est un ensemble d'activités qui transforme des éléments d'entrée en éléments de sortie.
- Le SMSI se décrit comme un ensemble de processus : appréciation des risques, gestion des incidents, gestion des accès, audit interne…
- Chaque processus a un **pilote**, des **entrées**, des **sorties**, des **indicateurs**.
- L'article **4.4** exige d'établir le SMSI « y compris les processus nécessaires et leurs interactions ».

# 3. Pourquoi mettre en place un SMSI ?
|Bénéfice|Exemple|
|Réduire les risques|moins d'incidents, impact limité quand ils surviennent|
|Se conformer|démontrer le respect du RGPD, de NIS2, de DORA ou des contrats|
|Gagner la confiance|répondre aux appels d'offres qui exigent la certification|
|Rationaliser|dépenser là où le risque est réel, pas partout|
|Responsabiliser|des rôles clairs, une direction impliquée|
- La certification est un **avantage concurrentiel**, mais le vrai bénéfice est la maîtrise des risques.

# 4. Le RGPD (règlement (UE) 2016/679)
Applicable depuis le **25 mai 2018** à tout traitement de **données à caractère personnel** (toute information se rapportant à une personne physique identifiée ou identifiable).
|Article|Ce qu'il impose|
|Art. 5|les principes : licéité, limitation des finalités, minimisation, exactitude, limitation de conservation, intégrité et confidentialité, responsabilité|
|Art. 25|protection des données dès la conception et par défaut|
|Art. 28|un contrat avec chaque sous-traitant, avec des clauses de sécurité|
|Art. 30|le registre des activités de traitement|
|Art. 32|des mesures techniques et organisationnelles de sécurité appropriées au risque|
|Art. 33|notifier une violation à l'autorité de contrôle (la **CNIL** en France) **dans les 72 heures** après en avoir pris connaissance, sauf si elle n'engendre pas de risque pour les personnes|
|Art. 34|informer les personnes concernées si la violation crée un **risque élevé** pour elles|
|Art. 35|une analyse d'impact (AIPD) pour les traitements à risque élevé|
|Art. 37|désigner un délégué à la protection des données (DPO) dans certains cas|
- Sanctions maximales : **20 M€ ou 4 % du chiffre d'affaires annuel mondial** (le montant le plus élevé) pour les manquements les plus graves ; 10 M€ ou 2 % pour d'autres (dont la sécurité, art. 32).
- Toute violation, même non notifiée, doit être **documentée** en interne (art. 33.5).
> Le SMSI aide à prouver la sécurité exigée par l'article 32, mais il ne remplace pas la conformité RGPD (droits des personnes, bases légales, registre…).

# 5. La directive NIS2 (directive (UE) 2022/2555)
- Elle élargit NIS1 à de nombreux secteurs : énergie, transports, santé, eau, banques, infrastructures numériques, administrations, services postaux, gestion des déchets, industrie, alimentation…
- Deux catégories : **entités essentielles** et **entités importantes**, selon le secteur et la taille.
- Les États membres devaient la transposer avant le **17 octobre 2024** ; chacun l'applique par sa propre loi (en France, sous la supervision de l'**ANSSI**).
- Article 21 : des **mesures de gestion des risques** minimales (politiques d'analyse des risques, gestion des incidents, continuité et sauvegardes, sécurité de la chaîne d'approvisionnement, gestion des vulnérabilités, évaluation de l'efficacité, hygiène et formation, cryptographie, sécurité RH et contrôle d'accès, MFA).
- Article 20 : les **organes de direction** approuvent les mesures, en supervisent la mise en œuvre, suivent une formation et peuvent être tenus **responsables**.
|Article 23 : notification d'un incident important|Délai|
|Alerte précoce|24 heures après en avoir eu connaissance|
|Notification de l'incident|72 heures|
|Rapport final|1 mois après la notification|
- Amendes maximales : entités essentielles **10 M€ ou 2 %** du CA mondial ; entités importantes **7 M€ ou 1,4 %**.
> Un SMSI ISO 27001 couvre une grande partie de l'article 21. Mais NIS2 a ses propres délais de notification : ils s'ajoutent à ceux du RGPD.

# 6. DORA (règlement (UE) 2022/2554)
- Résilience opérationnelle numérique du **secteur financier** : banques, assurances, sociétés d'investissement, prestataires de crypto-actifs… et leurs **prestataires TIC critiques**.
- Applicable depuis le **17 janvier 2025**.
- Cinq piliers : gestion des risques TIC, gestion et notification des incidents majeurs, tests de résilience (dont tests de pénétration fondés sur la menace), gestion des risques liés aux prestataires TIC, partage d'informations.
- C'est un **règlement** : il s'applique directement, sans transposition.

# 7. Autres textes utiles en France
- **Loi Informatique et Libertés** (1978, modifiée) : complète le RGPD en droit français.
- **LPM** (loi de programmation militaire) : obligations de sécurité pour les **OIV** (opérateurs d'importance vitale).
- **HDS** : certification obligatoire pour héberger des données de santé.
- **Code pénal** (art. 323-1 et suivants) : l'accès frauduleux à un système d'information est un délit.
- **SecNumCloud** : qualification de l'ANSSI pour les offres cloud de confiance.
`,
  gloss: [
    ['SMSI', 'Système de management de la sécurité de l’information'],
    ['ISMS', 'Information Security Management System, nom anglais du SMSI'],
    ['Processus', 'Ensemble d’activités qui transforme des éléments d’entrée en éléments de sortie'],
    ['Approche par les risques', 'Choix des mesures selon les risques identifiés'],
    ['RGPD', 'Règlement européen sur la protection des données personnelles, applicable depuis mai 2018'],
    [
      'Donnée à caractère personnel',
      'Information se rapportant à une personne physique identifiée ou identifiable'
    ],
    [
      'Violation de données',
      'Incident entraînant la destruction, la perte, l’altération ou la divulgation non autorisée de données personnelles'
    ],
    ['CNIL', 'Autorité de contrôle française pour la protection des données'],
    ['DPO', 'Délégué à la protection des données'],
    ['AIPD', 'Analyse d’impact relative à la protection des données (art. 35 RGPD)'],
    ['Registre des traitements', 'Liste des activités de traitement exigée par l’article 30 du RGPD'],
    [
      'Sous-traitant (RGPD)',
      'Organisme qui traite des données personnelles pour le compte du responsable de traitement'
    ],
    ['Responsable de traitement', 'Organisme qui détermine les finalités et les moyens du traitement'],
    ['NIS2', 'Directive européenne de 2022 sur un niveau élevé commun de cybersécurité'],
    ['Entité essentielle', 'Catégorie NIS2 la plus exposée, soumise à une supervision renforcée'],
    ['Entité importante', 'Catégorie NIS2 soumise à une supervision a posteriori'],
    ['Alerte précoce', 'Premier signalement NIS2, dans les 24 heures'],
    ['DORA', 'Règlement européen sur la résilience opérationnelle numérique du secteur financier'],
    [
      'Prestataire TIC critique',
      'Fournisseur de services numériques essentiel pour le secteur financier (DORA)'
    ],
    ['ANSSI', 'Agence nationale de la sécurité des systèmes d’information'],
    ['OIV', 'Opérateur d’importance vitale, soumis à la LPM'],
    ['HDS', 'Hébergement de données de santé, certification obligatoire en France'],
    ['Minimisation', 'Principe RGPD : ne collecter que les données nécessaires'],
    ['Privacy by design', 'Protection des données dès la conception (art. 25 RGPD)'],
    ['SecNumCloud', 'Qualification de l’ANSSI pour les services cloud de confiance'],
    ['Responsabilité (accountability)', 'Obligation de pouvoir démontrer sa conformité']
  ],
  ex: [
    q(
      'Un hôpital découvre lundi à 9 h une fuite de dossiers patients. Au plus tard quand doit-il notifier la CNIL selon le RGPD ?',
      ['Jeudi à 9 h (72 heures)', 'Mardi à 9 h (24 heures)', 'Dans un délai d’un mois'],
      "Art. 33 : 72 heures après en avoir pris connaissance. 24 h, c'est l'alerte précoce NIS2 ; 1 mois, le rapport final NIS2."
    ),
    q(
      "Selon NIS2, dans quel délai faut-il envoyer l'alerte précoce d'un incident important ?",
      ['24 heures', '72 heures', '1 semaine'],
      'Alerte précoce sous 24 h, notification sous 72 h, rapport final sous 1 mois.'
    ),
    q(
      'Quel est le montant maximal de l’amende RGPD pour les manquements les plus graves ?',
      [
        '20 M€ ou 4 % du CA mondial, le plus élevé des deux',
        '10 M€ ou 2 % du CA mondial, le plus faible',
        '1 M€ fixe'
      ],
      'Art. 83.5 : 20 M€ ou 4 % du chiffre d’affaires annuel mondial, le montant le plus élevé étant retenu.'
    ),
    q(
      'Qu’est-ce qu’un SMSI ?',
      [
        'Un système de management pour gérer les risques de sécurité de l’information et s’améliorer en continu',
        'Un logiciel de supervision de la sécurité',
        'Un audit annuel réalisé par l’ANSSI'
      ],
      "Le SMSI est une façon de piloter : politiques, processus, rôles, mesures, amélioration continue. Ce n'est pas un outil."
    ),
    q(
      'À quel secteur s’applique le règlement DORA ?',
      [
        'Le secteur financier et ses prestataires TIC critiques',
        'Les hôpitaux publics',
        'Toutes les entreprises de plus de 50 salariés'
      ],
      'DORA vise banques, assurances, sociétés d’investissement… et leurs prestataires TIC critiques.'
    ),
    q(
      'Depuis quand le règlement DORA est-il applicable ?',
      ['17 janvier 2025', '25 mai 2018', '17 octobre 2024'],
      '25 mai 2018 = RGPD ; 17 octobre 2024 = date limite de transposition de NIS2.'
    ),
    q(
      'Un sous-traitant héberge les données RH d’une entreprise. Quel article du RGPD impose un contrat avec des clauses de sécurité ?',
      ['Article 28', 'Article 33', 'Article 37'],
      'Art. 28 : contrat entre responsable de traitement et sous-traitant. 33 = notification ; 37 = DPO.'
    ),
    q(
      'Selon NIS2, qui doit approuver les mesures de gestion des risques de cybersécurité ?',
      ['Les organes de direction', 'Le DSI seul', "L'ANSSI"],
      'Article 20 : la direction approuve, supervise, se forme et peut être tenue responsable.'
    ),
    q(
      'Une violation de données personnelles ne présente aucun risque pour les personnes (données chiffrées, clé non compromise). Que faut-il faire ?',
      [
        'La documenter en interne, sans forcément la notifier',
        'La notifier à la CNIL et à toutes les personnes',
        'Rien, elle n’a pas d’importance'
      ],
      "Art. 33.1 : pas de notification si pas de risque. Mais l'art. 33.5 impose de documenter toute violation."
    ),
    q(
      'Quel article du RGPD exige des mesures techniques et organisationnelles de sécurité adaptées au risque ?',
      ['Article 32', 'Article 25', 'Article 30'],
      'Art. 32 = sécurité du traitement. Un SMSI ISO 27001 aide fortement à le démontrer.'
    ),
    q(
      'Quelle différence entre NIS2 et DORA ?',
      [
        'NIS2 est une directive à transposer ; DORA est un règlement d’application directe',
        'NIS2 vise la finance, DORA la santé',
        'Il n’y a aucune différence'
      ],
      "Une directive passe par une loi nationale ; un règlement s'applique directement dans tous les États membres."
    ),
    q(
      'Quel article de l’ISO 27001 exige d’établir le SMSI « y compris les processus nécessaires et leurs interactions » ?',
      ['4.4', '5.2', '8.1'],
      '4.4 Système de management de la sécurité de l’information.'
    ),
    vf(
      'Une certification ISO 27001 suffit à prouver la conformité complète au RGPD.',
      false,
      'Elle aide pour la sécurité (art. 32) mais ne couvre pas les bases légales, les droits des personnes, le registre, les durées de conservation…'
    ),
    vf(
      'Le SMSI doit être proportionné à la taille et aux besoins de l’organisme.',
      true,
      "La norme s'applique à tout organisme, quelle que soit sa taille ; l'ampleur du SMSI suit ses risques et son contexte."
    ),
    vf(
      'Selon NIS2, les dirigeants peuvent être tenus responsables des manquements en cybersécurité.',
      true,
      'Article 20 : responsabilité des organes de direction, avec obligation de formation.'
    ),
    vf(
      'Un incident peut devoir être notifié à la fois à la CNIL (RGPD) et à l’autorité NIS2.',
      true,
      'Les obligations se cumulent : une fuite de données personnelles dans une entité NIS2 déclenche les deux.'
    ),
    vf(
      'Le délai de 72 heures du RGPD court à partir du début de l’attaque, même si on ne l’a pas encore détectée.',
      false,
      '72 heures « après en avoir pris connaissance » : le délai part de la découverte.'
    ),
    tr(
      'Le RGPD impose de notifier une violation à l’autorité de contrôle dans les [72] heures, et NIS2 impose une alerte précoce sous [24] heures.',
      ['48', '12', '96'],
      'Les deux délais partent de la prise de connaissance.'
    ),
    tr(
      'NIS2 distingue les entités [essentielles] et les entités [importantes].',
      ['critiques', 'vitales', 'principales'],
      'La supervision est plus stricte pour les entités essentielles.'
    ),
    tr(
      'Un SMSI repose sur une approche par les [risques] et vise l’[amélioration] continue.',
      ['coûts', 'sanctions'],
      'Deux idées clés du SMSI.'
    ),
    rel(
      'Relie chaque texte à son objet',
      [
        ['RGPD', 'Données personnelles'],
        ['NIS2', 'Cybersécurité des entités essentielles et importantes'],
        ['DORA', 'Résilience numérique du secteur financier'],
        ['LPM', 'Opérateurs d’importance vitale'],
        ['HDS', 'Hébergement de données de santé']
      ],
      'Chaque texte a son champ ; un SMSI aide à répondre à plusieurs à la fois.'
    ),
    rel(
      'Relie chaque article du RGPD à son contenu',
      [
        ['Art. 28', 'Contrat avec le sous-traitant'],
        ['Art. 30', 'Registre des traitements'],
        ['Art. 32', 'Sécurité du traitement'],
        ['Art. 33', 'Notification à l’autorité sous 72 h'],
        ['Art. 34', 'Information des personnes en cas de risque élevé']
      ],
      'Les articles du RGPD les plus utiles en sécurité.'
    ),
    ord(
      'Remets dans l’ordre les notifications NIS2 d’un incident important',
      [
        'Alerte précoce (24 h)',
        'Notification de l’incident (72 h)',
        'Rapport intermédiaire si demandé',
        'Rapport final (1 mois)'
      ],
      'Article 23 de NIS2.'
    ),
    tri(
      'Directive ou règlement ?',
      {
        Directive: ['NIS2'],
        Règlement: ['RGPD', 'DORA']
      },
      'Une directive se transpose ; un règlement s’applique directement.'
    ),
    er('Le RGPD est applicable depuis le {17 janvier 2025|25 mai 2018}.', '17 janvier 2025, c’est DORA.'),
    er(
      'En France, l’autorité de contrôle du RGPD est {l’ANSSI|la CNIL}.',
      "L'ANSSI est l'autorité de cybersécurité (NIS2) ; la CNIL protège les données personnelles."
    ),
    er(
      'Selon NIS2, le rapport final est remis {72 heures|1 mois} après la notification.',
      '72 h, c’est la notification ; le rapport final arrive au plus tard un mois après.'
    ),
    cw(
      'Mots croisés : SMSI et réglementation',
      [
        ['CNIL', 'Autorité française de protection des données'],
        ['ANSSI', 'Agence nationale de cybersécurité'],
        ['DORA', 'Règlement pour la finance'],
        ['PROCESSUS', 'Transforme des entrées en sorties'],
        ['VIOLATION', 'Atteinte aux données personnelles'],
        ['REGISTRE', 'Liste des traitements (art. 30)']
      ],
      'Le vocabulaire réglementaire.'
    )
  ]
});
