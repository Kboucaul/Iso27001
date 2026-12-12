/**
 * Atelier procédures
 *
 * Remettre une procédure de sécurité ou de qualité dans l'ordre, puis la procédure inverse.
 * Chaque paire produit deux exercices « ord » avec une explication.
 */

// [titre, étapes dans l'ordre, titre inverse, étapes inverses, explication]
const PROCS = [
  [
    'Arrivée d’un salarié',
    [
      'Le manager demande la création du compte selon le poste',
      'Les RH confirment l’embauche et la date d’arrivée',
      'La DSI crée un compte nominatif avec les droits du poste',
      'Le salarié reçoit son mot de passe initial et le change',
      'Il signe la charte et suit la sensibilisation d’accueil'
    ],
    'Départ d’un salarié',
    [
      'Les RH saisissent la date de départ',
      'La DSI désactive le compte le dernier jour',
      'Le salarié restitue portable, badge et documents',
      'On lui rappelle ses obligations de confidentialité',
      'Les droits sont supprimés et la revue le confirme'
    ],
    'Mesures 5.16, 5.18, 5.11, 6.3 et 6.5 : une identité suit tout le cycle de vie, de la demande au retrait.'
  ],
  [
    'Mise en production d’un changement',
    [
      'Demande de changement enregistrée',
      'Analyse d’impact et des risques',
      'Approbation par le comité des changements',
      'Test dans un environnement séparé',
      'Déploiement en production pendant la fenêtre prévue',
      'Vérification et clôture'
    ],
    'Retour arrière d’un changement raté',
    [
      'Constater l’échec et décider le retour arrière',
      'Prévenir les utilisateurs concernés',
      'Appliquer la procédure de retour arrière préparée',
      'Vérifier que le service est revenu à l’état précédent',
      'Analyser la cause et replanifier le changement'
    ],
    'Mesure 8.32 : un changement sûr prévoit dès le départ son retour arrière.'
  ],
  [
    'Attribution d’un accès à privilèges',
    [
      'Demande motivée par le manager',
      'Validation par le propriétaire du système',
      'Création d’un compte admin nominatif distinct',
      'Activation du MFA sur ce compte',
      'Traçage des actions dans les journaux'
    ],
    'Retrait d’un accès à privilèges',
    [
      'Fin de la mission constatée',
      'Désactivation du compte admin',
      'Rotation des secrets qu’il connaissait',
      'Contrôle des journaux de ses dernières actions',
      'Mise à jour de la liste des comptes à privilèges'
    ],
    'Mesure 8.2 : les privilèges s’attribuent au cas par cas et se retirent dès qu’ils ne sont plus nécessaires.'
  ],
  [
    'Accueil d’un visiteur en zone sécurisée',
    [
      'Vérifier l’identité à l’accueil',
      'Inscrire le visiteur au registre',
      'Remettre un badge visiteur visible',
      'L’accompagner pendant toute la visite'
    ],
    'Départ du visiteur',
    [
      'Le raccompagner jusqu’à l’accueil',
      'Récupérer le badge visiteur',
      'Noter l’heure de sortie au registre',
      'Signaler tout badge non rendu'
    ],
    'Mesures 7.2 et 7.6.'
  ],
  [
    'Déploiement d’un correctif de sécurité',
    [
      'Recevoir l’alerte de vulnérabilité (CERT-FR, éditeur)',
      'Évaluer la criticité et les systèmes concernés',
      'Tester le correctif sur un système de test',
      'Déployer selon le délai fixé par la politique',
      'Vérifier par un scan que la faille est fermée'
    ],
    'Retrait d’un correctif défectueux',
    [
      'Constater la régression en production',
      'Désinstaller le correctif selon la procédure',
      'Appliquer une mesure de contournement temporaire',
      'Informer l’éditeur et suivre le correctif corrigé'
    ],
    'Mesures 8.8 et 8.32.'
  ],
  [
    'Sauvegarde mensuelle hors ligne',
    [
      'Lancer la sauvegarde complète',
      'Vérifier le rapport de sauvegarde',
      'Déconnecter le disque du réseau',
      'L’étiqueter et le ranger dans le coffre hors site',
      'Noter la rotation dans le registre'
    ],
    'Restauration depuis le disque hors ligne',
    [
      'Faire valider la demande de restauration',
      'Récupérer le disque au coffre hors site',
      'Le connecter à un système sain et isolé',
      'Restaurer les données demandées',
      'Vérifier l’intégrité avec l’utilisateur'
    ],
    'Mesure 8.13 : sauvegarder, c’est aussi savoir restaurer.'
  ],
  [
    'Réponse à un incident',
    [
      'Détecter et déclarer l’événement',
      'Qualifier : est-ce un incident ? quelle gravité ?',
      'Confiner',
      'Éradiquer la cause',
      'Rétablir le service'
    ],
    'Clôture de l’incident',
    [
      'Confirmer que le service fonctionne normalement',
      'Compléter les notifications et la documentation',
      'Organiser le retour d’expérience',
      'Mettre à jour les risques et les mesures',
      'Clore le ticket d’incident'
    ],
    'Mesures 5.24 à 5.27.'
  ],
  [
    'Audit interne',
    [
      'Planifier l’audit dans le programme',
      'Préparer le plan et la liste de contrôle',
      'Réunion d’ouverture',
      'Collecter les preuves',
      'Réunion de clôture et rapport'
    ],
    'Suivi des constats d’audit',
    [
      'Le responsable analyse les causes de chaque NC',
      'Il propose une action corrective et une échéance',
      'L’action est mise en œuvre',
      'L’auditeur vérifie l’efficacité',
      'La NC est close dans le registre'
    ],
    'Articles 9.2 et 10.2.'
  ],
  [
    'Arrivée d’un fournisseur critique',
    [
      'Évaluer sa sécurité (questionnaire, certificat)',
      'Négocier les clauses de sécurité du contrat',
      'Ouvrir des accès limités et tracés',
      'Planifier les revues de service'
    ],
    'Fin de contrat avec un fournisseur',
    [
      'Lancer la réversibilité prévue au contrat',
      'Récupérer les données dans un format exploitable',
      'Obtenir la preuve de suppression des données',
      'Retirer tous ses accès'
    ],
    'Mesures 5.19 à 5.22.'
  ],
  [
    'Chiffrement d’un nouveau portable',
    [
      'Inscrire le portable à l’inventaire',
      'Activer le chiffrement complet du disque',
      'Sauvegarder la clé de récupération dans le coffre',
      'Vérifier l’état du chiffrement dans la console'
    ],
    'Réforme d’un vieux portable',
    [
      'Sauvegarder les données utiles',
      'Effacer le disque de façon sûre ou le détruire',
      'Obtenir le certificat d’effacement',
      'Retirer le portable de l’inventaire'
    ],
    'Mesures 8.1, 8.24, 5.9 et 7.14.'
  ],
  [
    'Ouverture du SMSI à un nouveau site',
    [
      'Décider la modification en comité',
      'Apprécier les risques du nouveau site',
      'Mettre à jour la DdA et le plan de traitement',
      'Former et sensibiliser le personnel du site',
      'Auditer le site'
    ],
    'Fermeture d’un site du périmètre',
    [
      'Décider et planifier la sortie du périmètre',
      'Rapatrier ou détruire les informations et le matériel',
      'Retirer les accès physiques et logiques',
      'Mettre à jour le domaine d’application',
      'Informer l’organisme de certification'
    ],
    'Articles 6.3 et 4.3 : toute modification du SMSI se planifie.'
  ],
  [
    'Remise d’un mot de passe initial',
    [
      'Vérifier l’identité du demandeur',
      'Générer un mot de passe aléatoire',
      'Le transmettre par un canal séparé',
      'Imposer son changement à la première connexion'
    ],
    'Compte compromis',
    [
      'Bloquer le compte et couper les sessions',
      'Réinitialiser le mot de passe depuis un poste sain',
      'Vérifier le MFA et les règles de transfert de courriel',
      'Analyser les journaux de connexion'
    ],
    'Mesures 5.17 et 8.5.'
  ]
];
const PROC_ITEMS = PROCS.flatMap(([t1, s1, t2, s2, x], i) => [
  { ...ord(`Remets dans l’ordre : ${t1}`, s1, x), id: 'proc:' + i + 'a' },
  { ...ord(`Procédure inverse : ${t2}`, s2, x), id: 'proc:' + i + 'b' }
]);
function procHome(back = home) {
  const o = { title: 'Atelier procédures', c: '#2e7d32', back: () => procHome(back) };
  app.innerHTML = `<div class="wrap" style="--c:#2e7d32;--on:#fff"><button class="back" id="bk">${ic('back')} Retour</button>
 <header class="mhead"><h2>Atelier procédures</h2><p style="margin:6px 0 0;font-weight:700">${PROCS.length} procédures de sécurité à remettre dans l’ordre, chacune suivie de sa procédure inverse (arrivée puis départ, mise en production puis retour arrière…).</p></header>
 <div class="games" style="margin-top:14px"><button class="game big" id="all"><span class="gi">${ic('ord')}</span><span><b>Série au hasard</b><small>3 procédures et leurs inverses</small></span></button></div>
 <div class="games">${PROCS.map((p, i) => `<button class="game" data-p="${i}"><span class="gi">${ic('ord')}</span><span><b>${esc(p[0])}</b><small>puis : ${esc(p[2].toLowerCase())}</small></span></button>`).join('')}</div></div>`;
  $('#bk').onclick = () => go(back);
  $('#all').onclick = () =>
    go(() =>
      play(
        shuf(PROCS.map((_, i) => i))
          .slice(0, 3)
          .flatMap(i => [PROC_ITEMS[2 * i], PROC_ITEMS[2 * i + 1]]),
        o
      )
    );
  $$('[data-p]').forEach(
    b =>
      (b.onclick = () => go(() => play([PROC_ITEMS[2 * +b.dataset.p], PROC_ITEMS[2 * +b.dataset.p + 1]], o)))
  );
}
atelReg('proc', {
  n: 'Atelier procédures',
  s: `${PROCS.length} procédures et leurs inverses`,
  ic: 'ord',
  mods: ['fonction', 'support'],
  go: procHome
});
