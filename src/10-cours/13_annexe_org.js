/**
 * Module : Annexe A, mesures organisationnelles 5.1 à 5.37 (domaine 2)
 *
 * Le tableau des mesures est généré depuis CTRL (09_annexeA.js) ; exercices écrits + paires générées.
 */

const ctlTable = th =>
  '|N°|Mesure|À quoi elle sert|\n' +
  CTRL.filter(c => c.th === th)
    .map(c => `|${c.id}|${c.n}${c.nw ? ' (nouvelle)' : ''}|${c.but}|`)
    .join('\n');
// Paires « numéro → titre » par paquets de 5 (toujours les mêmes)
const ctlPairs = (th, title) => {
  const L = CTRL.filter(c => c.th === th),
    out = [];
  for (let i = 0; i + 4 < L.length; i += 5)
    out.push(
      rel(
        `${title} : relie le numéro à la mesure (${L[i].id} à ${L[i + 4].id})`,
        L.slice(i, i + 5).map(c => [c.id, c.n]),
        `Les mesures ${L[i].id} à ${L[i + 4].id} de l'Annexe A.`
      )
    );
  return out;
};

M({
  id: 'aorg',
  t: 'Annexe A : les 37 mesures organisationnelles',
  ic: 'org',
  col: '#2457c5',
  ep: 'Domaine 2 · Exigences et mesures',
  gens: [],
  cours: `
# 1. Vue d'ensemble
Les mesures organisationnelles (thème 5) sont les plus nombreuses : **37 sur 93**. Elles touchent la gouvernance, les actifs, les accès, les fournisseurs, les incidents, la continuité et la conformité.
${ctlTable('O')}
> Retiens les blocs : 5.1-5.8 gouvernance · 5.9-5.14 actifs et information · 5.15-5.18 accès · 5.19-5.23 fournisseurs et cloud · 5.24-5.28 incidents · 5.29-5.30 continuité · 5.31-5.36 conformité · 5.37 procédures.

# 2. Politiques et rôles (5.1 à 5.4)
- **5.1** : une politique générale de sécurité approuvée par la direction, plus des **politiques thématiques** (contrôle d'accès, sauvegarde, cryptographie, télétravail, classification…). Elles sont communiquées et **revues** à intervalles planifiés et en cas de changement important.
- **5.2** : chaque responsabilité de sécurité est définie et attribuée (propriétaires d'actifs, propriétaires des risques, RSSI…).
- **5.3** : la **séparation des tâches** évite qu'une seule personne puisse commettre et cacher une fraude ou une erreur.
- **5.4** : les managers exigent du personnel qu'il applique les règles de sécurité.

# 3. Contacts et veille (5.5 à 5.8)
- **5.5** : savoir quand et comment contacter les autorités (CNIL, ANSSI, police, pompiers).
- **5.6** : rester en lien avec des groupes spécialisés (CLUSIF, CESIN, CERT sectoriels, forums).
- **5.7** (nouvelle) : le **renseignement sur les menaces** : collecter et analyser les informations sur les menaces, à trois niveaux : **stratégique** (tendances), **tactique** (modes opératoires) et **opérationnel** (indicateurs de compromission).
- **5.8** : intégrer la sécurité dans la **gestion de projet**, quel que soit le type de projet.

# 4. Les actifs et l'information (5.9 à 5.14)
- **5.9** : un **inventaire** des informations et des actifs associés, avec un **propriétaire** pour chacun.
- **5.10** : des règles d'**usage acceptable** (charte informatique).
- **5.11** : la **restitution** des actifs au départ (portable, badge, documents).
- **5.12** et **5.13** : **classer** l'information selon ses besoins de sécurité, puis la **marquer** (bandeau « Confidentiel », métadonnées).
- **5.14** : protéger les **transferts** d'information, électroniques, physiques ou verbaux (accords de transfert, chiffrement).

# 5. Les accès (5.15 à 5.18)
- **5.15** : une politique de contrôle d'accès fondée sur le **besoin d'en connaître** et le **moindre privilège**.
- **5.16** : gérer le **cycle de vie des identités** : création, modification, désactivation. Un identifiant = une personne (les comptes partagés sont l'exception justifiée).
- **5.17** : gérer les **informations d'authentification** (mots de passe, secrets) : attribution sécurisée, changement du mot de passe initial, coffre-fort.
- **5.18** : **attribuer, revoir et retirer** les droits d'accès. Une **revue périodique** des droits est attendue, et les droits sont retirés dès le départ ou le changement de poste.

# 6. Fournisseurs et cloud (5.19 à 5.23)
- **5.19** : une démarche pour les risques fournisseurs (sélection, évaluation).
- **5.20** : des **clauses de sécurité** dans les contrats (confidentialité, droit d'audit, notification des incidents, réversibilité).
- **5.21** : la **chaîne d'approvisionnement TIC** (logiciels, composants, sous-traitants des fournisseurs).
- **5.22** : **surveiller** la prestation et gérer ses changements (rapports, audits, comités).
- **5.23** (nouvelle) : les **services en nuage** : choix, gestion, et **sortie** (réversibilité). Le modèle de **responsabilité partagée** fixe ce qui revient au fournisseur et au client.

# 7. Les incidents (5.24 à 5.28)
|Mesure|Étape|
|5.24|se préparer : procédure, rôles, outils, contacts|
|5.25|évaluer un événement et décider si c'est un incident|
|5.26|répondre : confiner, éradiquer, rétablir, communiquer|
|5.27|tirer les enseignements (retour d'expérience)|
|5.28|collecter et préserver les **preuves** (chaîne de traçabilité)|

# 8. Continuité (5.29 et 5.30)
- **5.29** : maintenir la sécurité **pendant** une perturbation (ne pas désactiver le pare-feu pour aller plus vite).
- **5.30** (nouvelle) : la **préparation des TIC** pour la continuité : objectifs de reprise (RTO, RPO) issus du **BIA**, plans testés.

# 9. Conformité (5.31 à 5.37)
- **5.31** : identifier les exigences légales, réglementaires et contractuelles (RGPD, NIS2, contrats clients).
- **5.32** : respecter la **propriété intellectuelle** (licences logicielles, droits d'auteur).
- **5.33** : protéger les **enregistrements** (perte, destruction, falsification, accès non autorisé) et respecter les durées de conservation.
- **5.34** : la **vie privée** et les données personnelles.
- **5.35** : une **revue indépendante** de l'approche sécurité (audit externe, à intervalles planifiés).
- **5.36** : vérifier la **conformité** aux politiques et normes internes (contrôles par les managers, audits techniques).
- **5.37** : des **procédures d'exploitation documentées** (sauvegarde, démarrage, gestion des incidents d'exploitation).
! Ne confonds pas 5.35 (revue **indépendante**, souvent externe) et 5.36 (vérification **interne** du respect des règles).
`,
  gloss: [
    [
      'Politique thématique',
      'Politique dédiée à un sujet (accès, sauvegarde, télétravail…) qui complète la politique générale'
    ],
    ['Renseignement sur les menaces', 'Collecte et analyse d’informations sur les menaces (mesure 5.7)'],
    ['IOC', 'Indicateur de compromission : trace technique d’une attaque (adresse IP, empreinte de fichier)'],
    ['Inventaire des actifs', 'Liste des informations et actifs associés, avec leur propriétaire (5.9)'],
    ['Charte informatique', 'Règles d’usage acceptable des actifs (5.10)'],
    ['Marquage', 'Étiquetage d’une information selon sa classification (5.13)'],
    ['Gestion des identités', 'Gestion du cycle de vie complet des identités (5.16)'],
    ['Revue des droits', 'Vérification périodique que les droits d’accès sont toujours justifiés (5.18)'],
    ['Responsabilité partagée', 'Répartition des mesures entre fournisseur cloud et client'],
    ['Réversibilité', 'Capacité à récupérer ses données et changer de fournisseur'],
    ['Droit d’audit', 'Clause qui permet au client d’auditer son fournisseur'],
    [
      'Chaîne d’approvisionnement TIC',
      'Ensemble des fournisseurs de produits et services numériques et de leurs propres fournisseurs'
    ],
    ['Chaîne de traçabilité', 'Suivi documenté de qui a manipulé une preuve, quand et comment'],
    ['Retour d’expérience', 'Analyse après incident pour éviter qu’il se reproduise (5.27)'],
    ['BIA', 'Bilan d’impact sur l’activité : il fixe les besoins de reprise'],
    ['Revue indépendante', 'Examen de la sécurité par des personnes non impliquées (5.35)'],
    ['Usage acceptable', 'Règles d’utilisation correcte des informations et des actifs'],
    ['Restitution des actifs', 'Retour du matériel et des informations à la fin du contrat (5.11)'],
    ['Accord de transfert', 'Accord qui fixe les règles de sécurité d’un échange d’information (5.14)'],
    ['Procédure d’exploitation', 'Mode opératoire documenté pour les tâches d’exploitation (5.37)'],
    ['Enregistrement', 'Information documentée qui prouve une activité réalisée'],
    ['Groupe d’intérêt', 'Club, forum ou CERT spécialisé en sécurité (5.6)']
  ],
  ex: [
    q(
      'Une entreprise veut savoir quels groupes cybercriminels visent son secteur et leurs modes opératoires. Quelle mesure applique-t-elle ?',
      [
        '5.7 Renseignement sur les menaces',
        '5.6 Contacts avec des groupes d’intérêt',
        '8.16 Activités de surveillance'
      ],
      'Collecter et analyser des informations sur les menaces : c’est la nouvelle mesure 5.7.'
    ),
    q(
      'Un salarié quitte l’entreprise et rend son portable et son badge. Quelle mesure est appliquée ?',
      ['5.11 Restitution des actifs', '5.9 Inventaire des actifs', '6.4 Processus disciplinaire'],
      'Le retour du matériel et des informations au départ, c’est 5.11.'
    ),
    q(
      'Chaque trimestre, les managers vérifient que les droits de leurs équipes sont encore justifiés. Quelle mesure ?',
      ['5.18 Droits d’accès', '5.16 Gestion des identités', '5.3 Séparation des tâches'],
      'Attribuer, revoir et retirer les droits : 5.18.'
    ),
    q(
      'Le contrat avec un infogéreur prévoit un droit d’audit et la notification des incidents sous 24 h. Quelle mesure ?',
      [
        '5.20 Sécurité dans les accords avec les fournisseurs',
        '5.22 Surveillance des services fournisseurs',
        '5.31 Exigences légales'
      ],
      'Mettre des exigences de sécurité dans les contrats : 5.20. La surveillance de la prestation, c’est 5.22.'
    ),
    q(
      "Après un incident, l'équipe se réunit pour comprendre ce qui s'est passé et éviter que cela recommence. Quelle mesure ?",
      [
        '5.27 Tirer des enseignements des incidents',
        '5.26 Réponse aux incidents',
        '5.25 Évaluation des événements'
      ],
      'Le retour d’expérience, c’est 5.27.'
    ),
    q(
      'Avant d’éteindre un poste compromis, on réalise une copie de sa mémoire et on note qui l’a manipulée. Quelle mesure ?',
      ['5.28 Collecte des preuves', '8.15 Journalisation', '5.33 Protection des enregistrements'],
      'Collecter et préserver des preuves exploitables, avec une chaîne de traçabilité : 5.28.'
    ),
    q(
      'Une entreprise choisit un fournisseur SaaS et prévoit dès le départ comment récupérer ses données en fin de contrat. Quelle mesure ?',
      [
        '5.23 Sécurité dans l’utilisation de services en nuage',
        '5.21 Chaîne d’approvisionnement TIC',
        '8.13 Sauvegarde'
      ],
      '5.23 couvre l’acquisition, l’usage, la gestion et la sortie des services cloud.'
    ),
    q(
      'Que doit contenir au minimum le dispositif de la mesure 5.1 ?',
      [
        'Une politique générale approuvée par la direction et des politiques thématiques, communiquées et revues',
        'Une seule politique de 200 pages signée par le RSSI',
        'Un règlement intérieur'
      ],
      'Politique générale approuvée par la direction + politiques thématiques, communiquées aux personnes concernées et revues.'
    ),
    q(
      'Un cabinet d’audit externe examine tous les deux ans l’approche sécurité de l’entreprise. Quelle mesure ?',
      ['5.35 Revue indépendante', '5.36 Conformité aux politiques', '9.2 Audit interne'],
      'Une revue indépendante (5.35) est faite par des personnes non impliquées. 5.36 est la vérification interne.'
    ),
    q(
      'La DSI tient à jour un logiciel listant les serveurs, logiciels et bases de données avec leur responsable. Quelle mesure ?',
      [
        '5.9 Inventaire des informations et autres actifs associés',
        '8.9 Gestion de la configuration',
        '5.12 Classification'
      ],
      'Inventaire + propriétaire : 5.9.'
    ),
    q(
      'Un document porte en en-tête la mention « Confidentiel – diffusion restreinte ». Quelle mesure ?',
      ['5.13 Marquage des informations', '5.12 Classification', '5.14 Transfert des informations'],
      'Classer (5.12) puis marquer (5.13) : l’étiquette visible, c’est le marquage.'
    ),
    q(
      'Un service compta : la même personne saisit les factures et valide les paiements. Quelle mesure est absente ?',
      [
        '5.3 Séparation des tâches',
        '5.2 Fonctions et responsabilités',
        '5.4 Responsabilités de la direction'
      ],
      'Tâches incompatibles cumulées : 5.3.'
    ),
    q(
      'Le plan de reprise informatique fixe une reprise du site web en 4 heures, testée deux fois par an. Quelle mesure ?',
      [
        '5.30 Préparation des TIC pour la continuité',
        '5.29 Sécurité durant une perturbation',
        '8.14 Redondance'
      ],
      'Préparer les TIC pour la continuité, avec des objectifs de reprise testés : 5.30.'
    ),
    q(
      'Un éditeur utilise des logiciels sans licence. Quelle mesure est en défaut ?',
      ['5.32 Droits de propriété intellectuelle', '5.31 Exigences légales', '8.19 Installation de logiciels'],
      'Respect des licences et droits d’auteur : 5.32.'
    ),
    vf(
      'La mesure 5.29 impose de maintenir un niveau de sécurité approprié même pendant une crise.',
      true,
      'On ne baisse pas la garde pendant une perturbation : c’est justement là que les attaquants en profitent.'
    ),
    vf(
      'Les politiques thématiques doivent être approuvées par la direction générale elle-même dans tous les cas.',
      false,
      'La politique générale est approuvée par la direction. Les politiques thématiques sont approuvées par le niveau de management approprié.'
    ),
    vf(
      'Le renseignement sur les menaces (5.7) est une mesure nouvelle de la version 2022.',
      true,
      'C’est l’une des 11 nouvelles mesures.'
    ),
    vf(
      'Dans le cloud, toute la sécurité est de la responsabilité du fournisseur.',
      false,
      'Modèle de responsabilité partagée : le client garde notamment la gestion de ses accès, de ses données et de sa configuration.'
    ),
    vf(
      'La mesure 5.14 couvre aussi les transferts verbaux et sur papier.',
      true,
      'Transfert électronique, physique (courrier, supports) ou verbal : tous sont concernés.'
    ),
    tr(
      'Gérer les accès : 5.15 [contrôle d’accès], 5.16 [gestion des identités], 5.17 informations d’authentification, 5.18 [droits d’accès].',
      ['classification', 'journalisation'],
      'Le bloc « accès » de l’Annexe A.'
    ),
    tr(
      'Le cycle des incidents : préparer (5.24), [évaluer] (5.25), [répondre] (5.26), [apprendre] (5.27), collecter les preuves (5.28).',
      ['sauvegarder', 'auditer'],
      'Les 5 mesures de gestion des incidents.'
    ),
    rel(
      'Relie la situation à la mesure',
      [
        ['Charte informatique signée', '5.10 Utilisation correcte des actifs'],
        ['Liste des contacts CNIL et ANSSI', '5.5 Contacts avec les autorités'],
        ['Adhésion au CERT sectoriel', '5.6 Groupes d’intérêt spécifiques'],
        ['Volet sécurité dans chaque projet', '5.8 Sécurité dans la gestion de projet'],
        ['Procédure écrite de sauvegarde', '5.37 Procédures d’exploitation documentées']
      ],
      'Chaque situation correspond à une mesure organisationnelle.'
    ),
    ...ctlPairs('O', 'Mesures organisationnelles'),
    tri(
      'Range ces mesures dans leur bloc',
      {
        Fournisseurs: ['5.19', '5.20', '5.22'],
        Incidents: ['5.24', '5.26', '5.28'],
        Conformité: ['5.31', '5.34', '5.36']
      },
      '5.19-5.23 fournisseurs et cloud ; 5.24-5.28 incidents ; 5.31-5.36 conformité.'
    ),
    ord(
      'Remets dans l’ordre la gestion d’un incident selon l’Annexe A',
      [
        'Préparer la gestion des incidents (5.24)',
        'Évaluer l’événement et décider (5.25)',
        'Répondre à l’incident (5.26)',
        'Tirer les enseignements (5.27)'
      ],
      'La collecte des preuves (5.28) se fait tout au long de la réponse.'
    ),
    er(
      'La revue périodique des droits d’accès relève de la mesure {5.15|5.18}.',
      '5.15 fixe la politique ; 5.18 attribue, revoit et retire les droits.'
    ),
    er(
      'La mesure {5.36|5.35} demande une revue indépendante de la sécurité.',
      '5.35 = indépendante ; 5.36 = conformité aux règles internes.'
    ),
    er(
      'Les services en nuage sont traités par la mesure {5.21|5.23}.',
      '5.21 = chaîne d’approvisionnement TIC ; 5.23 = cloud.'
    ),
    cw(
      'Mots croisés : mesures organisationnelles',
      [
        ['INVENTAIRE', 'Liste des actifs (5.9)'],
        ['MARQUAGE', 'Étiquetage de l’information (5.13)'],
        ['PREUVES', 'À collecter après un incident (5.28)'],
        ['LICENCE', 'Elle protège un logiciel (5.32)'],
        ['CLOUD', 'Services en nuage (5.23)'],
        ['POLITIQUE', 'Approuvée par la direction (5.1)']
      ],
      'Les mots clés du thème 5.'
    )
  ]
});
