/**
 * Module : fonctionnement (article 8) — maîtrise opérationnelle, externalisation, fournisseurs, opérations de sécurité
 */

M({
  id: 'fonction',
  t: 'Fonctionnement : maîtrise opérationnelle et fournisseurs (article 8)',
  ic: 'gear',
  col: '#2e7d32',
  ep: 'Domaine 4 · Mettre en œuvre',
  gens: ['patch', 'dispo'],
  cours: `
# 1. 8.1 Planification et maîtrise opérationnelles
L'organisme **planifie, met en œuvre et maîtrise** les processus nécessaires pour satisfaire aux exigences et réaliser les actions de l'article 6 :
- en établissant des **critères** pour ces processus ;
- en mettant en œuvre la **maîtrise** des processus selon ces critères ;
- en conservant des informations documentées pour avoir **confiance** que les processus se sont déroulés comme prévu.
- Il maîtrise les **changements planifiés** et analyse les conséquences des changements **imprévus**, en agissant pour réduire les effets négatifs.
- Il s'assure que les **processus, produits ou services fournis par des prestataires externes** et pertinents pour le SMSI sont **maîtrisés** (formulation 2022).
> 8.1 est l'article du « faire » : appliquer réellement ce qui a été planifié, et en garder la preuve.

# 2. 8.2 et 8.3 en exploitation
- **8.2** : réaliser les appréciations des risques à **intervalles planifiés** et lors de **changements importants** ; conserver les résultats.
- **8.3** : mettre en œuvre le **plan de traitement** ; conserver les résultats.

# 3. Mettre en œuvre les mesures : la méthode
|Étape|Contenu|
|Concevoir|objectif de la mesure, exigences, options techniques|
|Planifier|responsable, budget, échéance, dépendances|
|Déployer|pilote sur un petit périmètre, puis généralisation|
|Documenter|procédure, enregistrements à produire|
|Former|utilisateurs et exploitants|
|Mesurer|indicateur d'efficacité (9.1)|
- Une mesure n'est « mise en œuvre » que si elle **fonctionne** et produit des **preuves**.

# 4. Les fournisseurs, tout au long du contrat
|Phase|Actions|
|Avant|identifier les fournisseurs critiques, évaluer leur sécurité (questionnaire, certification, audit)|
|Contrat|clauses : confidentialité, sécurité exigée, notification des incidents, droit d'audit, sous-traitance encadrée, localisation des données, réversibilité|
|Pendant|rapports de service, revues périodiques, indicateurs, gestion des changements du fournisseur|
|Fin|restitution et suppression des données, retrait des accès, réversibilité|
- Un fournisseur certifié ISO 27001 apporte de la confiance, mais il faut vérifier que **son périmètre** couvre bien le service acheté.

# 5. Les opérations de sécurité au quotidien
- **Gestion des vulnérabilités** : veille (avis du CERT-FR), scans, correctifs selon des délais par criticité.
|Criticité (score CVSS)|Délai cible courant|
|Critique (9 à 10)|quelques jours, en urgence si exploitée|
|Élevée (7 à 8,9)|2 à 4 semaines|
|Moyenne (4 à 6,9)|1 à 3 mois|
|Faible (0,1 à 3,9)|au fil de l'eau|
- Ces délais ne sont **pas imposés** par la norme : c'est l'organisme qui les fixe dans sa politique.
- **Exploitation** : procédures documentées (Annexe A 5.37), supervision, sauvegardes, gestion des capacités.
- **Changements** : processus formel (8.32), avec un circuit d'urgence encadré.
= Disponibilité (%) = (temps total − temps d'arrêt) / temps total × 100
- Exemple : 99,9 % sur un an = environ 8,76 heures d'arrêt maximum (8 760 h × 0,1 %).
`,
  gloss: [
    ['Maîtrise opérationnelle', 'Application contrôlée des processus selon des critères définis (8.1)'],
    ['Critères de processus', 'Règles que le processus doit respecter'],
    ['Changement planifié', 'Modification prévue et préparée'],
    ['Changement imprévu', 'Modification non anticipée dont il faut analyser les conséquences'],
    ['Prestataire externe', 'Organisme qui fournit un processus, produit ou service'],
    ['Fournisseur critique', 'Fournisseur dont la défaillance affecte fortement la sécurité ou l’activité'],
    ['Questionnaire de sécurité', 'Liste de questions pour évaluer un fournisseur'],
    ['Accord de niveau de service', 'Engagement contractuel sur la qualité du service (SLA)'],
    ['CVSS', 'Système de notation de la gravité des vulnérabilités (0 à 10)'],
    ['CERT-FR', 'Centre gouvernemental de veille, d’alerte et de réponse aux attaques informatiques'],
    ['Veille de sécurité', 'Suivi des vulnérabilités et menaces publiées'],
    ['Pilote', 'Déploiement test sur un petit périmètre avant généralisation'],
    ['Changement d’urgence', 'Changement accéléré mais encadré et tracé'],
    ['Disponibilité de service', 'Pourcentage du temps où le service fonctionne'],
    ['Supervision', 'Surveillance continue de l’état des systèmes'],
    ['Sous-traitance en cascade', 'Recours par le fournisseur à ses propres sous-traitants']
  ],
  ex: [
    q(
      'Que demande l’article 8.1 au sujet des processus externalisés ?',
      [
        'Qu’ils soient maîtrisés',
        'Qu’ils soient tous rapatriés en interne',
        'Qu’ils soient certifiés ISO 9001'
      ],
      'Les processus, produits ou services fournis par des prestataires externes et pertinents pour le SMSI doivent être maîtrisés.'
    ),
    q(
      'Un fournisseur cloud est certifié ISO 27001. Que faut-il vérifier ?',
      [
        'Que le périmètre de son certificat couvre bien le service acheté',
        'Rien, le certificat couvre tout',
        'Son chiffre d’affaires'
      ],
      'Un certificat ne vaut que pour son domaine d’application.'
    ),
    q(
      'Quelle clause contractuelle permet de récupérer ses données en fin de contrat ?',
      ['La réversibilité', 'La confidentialité', 'Le droit d’audit'],
      'Réversibilité : restitution et transfert des données.'
    ),
    q(
      'Un service a une disponibilité cible de 99,5 % sur 30 jours. Quel temps d’arrêt maximal ?',
      ['3,6 heures', '36 minutes', '15 heures'],
      '30 × 24 = 720 h ; 0,5 % × 720 = 3,6 h.'
    ),
    q(
      'Que faut-il conserver pour l’article 8.1 ?',
      [
        'Les informations nécessaires pour avoir confiance que les processus se sont déroulés comme prévu',
        'Tous les courriels de l’entreprise',
        'Rien de particulier'
      ],
      'Exemple : comptes rendus de revue des accès, rapports de tests de restauration.'
    ),
    q(
      'Une vulnérabilité critique (CVSS 9,8) touche le VPN exposé à Internet et elle est activement exploitée. Que faire ?',
      [
        'Appliquer le correctif en urgence via le circuit de changement d’urgence',
        'Attendre la prochaine fenêtre trimestrielle',
        'Ignorer car le VPN est chiffré'
      ],
      'Criticité et exploitation active : traitement prioritaire, tracé.'
    ),
    q(
      'Que signifie maîtriser un changement imprévu (8.1) ?',
      [
        'Analyser ses conséquences et agir pour réduire ses effets négatifs',
        'L’annuler systématiquement',
        'Le cacher à la direction'
      ],
      'Article 8.1.'
    ),
    q(
      'Quand une mesure peut-elle être considérée comme mise en œuvre ?',
      [
        'Quand elle fonctionne et produit des preuves',
        'Quand le bon de commande est signé',
        'Quand elle est écrite dans la DdA'
      ],
      'L’auditeur vérifie l’efficacité réelle.'
    ),
    q(
      'À la fin d’un contrat d’infogérance, quelle action est indispensable ?',
      [
        'Retirer les accès du prestataire et obtenir la restitution ou suppression des données',
        'Garder ses accès au cas où',
        'Ne rien faire'
      ],
      'La fin de relation est une phase à risque.'
    ),
    vf(
      'L’ISO 27001 impose de corriger toute vulnérabilité critique en 48 heures.',
      false,
      'La norme n’impose pas de délai : l’organisme les fixe selon ses risques.'
    ),
    vf("L'appréciation des risques doit être refaite lors de changements importants.", true, '8.2.'),
    vf(
      'Le droit d’audit permet au client de vérifier la sécurité de son fournisseur.',
      true,
      'Clause classique (Annexe A 5.20).'
    ),
    vf(
      'Les processus externalisés sont hors du SMSI et n’ont pas à être maîtrisés.',
      false,
      'Ils doivent être maîtrisés (8.1), même si l’activité est réalisée par un tiers.'
    ),
    tr(
      'Avec un fournisseur : évaluer [avant], encadrer par le [contrat], surveiller [pendant], organiser la [fin].',
      ['jamais', 'audit'],
      'Le cycle de vie fournisseur.'
    ),
    tr(
      'Disponibilité = (temps total − temps d’[arrêt]) / temps [total] × 100.',
      ['service', 'perdu'],
      'Formule de disponibilité.'
    ),
    rel(
      'Relie la clause contractuelle à son but',
      [
        ['Notification des incidents', 'Être prévenu vite en cas de problème'],
        ['Droit d’audit', 'Vérifier la sécurité du fournisseur'],
        ['Réversibilité', 'Changer de fournisseur sans perdre ses données'],
        ['Sous-traitance encadrée', 'Maîtriser les sous-traitants du fournisseur'],
        ['Localisation des données', 'Savoir dans quel pays sont les données']
      ],
      'Annexe A 5.20.'
    ),
    tri(
      'Phase de la relation fournisseur',
      {
        Avant: ['Questionnaire de sécurité', 'Vérification du certificat'],
        Pendant: ['Revue trimestrielle du service', 'Suivi des incidents du fournisseur'],
        Fin: ['Suppression des données', 'Retrait des accès']
      },
      'Avant, pendant, fin.'
    ),
    ord(
      'Remets dans l’ordre la mise en œuvre d’une mesure',
      [
        'Concevoir',
        'Planifier',
        'Déployer un pilote',
        'Généraliser',
        'Documenter et former',
        'Mesurer l’efficacité'
      ],
      'De l’idée à la preuve.'
    ),
    er(
      'Les délais de correction des vulnérabilités sont fixés par {la norme ISO 27001|l’organisme dans sa politique}.',
      'La norme n’impose pas de délai chiffré.'
    ),
    er('La maîtrise des processus externalisés est exigée par l’article {9.1|8.1}.', 'Article 8.1.'),
    num(
      'Un service a une disponibilité de 99,9 % sur une année de 8 760 heures. Combien d’heures d’arrêt au maximum ?',
      8.76,
      'h',
      0.01,
      '8 760 × 0,001 = 8,76 h.'
    ),
    cw(
      'Mots croisés : fonctionnement',
      [
        ['FOURNISSEUR', 'Prestataire externe'],
        ['CORRECTIF', 'Patch'],
        ['CVSS', 'Score de gravité'],
        ['REVERSIBILITE', 'Pour changer de fournisseur'],
        ['PILOTE', 'Premier déploiement test']
      ],
      'Article 8.'
    )
  ]
});
