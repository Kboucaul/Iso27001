/**
 * Module : objectifs (6.2), planification des modifications (6.3) et informations documentées (7.5)
 */

M({
  id: 'objdoc',
  t: 'Objectifs, modifications et informations documentées',
  ic: 'doc',
  col: '#546e7a',
  ep: 'Domaine 3-4 · Planifier et mettre en œuvre',
  gens: ['kpi'],
  cours: `
# 1. 6.2 Les objectifs de sécurité de l'information
Les objectifs doivent :
- a) être **cohérents** avec la politique ;
- b) être **mesurables** (si possible) ;
- c) tenir compte des exigences applicables et des résultats de l'appréciation et du traitement des risques ;
- d) être **surveillés** (ajout 2022) ;
- e) être **communiqués** ;
- f) être **mis à jour** si nécessaire ;
- g) être disponibles sous forme d'**information documentée**.
Pour les atteindre, l'organisme détermine : **ce qui sera fait**, les **ressources**, le **responsable**, l'**échéance**, et **comment les résultats seront évalués**.
|Objectif SMART|Exemple|
|Spécifique|réduire les clics sur les liens de faux hameçonnage|
|Mesurable|taux de clic < 5 %|
|Atteignable|campagnes mensuelles + formation|
|Réaliste|cohérent avec le budget et la culture|
|Temporel|d'ici le 30 juin|
! « Améliorer la sécurité » n'est pas un objectif : ce n'est ni mesurable ni daté.

# 2. 6.3 Planification des modifications
Quand l'organisme décide de **modifier le SMSI**, il le fait **de manière planifiée** (nouvel article de 2022).
- Exemples : élargir le périmètre à un nouveau site, changer de méthode de risque, réorganiser le comité sécurité.
- On analyse le but et les conséquences, les ressources, les responsabilités, et on intègre la modification au plan.
- À ne pas confondre avec la **gestion des changements techniques** (Annexe A 8.32) ni avec 8.1 (maîtrise des changements planifiés en exploitation).

# 3. 7.5 Les informations documentées
Le SMSI comprend :
- a) les informations documentées **exigées par la norme** ;
- b) celles que l'organisme juge **nécessaires** à l'efficacité du SMSI.
L'étendue dépend de la taille, de la complexité des processus et de la compétence des personnes.
## 7.5.2 Création et mise à jour
Identification (titre, date, auteur, référence), format (langue, version logicielle, graphiques) et support (papier, électronique), **revue et approbation** quant à leur pertinence.
## 7.5.3 Maîtrise
- Disponibles et utilisables **là et quand** on en a besoin ;
- **protégées** (perte de confidentialité, usage inapproprié, perte d'intégrité) ;
- distribution, accès, récupération, utilisation, stockage, préservation, **maîtrise des modifications** (versions), **conservation** et élimination ;
- les documents d'**origine externe** nécessaires (normes, contrats, lois) sont identifiés et maîtrisés.

# 4. Les informations documentées exigées
|Article|Information documentée|
|4.3|domaine d'application du SMSI|
|5.2|politique de sécurité de l'information|
|6.1.2|processus d'appréciation des risques|
|6.1.3|processus de traitement des risques|
|6.1.3 d|Déclaration d'applicabilité|
|6.2|objectifs de sécurité de l'information|
|7.2|preuves des compétences|
|8.1|informations nécessaires pour avoir confiance dans le déroulement des processus|
|8.2|résultats des appréciations des risques|
|8.3|résultats du traitement des risques|
|9.1|résultats de la surveillance et de la mesure|
|9.2|programme d'audit et résultats des audits|
|9.3|résultats des revues de direction|
|10.2|nature des non-conformités, actions menées, résultats des actions correctives|
- On distingue souvent les informations à **tenir à jour** (documents : politique, processus) et celles à **conserver** comme preuves (enregistrements : résultats, preuves de compétence).
> Ne crée pas de document « pour l'auditeur » : chaque document doit servir. Trop de documents = SMSI de papier.

# 5. Pyramide documentaire
|Niveau|Contenu|
|1 Politique|intentions de la direction|
|2 Politiques thématiques et processus|règles par sujet, qui fait quoi|
|3 Procédures et modes opératoires|comment faire, pas à pas|
|4 Enregistrements|preuves : journaux, comptes rendus, formulaires remplis|
`,
  gloss: [
    ['Objectif de sécurité', 'Résultat à atteindre, cohérent avec la politique et mesurable si possible'],
    ['SMART', 'Spécifique, Mesurable, Atteignable, Réaliste, Temporel'],
    ['Planification des modifications', 'Exigence 6.3 de modifier le SMSI de façon planifiée'],
    ['Information documentée', 'Information à maîtriser et tenir à jour, avec son support'],
    ['Document', 'Information documentée tenue à jour (politique, procédure)'],
    ['Enregistrement', 'Information documentée conservée comme preuve'],
    ['Maîtrise des versions', 'Gestion des modifications d’un document (version, date, approbation)'],
    ['Document d’origine externe', 'Norme, contrat ou loi utilisé par le SMSI'],
    ['Procédure', 'Manière spécifiée de réaliser une activité'],
    ['Mode opératoire', 'Instruction détaillée, pas à pas'],
    ['Pyramide documentaire', 'Organisation des documents du plus général au plus détaillé'],
    ['Durée de conservation', 'Temps pendant lequel une information doit être gardée'],
    ['Approbation', 'Validation formelle d’un document avant diffusion'],
    ['Diffusion maîtrisée', 'Distribution d’un document aux seules personnes concernées'],
    ['Indicateur', 'Mesure qui permet de suivre l’atteinte d’un objectif'],
    ['Cible', 'Valeur à atteindre pour un indicateur'],
    ['Échéance', 'Date à laquelle l’objectif doit être atteint'],
    ['Ressources', 'Moyens humains, financiers et techniques nécessaires']
  ],
  ex: [
    q(
      'Quel objectif respecte le mieux l’article 6.2 ?',
      [
        'Passer de 60 % à 95 % de salariés formés au phishing d’ici le 31 décembre',
        'Améliorer la sécurité',
        'Être le meilleur en cybersécurité'
      ],
      'Mesurable, daté, cohérent avec la politique.'
    ),
    q(
      'Qu’a ajouté la version 2022 aux exigences sur les objectifs ?',
      [
        'Les objectifs doivent être surveillés',
        'Les objectifs doivent être validés par la CNIL',
        'Il faut au moins 10 objectifs'
      ],
      '6.2 d : « être surveillés ».'
    ),
    q(
      'L’organisme ajoute un nouveau site au périmètre du SMSI. Quel article demande de le faire de manière planifiée ?',
      ['6.3 Planification des modifications', '8.32 Gestion des changements', '10.1 Amélioration continue'],
      '6.3 vise les modifications du SMSI lui-même.'
    ),
    q(
      'Quelle information documentée est exigée par l’article 7.2 ?',
      ['Les preuves des compétences', 'Le plan de formation sur 5 ans', 'Les diplômes de la direction'],
      '7.2 d : conserver des informations documentées appropriées comme preuves des compétences.'
    ),
    q(
      'Que doit-on maîtriser pour les documents d’origine externe ?',
      ['Les identifier et les maîtriser (versions, accès)', 'Les réécrire entièrement', 'Les ignorer'],
      '7.5.3 : les documents externes nécessaires sont identifiés et maîtrisés.'
    ),
    q(
      'Une procédure obsolète est encore utilisée en production. Quelle exigence est en défaut ?',
      [
        '7.5.3 Maîtrise des informations documentées',
        '6.1.2 Appréciation des risques',
        '9.3 Revue de direction'
      ],
      'Maîtrise des modifications et retrait des versions périmées.'
    ),
    q(
      'Quelle information n’est PAS explicitement exigée sous forme documentée par l’ISO 27001 ?',
      ['L’analyse PESTEL des enjeux', 'La Déclaration d’applicabilité', 'Les résultats des audits internes'],
      'La norme n’impose aucune méthode pour 4.1, donc aucun document PESTEL obligatoire.'
    ),
    q(
      'Quel niveau de la pyramide documentaire contient les preuves (journaux, comptes rendus) ?',
      ['Les enregistrements', 'La politique', 'Les procédures'],
      'Niveau 4 : les enregistrements.'
    ),
    q(
      'Pour chaque objectif, que faut-il déterminer selon 6.2 ?',
      [
        'Ce qui sera fait, les ressources, le responsable, l’échéance, la méthode d’évaluation',
        'Uniquement le budget',
        'Le nom de l’auditeur'
      ],
      'Qui, quoi, avec quoi, quand, comment évaluer.'
    ),
    q(
      "L'étendue de la documentation d'un SMSI dépend notamment :",
      [
        'de la taille de l’organisme, de la complexité des processus et des compétences',
        'du nombre de pages de la norme',
        'du prix de la certification'
      ],
      'Note de l’article 7.5.1.'
    ),
    vf('Les objectifs de sécurité doivent être communiqués.', true, '6.2 e.'),
    vf(
      'Un SMSI conforme doit avoir au moins 100 documents.',
      false,
      'Aucun nombre minimum : seulement les informations exigées et celles jugées nécessaires.'
    ),
    vf('Les informations documentées doivent être protégées contre la perte d’intégrité.', true, '7.5.3 b.'),
    vf(
      'La gestion des changements techniques (8.32) et la planification des modifications du SMSI (6.3) sont la même exigence.',
      false,
      '6.3 = le système de management ; 8.32 = les systèmes d’information.'
    ),
    vf(
      'Les résultats de la surveillance et de la mesure doivent être conservés.',
      true,
      '9.1 : information documentée comme preuve des résultats.'
    ),
    tr(
      'Un objectif SMART est Spécifique, [Mesurable], Atteignable, Réaliste et [Temporel].',
      ['Secret', 'Technique'],
      'Méthode classique de formulation des objectifs.'
    ),
    tr(
      'Les informations documentées sont disponibles là et [quand] on en a besoin, et [protégées] de façon adéquate.',
      ['jamais', 'publiées'],
      '7.5.3.'
    ),
    rel(
      'Relie l’article à l’information documentée exigée',
      [
        ['4.3', 'Domaine d’application'],
        ['5.2', 'Politique de sécurité'],
        ['6.1.3', 'Déclaration d’applicabilité'],
        ['9.2', 'Programme et résultats d’audit'],
        ['10.2', 'Non-conformités et actions correctives']
      ],
      'Une partie des informations documentées obligatoires.'
    ),
    rel(
      'Relie le niveau documentaire à un exemple',
      [
        ['Politique', 'Politique générale signée par la direction'],
        ['Politique thématique', 'Politique de sauvegarde'],
        ['Procédure', 'Procédure de restauration pas à pas'],
        ['Enregistrement', 'Rapport du test de restauration du 12 mars']
      ],
      'La pyramide documentaire.'
    ),
    tri(
      'Exigé par la norme ou facultatif ?',
      {
        Exigé: ['Domaine d’application', 'DdA', 'Résultats des revues de direction', 'Preuves de compétence'],
        Facultatif: ['Analyse SWOT', 'Matrice RACI', 'Charte graphique des documents']
      },
      'Les facultatifs peuvent être utiles mais ne sont pas exigés explicitement.'
    ),
    ord(
      'Remets dans l’ordre la vie d’un document',
      [
        'Rédaction',
        'Revue',
        'Approbation',
        'Diffusion aux personnes concernées',
        'Mise à jour (nouvelle version)',
        'Retrait de l’ancienne version'
      ],
      'Création, mise à jour et maîtrise (7.5.2 et 7.5.3).'
    ),
    er('Les objectifs doivent être cohérents avec la {DdA|politique}.', '6.2 a.'),
    er(
      'Un rapport d’audit signé est un {document à tenir à jour|enregistrement à conserver}.',
      'C’est une preuve : un enregistrement.'
    ),
    cw(
      'Mots croisés : objectifs et documents',
      [
        ['SMART', 'Méthode pour écrire un objectif'],
        ['VERSION', 'Elle change à chaque mise à jour'],
        ['PROCEDURE', 'Comment faire'],
        ['PREUVE', 'Ce qu’apporte un enregistrement'],
        ['ECHEANCE', 'La date à tenir'],
        ['OBJECTIF', 'Article 6.2']
      ],
      'Articles 6.2, 6.3 et 7.5.'
    )
  ]
});
