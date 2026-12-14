/**
 * Diagnostic express : indices, niveaux et réponses en plus
 *
 * Comme dans l'app Électricien : le scénario s'affiche, chaque question devient un « indice » court rangé en
 * 4 groupes (DQ_GROUPS), les réponses par défaut ont plusieurs formulations (DQ_VAR), chaque cas a un niveau
 * (1 Facile, 2 Moyen, 3 Avancé, 4 Expert) et au moins 5 réponses révélatrices (DQ_CASE).
 */

DQ.push(
  [
    'repet',
    'C’est la première fois, ou ça s’est déjà produit ?',
    'C’est la première fois, à ma connaissance.'
  ],
  [
    'urgence',
    'Est-ce que c’est en cours en ce moment même ?',
    'Non, c’est une situation qui dure, pas une urgence.'
  ],
  ['clients', 'Des clients ou des partenaires ont-ils réagi ?', 'Non, aucun client ne s’est plaint.'],
  [
    'dda',
    'Que dit la Déclaration d’applicabilité sur ce point ?',
    'La mesure est marquée applicable et mise en œuvre.'
  ],
  [
    'journaux',
    'Que montrent les journaux ou les traces techniques ?',
    'Je n’ai rien vu d’anormal dans les journaux.'
  ],
  ['certif', 'Où en êtes-vous de la certification ?', 'Nous sommes certifiés depuis deux ans.'],
  ['taille', 'Quelle est la taille de votre organisme ?', 'Environ 200 salariés.']
);
const DQS = {
  quand: 'Depuis quand ?',
  repet: 'Première fois ?',
  urgence: 'En cours maintenant ?',
  clients: 'Réaction des clients ?',
  donnees: 'Données personnelles ?',
  changement: 'Un changement récent ?',
  perim: 'Le périmètre ?',
  nis: 'Concerné par NIS2 ?',
  taille: 'La taille ?',
  certif: 'La certification ?',
  contrat: 'Le contrat ?',
  direction: 'La direction ?',
  budget: 'Le budget ?',
  qui: 'Qui s’en occupe ?',
  proprio: 'Le propriétaire ?',
  procedure: 'Une procédure ?',
  indic: 'Un indicateur ?',
  preuve: 'Les enregistrements',
  dda: 'La DdA',
  risques: 'Le registre des risques',
  audit: 'Le dernier audit',
  journaux: 'Les journaux'
};
const DQ_GROUPS = [
  ['Ce qui se passe', ['quand', 'repet', 'urgence', 'clients', 'donnees', 'changement']],
  ['Le contexte', ['perim', 'nis', 'taille', 'certif', 'contrat', 'direction', 'budget']],
  ['Qui et comment', ['qui', 'proprio', 'procedure', 'indic']],
  ['Lui faire vérifier dans les documents', ['preuve', 'dda', 'risques', 'audit', 'journaux']]
];
const DQ_VAR = {
  quand: ['Depuis peu, quelques jours.', 'Je l’ai remarqué cette semaine.', 'C’est récent, je crois.'],
  donnees: ['Non, pas de données personnelles.', 'Non, ce sont des données techniques.'],
  changement: ['Non, rien n’a changé.', 'Pas de changement particulier ces derniers mois.'],
  direction: ['Oui, elle suit ça en comité.', 'Oui, le DG est au courant.'],
  qui: ['Le RSSI, avec la DSI.', 'C’est le RSSI qui pilote.'],
  preuve: ['Oui, tout est archivé.', 'Oui, on a les comptes rendus.'],
  procedure: ['Oui, elle existe et elle est connue.', 'Oui, elle est sur l’intranet.'],
  indic: ['Oui, il est dans le tableau de bord.', 'Oui, on le suit chaque mois.']
};
const DLVL = ['Facile', 'Moyen', 'Avancé', 'Expert'];
Object.assign(DFAM, { tech: 'mesures techniques', phys: 'locaux et matériel', rgpd: 'données personnelles' });

// Niveau et réponses en plus des 34 premiers cas, repérés par leur diagnostic
const DQ_CASE = {
  'Périmètre incohérent : une dépendance critique est exclue sans être maîtrisée comme interface': [
    2,
    { certif: 'On vise l’audit dans trois mois.', audit: 'L’audit à blanc a demandé qui gère les serveurs.' }
  ],
  'Enjeux et parties intéressées jamais déterminés (4.1 et 4.2)': [
    2,
    {
      clients: 'Un client demande ce qu’on couvre de NIS2.',
      preuve: 'Aucun compte rendu d’atelier de contexte.'
    }
  ],
  'Changement climatique non évalué depuis l’amendement 2024': [
    4,
    {
      urgence: 'Pas d’urgence, mais l’été revient.',
      qui: 'Personne ne suit le sujet.',
      repet: 'Deux fois cet été.',
      risques: 'Aucun risque climatique dans le registre.'
    }
  ],
  'Nouveau site intégré au SMSI sans planification des modifications (6.3)': [
    3,
    { dda: 'La DdA n’a pas été mise à jour pour Lyon.', qui: 'Personne n’a été nommé pour Lyon.' }
  ],
  'Critères de risque instables : résultats non comparables (6.1.2 b)': [
    3,
    {
      preuve: 'Les deux rapports utilisent des échelles différentes.',
      procedure: 'Le processus d’appréciation ne fixe pas les échelles.'
    }
  ],
  'Les risques n’ont pas de propriétaires (6.1.2 c)': [
    2,
    {
      risques: 'La colonne « propriétaire » indique « RSSI » partout.',
      preuve: 'Aucune acceptation signée par un métier.'
    }
  ],
  'Exclusion injustifiée dans la DdA': [
    1,
    { dda: 'La 8.13 est exclue avec la mention « budget ».', audit: 'L’auditeur conteste cette exclusion.' }
  ],
  'Mesure nécessaire oubliée : pas de comparaison avec l’Annexe A (6.1.3 c)': [
    4,
    {
      qui: 'Le consultant a choisi les mesures seul.',
      procedure: 'On a choisi les mesures à l’intuition.',
      dda: 'La DdA ne liste que 40 mesures, sans les autres.',
      risques: 'Le risque « faille non corrigée » est dans le registre.'
    }
  ],
  'Risque accepté hors critères sans décision formelle': [
    2,
    {
      indic: 'Aucun suivi des risques acceptés.',
      preuve: 'Aucune signature du propriétaire du risque.',
      risques: 'Niveau 12 pour un seuil d’acceptation à 6.',
      direction: 'La direction ne l’a jamais vu passer.'
    }
  ],
  'Appréciation non refaite après un changement important (8.2)': [
    2,
    {
      qui: 'Personne n’a pensé à rouvrir le registre.',
      changement: 'Migration vers le cloud il y a six mois.',
      risques: 'Le registre parle encore de notre salle serveur.',
      dda: 'La mesure 5.23 sur le cloud est « non applicable ».'
    }
  ],
  'Documents non maîtrisés : versions périmées en circulation (7.5.3)': [
    1,
    {
      repet: 'L’équipe de nuit applique toujours l’ancienne.',
      audit: 'L’auditeur a trouvé une version de 2021 imprimée.'
    }
  ],
  'SMSI de papier : documents copiés, jamais appliqués': [
    2,
    {
      preuve: 'Les procédures citent des outils qu’on n’a pas.',
      indic: 'Aucun indicateur n’a jamais été mesuré.'
    }
  ],
  'Objectifs de sécurité non mesurables (6.2)': [
    1,
    {
      qui: 'Aucun responsable par objectif.',
      indic: 'Aucun indicateur associé.',
      preuve: 'L’objectif tient en une phrase, sans date.',
      audit: 'L’auditeur demande comment on évalue les objectifs.'
    }
  ],
  'Politique de sécurité non approuvée ni communiquée par la direction (5.2)': [
    1,
    { procedure: 'Elle est sur l’intranet, sans annonce.', audit: 'L’audit à blanc l’a relevé.' }
  ],
  'Notification CNIL nécessaire sous 72 h (fuite de données personnelles)': [
    1,
    { urgence: 'Le fichier est peut-être encore en ligne.', clients: 'Un client a reçu un appel suspect.' }
  ],
  'Portable perdu mais chiffré : violation à documenter, sans notification obligatoire': [
    3,
    { journaux: 'Aucune connexion depuis la perte.', urgence: 'Il a été perdu hier soir.' }
  ],
  'Entité NIS2 : alerte précoce à envoyer sous 24 h': [
    2,
    { urgence: 'Oui, l’équipe est encore dessus.', journaux: 'Une connexion inconnue vers les automates.' }
  ],
  'Restauration lancée avant éradication : risque de réinfection': [
    2,
    { journaux: 'Le compte de l’attaquant est toujours actif.', repet: 'Deuxième chiffrement en 48 heures.' }
  ],
  'Preuves détruites : machines éteintes et réinstallées trop vite (5.28)': [
    4,
    {
      journaux: 'Les journaux ont été effacés avec la réinstallation.',
      clients: 'L’assureur demande un rapport d’analyse.'
    }
  ],
  'Aucun canal pour signaler un événement (6.8)': [
    2,
    {
      journaux: 'L’antivirus avait alerté, personne n’a vu.',
      qui: 'Les salariés ne savent pas à qui le dire.',
      quand: 'On l’a découvert trois semaines après.',
      procedure: 'Pas de procédure de signalement.'
    }
  ],
  'Contrat fournisseur sans clauses de sécurité (5.20)': [
    1,
    {
      donnees: 'Oui, nos fichiers clients.',
      contrat: 'Juste les prix et les délais.',
      quand: 'La fuite date du mois dernier.',
      audit: 'Il n’a jamais été audité.'
    }
  ],
  'Certificat du fournisseur hors du périmètre du service acheté': [
    4,
    {
      certif: 'Nous, nous sommes certifiés ; lui aussi, en principe.',
      preuve: 'Nous n’avons que la première page du certificat.'
    }
  ],
  'Service cloud sans stratégie de sortie (5.23)': [
    3,
    { urgence: 'Il reste trois mois avant la fermeture.', dda: 'La 5.23 ne parle que de l’acquisition.' }
  ],
  'Comptes des partants non désactivés : processus RH → DSI défaillant': [
    1,
    { journaux: 'Connexion d’un compte parti le mois dernier.', repet: 'C’est déjà arrivé l’an dernier.' }
  ],
  'Séparation des tâches absente sur les paiements (5.3)': [
    1,
    {
      journaux: 'Le changement de RIB et le paiement par la même personne.',
      clients: 'Le vrai fournisseur réclame son paiement.'
    }
  ],
  'Comptes administrateurs partagés et sans MFA (8.2, 8.5)': [
    1,
    {
      dda: 'La 8.2 est marquée « mise en œuvre ».',
      repet: 'Ce n’est pas la première fois qu’on ne sait pas qui a fait quoi.'
    }
  ],
  'Sensibilisation inefficace : jamais mesurée ni renouvelée (7.3)': [
    2,
    { preuve: 'Aucune trace de session depuis 2023.', repet: 'Chaque campagne donne le même taux.' }
  ],
  'Compétence non prouvée ni évaluée (7.2)': [
    2,
    {
      audit: 'L’auditeur demande les preuves de compétence.',
      procedure: 'Pas de fiche de compétences par rôle.'
    }
  ],
  'Engagement de la direction insuffisant (5.1)': [
    2,
    {
      preuve: 'Aucun compte rendu de revue de direction.',
      certif: 'Le DG veut quand même être certifié cette année.'
    }
  ],
  'Auditeur interne non impartial (9.2.2)': [
    1,
    {
      certif: 'L’audit de certification est dans deux mois.',
      qui: 'Le RSSI audite son propre travail.',
      proprio: 'Le RSSI possède les procédures qu’il audite.',
      preuve: 'Le rapport est signé du RSSI.'
    }
  ],
  'Pas prêt pour la certification : ni audit interne ni revue de direction': [
    2,
    {
      preuve: 'Ni rapport d’audit interne, ni compte rendu de revue.',
      certif: 'L’étape 1 est demandée pour la semaine prochaine.'
    }
  ],
  'Conflit d’intérêts : l’organisme de certification propose du conseil': [
    3,
    { certif: 'On n’a encore choisi personne.', budget: 'Le devis groupé est 20 % moins cher.' }
  ],
  'NC majeure non traitée : risque de suspension du certificat': [
    4,
    { quand: 'La NC date de trois mois.', certif: 'Certifiés depuis un an, audit de surveillance passé.' }
  ],
  'Correction sans action corrective : la NC revient (10.2)': [
    3,
    { preuve: 'Les fiches de NC disent « corrigé » sans analyse de cause.', repet: 'Trois audits de suite.' }
  ]
};
// appliqué après le chargement des cas (48b)
function diagApplyExtra() {
  DCASES.forEach(c => {
    const x = DQ_CASE[c.diag];
    if (x) {
      c.lvl = c.lvl || x[0];
      for (const k in x[1]) if (!(k in c.a)) c.a[k] = x[1][k];
    }
    c.lvl = c.lvl || 2;
  });
  const lost = DQ.map(q => q[0]).filter(k => !DQ_GROUPS.some(g => g[1].includes(k)) || !DQS[k]);
  if (lost.length) console.warn('Diagnostic : indices hors groupe', lost);
}
