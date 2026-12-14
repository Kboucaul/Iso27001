/**
 * Module : lancer le projet SMSI (domaine 3)
 *
 * Phases du projet, engagement de la direction, business case, équipe, analyse d'écarts, conduite du changement.
 */

M({
  id: 'projet',
  t: 'Lancer le projet SMSI : direction, équipe, analyse d’écarts',
  ic: 'flag',
  col: '#c62828',
  ep: 'Domaine 3 · Planifier la mise en œuvre',
  gens: ['rosi', 'ecart', 'jours'],
  cours: `
# 1. Les grandes phases d'un projet SMSI
|Phase|Ce qu'on fait|Livrables|
|1. Initier|comprendre le besoin, obtenir l'accord de la direction, nommer l'équipe|business case, lettre de mission|
|2. Analyser|contexte, parties intéressées, analyse de l'existant (écarts)|rapport d'analyse d'écarts|
|3. Cadrer|périmètre, politique, rôles|domaine d'application, politique de sécurité|
|4. Gérer les risques|appréciation puis traitement des risques|rapport de risques, DdA, plan de traitement|
|5. Mettre en œuvre|mesures, documentation, formation, communication, exploitation|procédures, enregistrements|
|6. Surveiller|indicateurs, audit interne, revue de direction|tableau de bord, rapport d'audit, CR de revue|
|7. Améliorer et certifier|actions correctives, audit de certification|plan d'actions, certificat|
> Un SMSI se met en place en **projet**, puis vit en **processus** : le jour de la certification n'est pas la fin, c'est le début du cycle d'amélioration.

# 2. Obtenir l'engagement de la direction
Sans la direction, le projet échoue : budget, arbitrages et exemplarité viennent d'elle.
- Le **business case** (dossier d'opportunité) présente : les objectifs, les bénéfices (marchés gagnés, risques réduits, conformité), les coûts (personnel, outils, conseil, audit de certification), le planning et les risques du projet.
- On parle à la direction en termes **métier** : chiffre d'affaires protégé, clients exigeants, amendes évitées, pas en jargon technique.
= ROSI = (perte annuelle évitée − coût annuel de la mesure) / coût annuel de la mesure
= ALE (perte annuelle attendue) = SLE (perte par incident) × ARO (nombre d'incidents par an)
- Exemple : un incident coûte 200 000 € et survient en moyenne une fois tous les 4 ans (ARO = 0,25) → ALE = 50 000 €/an. Une mesure à 15 000 €/an qui divise l'ARO par 5 évite 40 000 €/an : ROSI = (40 000 − 15 000) / 15 000 ≈ 1,67, soit 167 %.

# 3. L'équipe du projet
|Rôle|Mission|
|Sponsor (membre de la direction)|porte le projet, arbitre, débloque les moyens|
|Comité de pilotage|valide les étapes, suit l'avancement, décide|
|Chef de projet SMSI (souvent le Lead Implementer)|planifie, coordonne, rend compte|
|RSSI|expertise sécurité, pilote ensuite le SMSI au quotidien|
|Propriétaires des risques et des actifs|décident pour leur périmètre, acceptent les risques|
|Correspondants métiers|relaient sur le terrain|
|DPO, juriste, RH, achats, services généraux|apportent leurs exigences et leurs processus|
- Le RSSI doit avoir une position qui lui permet d'alerter la direction sans conflit d'intérêts (il ne devrait pas dépendre uniquement du DSI qu'il contrôle).

# 4. L'analyse de l'existant (analyse d'écarts)
On compare la situation actuelle aux **exigences** de l'ISO 27001 (articles 4 à 10) et aux **mesures** de l'Annexe A.
- Méthodes : entretiens, revue documentaire, observation, questionnaires.
- On note chaque exigence avec une **échelle de maturité**, par exemple :
|Niveau|Signification|
|0 Inexistant|rien n'est fait|
|1 Initial|quelques pratiques, sans procédure standard|
|2 Géré|procédures uniformes, mais ni formation ni communication|
|3 Défini|procédures documentées et transmises en formation|
|4 Géré quantitativement|mesuré, surveillé, les écarts sont corrigés|
|5 Optimisé|amélioration continue et automatisation|
= Taux de conformité = exigences conformes / exigences évaluées × 100
- Le résultat (le **rapport d'écarts**) sert à estimer l'effort, le budget et le planning, et à fixer les priorités.
> L'analyse d'écarts ne remplace pas l'appréciation des risques : elle mesure un écart à un référentiel, pas un niveau de risque.

# 5. Planifier
- Découper en lots, avec des **jalons** (politique validée, DdA validée, premier audit interne, revue de direction, audit de certification).
- Un projet dure le plus souvent **6 à 12 mois** jusqu'au premier cycle d'audit (fourchette retenue par la formation PECB), davantage pour un grand périmètre ; aucune durée n'est imposée par la norme.
- Avant l'audit de certification, il faut avoir vu **tourner** le SMSI : au moins un audit interne complet et une revue de direction.
- Outils : diagramme de Gantt, registre des risques projet, comité mensuel.

# 6. Conduire le changement
- Le SMSI change des habitudes : mots de passe, accès, procédures, bureaux rangés. Il y aura des **résistances**.
- Leviers : expliquer le **pourquoi**, impliquer les métiers tôt, montrer l'exemple de la direction, former, célébrer les réussites.
- Une communication **planifiée** (article 7.4) accompagne chaque étape.

# 7. Pourquoi les projets échouent
- Pas de soutien réel de la direction (projet « de la DSI »).
- Périmètre trop large dès le départ.
- Trop de documents, pas assez d'appropriation (« SMSI de papier »).
- Mesures copiées d'un modèle, sans lien avec les risques.
- Aucun indicateur, donc aucune preuve de progrès.
`,
  gloss: [
    ['Business case', 'Dossier qui justifie le projet : bénéfices, coûts, risques, planning'],
    ['Sponsor', 'Membre de la direction qui porte et soutient le projet'],
    ['Comité de pilotage', 'Instance qui suit et valide les étapes du projet'],
    ['Chef de projet SMSI', 'Personne qui planifie, coordonne et rend compte du projet'],
    ['RSSI', 'Responsable de la sécurité des systèmes d’information'],
    ['Analyse d’écarts', 'Comparaison de l’existant avec les exigences d’un référentiel (gap analysis)'],
    ['Échelle de maturité', 'Grille de niveaux (0 à 5) pour noter une pratique'],
    ['Taux de conformité', 'Part des exigences évaluées qui sont satisfaites'],
    ['ALE', 'Perte annuelle attendue : SLE × ARO'],
    ['SLE', 'Perte attendue pour un seul incident'],
    ['ARO', 'Nombre attendu d’incidents par an'],
    ['ROSI', 'Retour sur investissement de sécurité'],
    ['Jalon', 'Étape clé datée d’un projet'],
    ['Diagramme de Gantt', 'Planning des tâches sous forme de barres dans le temps'],
    ['Conduite du changement', 'Actions pour faire adopter de nouvelles pratiques'],
    ['Lettre de mission', 'Document de la direction qui mandate le chef de projet'],
    ['Partie prenante du projet', 'Personne ou service concerné par le projet'],
    ['Maturité', 'Degré de formalisation et de maîtrise d’une pratique'],
    ['SMSI de papier', 'SMSI documenté mais pas appliqué dans les faits'],
    ['Lead Implementer', 'Professionnel qui pilote la mise en œuvre d’un SMSI']
  ],
  ex: [
    q(
      'Le DSI lance seul un projet ISO 27001 sans en parler au comité de direction. Quel est le principal risque ?',
      [
        'Manquer de soutien, de budget et d’arbitrages : le projet risque d’échouer',
        'Obtenir la certification trop vite',
        'Avoir trop de documents'
      ],
      "L'engagement de la direction est une exigence (5.1) et le premier facteur de succès."
    ),
    q(
      'Que contient un business case de projet SMSI ?',
      [
        'Objectifs, bénéfices, coûts, planning et risques du projet',
        'La liste des mots de passe administrateur',
        'Uniquement le prix du certificat'
      ],
      'Il sert à convaincre et à faire décider la direction.'
    ),
    q(
      "À quoi sert l'analyse d'écarts en début de projet ?",
      [
        'Mesurer la distance entre l’existant et les exigences de la norme pour estimer l’effort',
        'Calculer le niveau de chaque risque',
        'Remplacer l’audit de certification'
      ],
      'Elle évalue la conformité au référentiel et aide à dimensionner le projet. Les risques sont traités en 6.1.2.'
    ),
    q(
      'Des procédures uniformes existent, mais personne n’a été formé : sur l’échelle 0-5, quel niveau ?',
      ['2 Géré', '3 Défini', '4 Géré quantitativement'],
      '3 = documenté et transmis en formation ; 4 = mesuré et piloté.'
    ),
    q(
      'Qui accepte formellement les risques résiduels ?',
      ['Les propriétaires des risques', 'Le chef de projet SMSI', "L'auditeur de certification"],
      '6.1.3 f : les propriétaires des risques approuvent le plan de traitement et acceptent les risques résiduels.'
    ),
    q(
      'Avant l’audit de certification, que faut-il avoir réalisé au minimum ?',
      [
        'Au moins un audit interne et une revue de direction',
        'Trois années de fonctionnement',
        'Une certification ISO 9001'
      ],
      "L'auditeur vérifie que le SMSI fonctionne, y compris les processus de vérification (9.2, 9.3)."
    ),
    q(
      'Un incident coûte 80 000 € et arrive en moyenne une fois tous les 2 ans. Quelle est l’ALE ?',
      ['40 000 € par an', '160 000 € par an', '80 000 € par an'],
      'ARO = 0,5 ; ALE = 80 000 × 0,5 = 40 000 €.'
    ),
    q(
      'Quelle erreur fait souvent échouer un projet SMSI ?',
      [
        'Choisir un périmètre trop large dès le départ',
        'Commencer par une analyse d’écarts',
        'Nommer un sponsor à la direction'
      ],
      'On peut commencer par un périmètre maîtrisé, puis l’élargir.'
    ),
    q(
      'Qui porte le projet au niveau de la direction et arbitre en cas de blocage ?',
      ['Le sponsor', 'Un correspondant métier', 'Le prestataire d’hébergement'],
      'Le sponsor est membre de la direction.'
    ),
    q(
      'Comment présenter le projet à la direction ?',
      [
        'En termes métier : clients, chiffre d’affaires, amendes évitées',
        'En listant les ports réseau ouverts',
        'En citant les numéros de toutes les mesures'
      ],
      'La direction décide sur des enjeux métier.'
    ),
    q(
      'Sur 120 exigences évaluées, 78 sont conformes. Quel est le taux de conformité ?',
      ['65 %', '78 %', '42 %'],
      '78 / 120 × 100 = 65 %.'
    ),
    vf(
      'La norme impose une durée de 12 mois pour mettre en place un SMSI.',
      false,
      'Aucune durée n’est imposée. 6 à 12 mois est la fourchette habituelle retenue en formation.'
    ),
    vf(
      "L'analyse d'écarts remplace l'appréciation des risques.",
      false,
      'Ce sont deux démarches différentes : écart à un référentiel d’un côté, niveau de risque de l’autre.'
    ),
    vf(
      'Un RSSI rattaché uniquement au DSI peut se trouver en conflit d’intérêts.',
      true,
      'Il contrôle des systèmes gérés par son propre chef. Un rattachement à la direction générale ou aux risques est souvent préféré.'
    ),
    vf(
      'La conduite du changement fait partie du travail du Lead Implementer.',
      true,
      'Un SMSI change les habitudes : communication, formation et implication des métiers sont indispensables.'
    ),
    vf(
      'Un ROSI négatif signifie que la mesure coûte plus que la perte qu’elle évite.',
      true,
      'ROSI = (perte évitée − coût) / coût : négatif si le coût dépasse le gain.'
    ),
    tr(
      'ALE = [SLE] × [ARO], avec SLE la perte par incident et ARO le nombre d’incidents par [an].',
      ['ROSI', 'mois', 'RTO'],
      'Perte annuelle attendue.'
    ),
    tr(
      'Échelle de maturité : 0 inexistant, 1 [initial], 2 géré, 3 [défini], 4 géré [quantitativement], 5 optimisé.',
      ['certifié', 'audité'],
      'L’échelle à six niveaux présentée en formation.'
    ),
    rel(
      'Relie chaque phase à son livrable principal',
      [
        ['Initier', 'Business case approuvé'],
        ['Analyser', 'Rapport d’analyse d’écarts'],
        ['Cadrer', 'Domaine d’application et politique'],
        ['Gérer les risques', 'Déclaration d’applicabilité'],
        ['Surveiller', 'Rapport d’audit interne']
      ],
      'Les phases du projet et leurs livrables.'
    ),
    rel(
      'Relie le rôle à sa mission',
      [
        ['Sponsor', 'Porte le projet et arbitre'],
        ['Comité de pilotage', 'Valide les étapes'],
        ['Chef de projet', 'Planifie et coordonne'],
        ['Propriétaire du risque', 'Accepte le risque résiduel'],
        ['DPO', 'Apporte les exigences RGPD']
      ],
      'Qui fait quoi dans le projet.'
    ),
    ord(
      'Remets dans l’ordre les phases du projet',
      [
        'Obtenir l’accord de la direction',
        'Analyser le contexte et l’existant',
        'Définir le périmètre et la politique',
        'Apprécier et traiter les risques',
        'Mettre en œuvre les mesures',
        'Auditer et faire la revue de direction',
        'Passer l’audit de certification'
      ],
      'De l’initiation à la certification.'
    ),
    tri(
      'Facteur de succès ou d’échec ?',
      {
        Succès: [
          'Sponsor actif à la direction',
          'Périmètre réaliste',
          'Indicateurs suivis',
          'Métiers impliqués tôt'
        ],
        Échec: [
          'Projet « de la DSI » seule',
          'Modèles copiés sans lien avec les risques',
          'Documents jamais appliqués'
        ]
      },
      'Ce qui fait réussir ou échouer un SMSI.'
    ),
    er(
      'La perte annuelle attendue se calcule par ALE = SLE {+|×} ARO.',
      'On multiplie la perte par incident par la fréquence annuelle.'
    ),
    er(
      "L'analyse d'écarts compare l'existant aux {risques|exigences} de la norme.",
      'Écart à un référentiel = exigences.'
    ),
    num(
      'Une mesure coûte 20 000 € par an et évite 50 000 € de pertes par an. Calcule le ROSI en %.',
      150,
      '%',
      0.01,
      'ROSI = (50 000 − 20 000) / 20 000 = 1,5, soit 150 %.'
    ),
    cw(
      'Mots croisés : le projet',
      [
        ['SPONSOR', 'Il porte le projet à la direction'],
        ['JALON', 'Étape clé datée'],
        ['ECARTS', 'Ce que mesure la gap analysis'],
        ['MATURITE', 'Notée de 0 à 5'],
        ['GANTT', 'Planning en barres'],
        ['ROSI', 'Retour sur investissement de sécurité']
      ],
      'Le vocabulaire projet.'
    )
  ]
});
