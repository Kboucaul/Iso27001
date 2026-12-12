/**
 * Module : gestion des incidents et continuité (Annexe A 5.24 à 5.30, ISO/IEC 27035, ISO 22301)
 */

M({
  id: 'incidents',
  t: 'Gestion des incidents et continuité d’activité',
  ic: 'siren',
  col: '#e53935',
  ep: 'Domaine 4 · Mettre en œuvre',
  gens: ['delai72', 'rpo', 'restau'],
  cours: `
# 1. Le cycle de gestion des incidents (ISO/IEC 27035)
|Phase|Ce qu'on fait|Mesure de l'Annexe A|
|Planifier et préparer|politique, équipe de réponse, procédures, outils, contacts, exercices|5.24|
|Détecter et déclarer|alertes, signalements des utilisateurs|6.8, 8.16|
|Évaluer et décider|qualifier l'événement : incident ou non, gravité, priorité|5.25|
|Répondre|confiner, éradiquer, rétablir, notifier, communiquer|5.26|
|Tirer les enseignements|retour d'expérience, mise à jour des risques et des mesures|5.27|
- La **collecte des preuves** (5.28) se fait tout au long : copie de la mémoire, images disques, journaux, chaîne de traçabilité.

# 2. Répondre à un incident : le bon ordre
- 1. **Qualifier** et alerter la cellule de crise.
- 2. **Confiner** : isoler les machines touchées du réseau (débrancher le câble ou couper le Wi-Fi), bloquer les comptes compromis. Sans éteindre brutalement : on perdrait la mémoire vive (preuves).
- 3. **Préserver les preuves**.
- 4. **Éradiquer** : supprimer la cause (malware, porte dérobée, compte créé par l'attaquant), corriger la vulnérabilité.
- 5. **Rétablir** : restaurer depuis des sauvegardes **saines**, remettre en service progressivement, surveiller.
- 6. **Notifier** dans les délais (CNIL 72 h, NIS2 24 h / 72 h / 1 mois), porter plainte, prévenir l'assureur.
- 7. **Retour d'expérience**.
! Restaurer avant d'avoir éradiqué la cause, c'est se faire réinfecter. Payer la rançon ne garantit ni le déchiffrement ni l'absence de fuite, et l'ANSSI le **déconseille**.

# 3. Continuité d'activité
|Notion|Définition|
|BIA (bilan d'impact sur l'activité)|analyse des conséquences d'une interruption pour chaque activité, dans le temps|
|DMIA / MTPD|durée maximale d'interruption admissible d'une activité|
|RTO (durée maximale de reprise)|délai cible pour remettre en service un système|
|RPO (perte de données maximale admissible)|quantité maximale de données qu'on accepte de perdre, exprimée en durée|
|PCA (plan de continuité d'activité)|organisation pour continuer les activités essentielles pendant une crise|
|PRA (plan de reprise d'activité)|procédures pour redémarrer les systèmes après un sinistre|
= RPO atteint = temps écoulé depuis la dernière sauvegarde utilisable
= RTO réel = temps de détection et décision + temps de restauration + temps de vérification
- Exemple : sauvegarde chaque nuit à 2 h, sinistre à 17 h → 15 heures de données perdues. Si le RPO exigé est 4 h, il faut sauvegarder (ou répliquer) plus souvent.
- Le RTO doit être **inférieur** à la DMIA, sinon l'activité dépasse ce qu'elle peut supporter.
> **5.29** : maintenir la sécurité **pendant** la crise. **5.30** : préparer les **TIC** pour atteindre les objectifs de continuité issus du BIA, et **tester** les plans.

# 4. Tester les plans
|Type d'exercice|Principe|
|Revue documentaire|relire le plan à plusieurs|
|Exercice sur table|dérouler un scénario en salle, sans toucher aux systèmes|
|Test technique|restaurer réellement une sauvegarde, basculer sur le site de secours|
|Exercice grandeur nature|simuler la crise avec les équipes réelles|
- Un plan jamais testé est un plan qui ne marchera pas le jour J.
- L'ISO 22301 est la norme de référence pour un système de management de la continuité.

# 5. Les sauvegardes face aux rançongiciels
- Les rançongiciels cherchent d'abord à **chiffrer ou supprimer les sauvegardes** accessibles en ligne.
- Il faut au moins une copie **hors ligne** (déconnectée) ou **immuable**, et des comptes d'administration des sauvegardes **séparés** du domaine principal.
- Une rétention suffisamment longue permet de revenir à un point **antérieur à l'infection** (l'attaquant peut être présent plusieurs semaines avant de déclencher).
`,
  gloss: [
    ['Cellule de crise', 'Groupe qui pilote la réponse à un incident majeur'],
    ['Confinement', 'Isolement d’un système compromis pour stopper la propagation'],
    ['Éradication', 'Suppression de la cause de l’incident'],
    ['Rétablissement', 'Remise en service des systèmes à partir d’un état sain'],
    ['Qualification', 'Évaluation de la nature et de la gravité d’un événement'],
    ['CSIRT', 'Équipe de réponse aux incidents de sécurité'],
    ['Rançongiciel', 'Logiciel malveillant qui chiffre les données et exige une rançon'],
    ['Exfiltration', 'Vol de données vers l’extérieur'],
    ['BIA', 'Bilan d’impact sur l’activité'],
    ['DMIA', 'Durée maximale d’interruption admissible'],
    ['RTO', 'Durée maximale pour remettre un système en service'],
    ['RPO', 'Perte de données maximale admissible, exprimée en durée'],
    ['PCA', 'Plan de continuité d’activité'],
    ['PRA', 'Plan de reprise d’activité'],
    ['Exercice sur table', 'Simulation de crise en salle, sans toucher aux systèmes'],
    ['Site de secours', 'Site de repli pour reprendre l’activité'],
    ['Mémoire vive', 'Mémoire effacée à l’extinction, riche en preuves'],
    ['Image disque', 'Copie exacte d’un disque pour l’analyse'],
    ['Retour d’expérience', 'Analyse après incident pour s’améliorer (RETEX)'],
    ['Réplication', 'Copie continue des données vers un autre système'],
    ['Plainte', 'Démarche auprès de la police ou de la gendarmerie après une attaque']
  ],
  ex: [
    q(
      'Un poste est infecté par un rançongiciel. Quelle est la première action technique ?',
      [
        'Isoler le poste du réseau sans l’éteindre',
        'Éteindre brutalement tous les serveurs',
        'Restaurer la sauvegarde immédiatement'
      ],
      'Confiner sans perdre la mémoire vive. Restaurer trop tôt mène à la réinfection.'
    ),
    q(
      'Pourquoi ne faut-il pas restaurer avant d’avoir éradiqué la cause ?',
      [
        'Les systèmes restaurés seraient réinfectés',
        'La restauration est interdite par le RGPD',
        'Cela coûte trop cher'
      ],
      'La cause (accès de l’attaquant, vulnérabilité) est toujours présente.'
    ),
    q(
      'Sauvegarde chaque nuit à 1 h, sinistre à 14 h. Quelle quantité de données est perdue ?',
      ['13 heures', '1 heure', '24 heures'],
      'De 1 h à 14 h : 13 h de données depuis la dernière sauvegarde.'
    ),
    q(
      'Le RPO d’une activité est de 2 heures. Quelle solution convient ?',
      [
        'Sauvegarde ou réplication au moins toutes les 2 heures',
        'Sauvegarde hebdomadaire',
        'Sauvegarde mensuelle sur bande'
      ],
      'L’intervalle entre deux copies ne doit pas dépasser le RPO.'
    ),
    q(
      'Qu’est-ce que le RTO ?',
      [
        'La durée maximale pour remettre un système en service',
        'La quantité de données qu’on accepte de perdre',
        'Le délai de notification à la CNIL'
      ],
      'RTO = temps ; RPO = données perdues.'
    ),
    q(
      'D’où viennent les objectifs RTO et RPO ?',
      ['Du bilan d’impact sur l’activité (BIA)', 'Du fournisseur de sauvegarde', 'Du contrat de travail'],
      'Le BIA mesure l’impact d’une interruption dans le temps.'
    ),
    q(
      'Quelle mesure de l’Annexe A traite de la collecte des preuves ?',
      ['5.28', '5.24', '8.13'],
      '5.28 Collecte des preuves.'
    ),
    q(
      'Que recommande l’ANSSI au sujet du paiement d’une rançon ?',
      ['De ne pas payer', 'De payer rapidement', 'De négocier seul avec les attaquants'],
      'Le paiement ne garantit rien et finance les criminels.'
    ),
    q(
      'Pendant une crise, un administrateur propose de désactiver le pare-feu « pour aller plus vite ». Quelle mesure s’y oppose ?',
      ['5.29 Sécurité durant une perturbation', '8.6 Dimensionnement', '5.11 Restitution des actifs'],
      'La sécurité doit être maintenue pendant la perturbation.'
    ),
    q(
      'Quel exercice consiste à dérouler un scénario en salle sans toucher aux systèmes ?',
      ['L’exercice sur table', 'Le test technique de bascule', 'L’audit de certification'],
      'Utile pour tester la décision et la communication.'
    ),
    q(
      'La DMIA d’une activité est de 8 h ; le RTO prévu est de 12 h. Qu’en conclure ?',
      [
        'Le dispositif est insuffisant : le RTO doit être inférieur à la DMIA',
        'Tout va bien',
        'Il faut augmenter la DMIA à 24 h'
      ],
      'La reprise doit arriver avant que l’interruption ne devienne inacceptable.'
    ),
    q(
      'Après un incident, l’équipe met à jour l’appréciation des risques et ajoute une mesure. Quelle étape ?',
      ['Tirer des enseignements (5.27)', 'Évaluer l’événement (5.25)', 'Préparer (5.24)'],
      'Retour d’expérience.'
    ),
    vf(
      'Il faut éteindre brutalement une machine compromise pour préserver les preuves.',
      false,
      "L'extinction efface la mémoire vive. On isole d'abord du réseau, puis on collecte."
    ),
    vf(
      'Les rançongiciels cherchent souvent à détruire les sauvegardes accessibles en ligne.',
      true,
      'D’où l’importance d’une copie hors ligne ou immuable.'
    ),
    vf(
      'Un PRA jamais testé peut être considéré comme fiable.',
      false,
      'Seul un test réel prouve qu’il fonctionne (5.30).'
    ),
    vf(
      'Le RPO s’exprime en durée.',
      true,
      'Exemple : RPO de 4 heures = on accepte de perdre au plus 4 heures de données.'
    ),
    vf(
      'Un incident de sécurité peut devoir être notifié à la CNIL, à l’autorité NIS2 et à l’assureur.',
      true,
      'Les obligations sont multiples et ont chacune leurs délais.'
    ),
    tr(
      'Répondre : [confiner], [éradiquer], [rétablir], puis tirer les enseignements.',
      ['payer', 'formater'],
      'Le cœur de la réponse (5.26).'
    ),
    tr(
      'Le [RTO] fixe le délai de reprise ; le [RPO] fixe la perte de données admissible.',
      ['ALE', 'DdA'],
      'Les deux objectifs de continuité.'
    ),
    rel(
      'Relie la mesure de l’Annexe A à la phase',
      [
        ['5.24', 'Planifier et préparer'],
        ['5.25', 'Évaluer et décider'],
        ['5.26', 'Répondre'],
        ['5.27', 'Tirer les enseignements'],
        ['5.28', 'Collecter les preuves']
      ],
      'La gestion des incidents dans l’Annexe A.'
    ),
    rel(
      'Relie le sigle à sa définition',
      [
        ['BIA', 'Bilan d’impact sur l’activité'],
        ['PCA', 'Continuer les activités essentielles'],
        ['PRA', 'Redémarrer les systèmes'],
        ['RTO', 'Délai de reprise'],
        ['RPO', 'Perte de données admissible']
      ],
      'Le vocabulaire de la continuité.'
    ),
    ord(
      'Remets dans l’ordre la réponse à un rançongiciel',
      [
        'Qualifier et alerter la cellule de crise',
        'Isoler les machines touchées',
        'Préserver les preuves',
        'Éradiquer la cause',
        'Restaurer depuis des sauvegardes saines',
        'Faire le retour d’expérience'
      ],
      'Les notifications (CNIL, NIS2, plainte, assureur) se font en parallèle, dans les délais.'
    ),
    tri(
      'Bonne ou mauvaise réaction ?',
      {
        Bonne: [
          'Débrancher le câble réseau du poste infecté',
          'Changer les mots de passe depuis un poste sain',
          'Prévenir l’assureur',
          'Porter plainte'
        ],
        Mauvaise: [
          'Payer la rançon tout de suite',
          'Restaurer sans chercher la cause',
          'Publier l’attaque sur LinkedIn',
          'Formater les disques avant analyse'
        ]
      },
      'Confiner, préserver, éradiquer, rétablir, notifier.'
    ),
    er(
      'Le RPO mesure la {durée de reprise|perte de données admissible}.',
      'La durée de reprise, c’est le RTO.'
    ),
    er(
      'La mesure {5.29|5.30} prépare les TIC pour la continuité d’activité.',
      '5.29 = sécurité pendant la perturbation ; 5.30 = préparation des TIC.'
    ),
    num(
      'Restaurer 3 To à 500 Go par heure, puis 2 heures de vérification. Quel RTO réel (en heures), sans compter la détection ?',
      8,
      'h',
      0.01,
      '3 000 Go / 500 = 6 h de restauration + 2 h = 8 h.'
    ),
    cw(
      'Mots croisés : incidents et continuité',
      [
        ['CONFINER', 'Isoler pour stopper la propagation'],
        ['RANCON', 'Ce que réclame le rançongiciel'],
        ['PREUVE', 'À préserver avant d’éteindre'],
        ['BIA', 'Bilan d’impact'],
        ['RETEX', 'Retour d’expérience'],
        ['SECOURS', 'Site de repli']
      ],
      'Incidents et continuité.'
    )
  ]
});
