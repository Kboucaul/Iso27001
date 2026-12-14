/**
 * Diagnostic express : cas supplémentaires
 *
 * Format compact : DX(famille, niveau, diagnostic, pourquoi, que faire, [appels], {réponses}).
 * Niveau : 1 Facile, 2 Moyen, 3 Avancé, 4 Expert. Au moins 5 réponses révélatrices par cas.
 */

const DX = (fam, lvl, diag, why, fix, calls, a) => ({ fam, lvl, diag, why, fix, calls, a });
DCASES.push(
  // ---------- Données personnelles ----------
  DX(
    'rgpd',
    2,
    'Registre des traitements absent (RGPD, art. 30)',
    'L’entreprise traite des données RH et clients sans registre : elle ne peut pas démontrer sa conformité.',
    'Établir le registre avec le DPO (finalités, catégories, durées, destinataires, mesures de sécurité) et le relier à l’inventaire des actifs (5.9, 5.34).',
    [
      'La CNIL nous demande notre registre des traitements, c’est quoi exactement ?',
      'Un client veut savoir quelles données on garde sur lui, on ne sait pas répondre.'
    ],
    {
      donnees: 'Oui : salariés, clients, prospects.',
      preuve: 'Aucun registre, juste des fichiers épars.',
      qui: 'Personne n’est désigné pour le RGPD.',
      dda: 'La 5.34 est marquée applicable, sans détail.',
      taille: '120 salariés.'
    }
  ),
  DX(
    'rgpd',
    2,
    'Sous-traitant sans contrat conforme à l’article 28',
    'Le prestataire de paie traite des données personnelles sans contrat précisant ses obligations de sécurité.',
    'Signer un contrat de sous-traitance (art. 28) avec clauses de sécurité, notification des violations, sous-traitants ultérieurs et sort des données (5.20, 5.34).',
    [
      'Notre prestataire de paie nous demande de signer un « DPA », c’est obligatoire ?',
      'On a juste un devis signé avec notre prestataire RH, ça suffit ?'
    ],
    {
      contrat: 'Juste un devis avec les prix.',
      donnees: 'Oui, toute la paie du personnel.',
      proprio: 'La DRH a choisi le prestataire.',
      audit: 'Le prestataire n’a jamais été évalué.',
      dda: 'La 5.20 est notée « mise en œuvre ».'
    }
  ),
  DX(
    'rgpd',
    3,
    'Erreur d’envoi de données de santé : notifier la CNIL et informer les personnes',
    'Des arrêts maladie (données de santé) envoyés à un tiers : risque élevé pour les personnes.',
    'Notifier la CNIL sous 72 h, informer les salariés concernés (art. 34), obtenir la suppression écrite par le destinataire, documenter et renforcer les contrôles d’envoi (8.12).',
    [
      'Une assistante a envoyé le fichier des arrêts maladie à un fournisseur, c’est grave ?',
      'Un courriel avec des données de santé est parti au mauvais destinataire ce matin.'
    ],
    {
      donnees: 'Oui, des arrêts maladie avec les motifs.',
      urgence: 'C’est parti ce matin à 9 h.',
      clients: 'Le fournisseur nous a prévenus lui-même.',
      procedure: 'Rien n’est prévu pour ce cas.',
      journaux: 'Le courriel est bien sorti, pièce jointe non chiffrée.'
    }
  ),
  DX(
    'rgpd',
    4,
    'Données de production copiées en test sans masquage (8.33)',
    'L’environnement de test contient la vraie base clients, accessible à des prestataires : c’est une exposition inutile de données personnelles.',
    'Masquer ou pseudonymiser les données de test (8.11, 8.33), restreindre l’accès, purger les copies existantes.',
    [
      'Les développeurs du prestataire ont accès à notre base clients réelle en test, c’est un problème ?',
      'On a trouvé des vrais noms de patients dans l’environnement de recette.'
    ],
    {
      donnees: 'Oui, la vraie base, avec noms et adresses.',
      qui: 'Des développeurs d’un prestataire externe.',
      procedure: 'Pas de règle sur les données de test.',
      dda: 'La 8.33 est notée applicable.',
      changement: 'La copie date de la dernière mise à jour.'
    }
  ),
  // ---------- Mesures techniques ----------
  DX(
    'tech',
    1,
    'Sauvegardes jamais testées en restauration (8.13)',
    'Les sauvegardes « tournent », mais personne n’a jamais vérifié qu’on sait restaurer.',
    'Planifier des tests de restauration réguliers, mesurer le taux de réussite et documenter les résultats.',
    [
      'Nos sauvegardes sont faites chaque nuit, on est tranquilles, non ?',
      'On a voulu restaurer un fichier, impossible, alors que tout semblait vert.'
    ],
    {
      preuve: 'Juste les rapports « succès » de l’outil.',
      indic: 'Aucun indicateur de restauration.',
      repet: 'Jamais testé depuis l’installation.',
      procedure: 'La procédure parle de sauvegarde, pas de restauration.',
      audit: 'L’auditeur a demandé une preuve de restauration.'
    }
  ),
  DX(
    'tech',
    2,
    'Toutes les sauvegardes en ligne : il manque une copie hors ligne ou immuable',
    'Le rançongiciel a chiffré le serveur et le NAS de sauvegarde, joignable depuis le réseau.',
    'Ajouter une copie hors ligne ou immuable, hors site, avec des comptes d’administration séparés (règle 3-2-1-1-0).',
    [
      'Le rançongiciel a aussi chiffré nos sauvegardes, comment c’est possible ?',
      'Notre NAS de sauvegarde était sur le même réseau, il est chiffré.'
    ],
    {
      urgence: 'Oui, tout est bloqué depuis ce matin.',
      journaux: 'Le NAS a été chiffré avec le compte admin du domaine.',
      procedure: 'Une seule copie, sur le NAS du site.',
      dda: 'La 8.13 dit « sauvegarde quotidienne ».',
      budget: 'Le stockage cloud avait été refusé l’an dernier.'
    }
  ),
  DX(
    'tech',
    3,
    'Horloges non synchronisées : impossible de corréler les journaux (8.17)',
    'Les serveurs ont plusieurs minutes d’écart : la chronologie de l’attaque ne peut pas être reconstituée.',
    'Synchroniser toutes les horloges sur une source NTP de référence et le vérifier par la supervision.',
    [
      'On n’arrive pas à reconstituer l’attaque, les heures ne collent pas entre les serveurs.',
      'L’expert dit que nos journaux sont inexploitables, pourquoi ?'
    ],
    {
      journaux: 'Sept minutes d’écart entre le pare-feu et le serveur.',
      procedure: 'Pas de configuration NTP standard.',
      changement: 'Des serveurs ont été ajoutés sans modèle.',
      qui: 'Chaque administrateur configure à sa façon.',
      dda: 'La 8.17 est marquée mise en œuvre.'
    }
  ),
  DX(
    'tech',
    1,
    'Correctif critique non appliqué sur le VPN exposé (8.8)',
    'Une faille connue, corrigée depuis des semaines, a été exploitée sur l’équipement exposé à Internet.',
    'Appliquer le correctif en urgence, chercher des traces de compromission, fixer des délais de correction par criticité et les suivre.',
    [
      'On a été piratés par le VPN, alors qu’on a un bon pare-feu.',
      'L’ANSSI nous a prévenus que notre VPN était vulnérable.'
    ],
    {
      journaux: 'Des connexions VPN depuis l’étranger la nuit.',
      quand: 'Le correctif est sorti il y a deux mois.',
      procedure: 'Pas de délai fixé pour les correctifs.',
      indic: 'Aucun suivi du délai de correction.',
      urgence: 'On ne sait pas s’ils sont encore là.'
    }
  ),
  DX(
    'tech',
    1,
    'Réseau invités non cloisonné du réseau interne (8.22)',
    'Les visiteurs connectés au Wi-Fi invités voient les serveurs internes.',
    'Créer un réseau invités isolé (VLAN, pare-feu), sans accès au réseau interne.',
    [
      'Un visiteur a pu voir nos imprimantes et notre serveur depuis le Wi-Fi invités !',
      'Le mot de passe du Wi-Fi invités est affiché à l’accueil, c’est grave ?'
    ],
    {
      perim: 'Le siège, tout un seul réseau.',
      journaux: 'Un PC inconnu a scanné le réseau interne.',
      procedure: 'Pas de règle sur le Wi-Fi.',
      changement: 'Le Wi-Fi a été installé par un électricien.',
      dda: 'La 8.22 est notée mise en œuvre.'
    }
  ),
  DX(
    'tech',
    2,
    'Changement en production sans retour arrière (8.32)',
    'Une mise à jour faite un vendredi soir sans test ni plan de retour arrière a bloqué le service.',
    'Imposer le processus de changement : analyse d’impact, approbation, test, fenêtre, retour arrière prêt, revue après.',
    [
      'On a mis à jour l’ERP vendredi soir, plus rien ne marche lundi.',
      'Le prestataire a modifié le pare-feu sans prévenir, le site est tombé.'
    ],
    {
      changement: 'Oui, une mise à jour vendredi à 19 h.',
      procedure: 'Pas de procédure de changement.',
      clients: 'Les commandes sont bloquées depuis ce matin.',
      qui: 'Le prestataire a fait ça seul.',
      preuve: 'Aucune demande de changement enregistrée.'
    }
  ),
  // ---------- Personnes ----------
  DX(
    'humain',
    2,
    'Shadow IT : données de travail sur un cloud personnel',
    'Des salariés partagent des fichiers clients via leurs comptes personnels : l’organisme perd le contrôle des données.',
    'Fournir un outil de partage approuvé, rappeler les règles d’usage (5.10), sensibiliser, et surveiller les fuites (8.12).',
    [
      'Des commerciaux partagent les devis sur leur Dropbox perso, c’est interdit ?',
      'On a retrouvé des fichiers clients sur un Google Drive personnel.'
    ],
    {
      donnees: 'Oui, des fichiers clients.',
      procedure: 'La charte n’en parle pas.',
      qui: 'Toute l’équipe commerciale.',
      budget: 'Pas d’outil de partage officiel.',
      indic: 'Aucun suivi des usages cloud.'
    }
  ),
  DX(
    'humain',
    1,
    'Fraude au président réussie : sensibilisation et double validation absentes',
    'Un faux PDG a obtenu un virement urgent et confidentiel : ni réflexe de vérification, ni double validation.',
    'Contacter la banque immédiatement, porter plainte ; ensuite double validation des virements, rappel par un numéro connu, sensibilisation des services financiers.',
    [
      'La comptable a fait un virement de 150 000 € à la demande du « PDG » par courriel !',
      'On a reçu un appel urgent du « président », on a payé, il était faux.'
    ],
    {
      urgence: 'Le virement est parti il y a une heure.',
      procedure: 'Pas de double validation au-delà d’un montant.',
      qui: 'La comptable, seule.',
      repet: 'Il y avait déjà eu une tentative l’an dernier.',
      journaux: 'Le courriel venait d’un domaine ressemblant.'
    }
  ),
  DX(
    'humain',
    1,
    'Clé USB inconnue branchée sur un poste (7.10, 8.7)',
    'Un salarié a branché une clé trouvée sur le parking : un moyen classique d’introduire un logiciel malveillant.',
    'Isoler le poste, l’analyser, rappeler la règle (on ne branche jamais un support inconnu), bloquer les ports USB si besoin.',
    [
      'Un collègue a branché une clé USB trouvée sur le parking, on fait quoi ?',
      'Une clé marquée « Salaires » a été branchée à la compta.'
    ],
    {
      urgence: 'Elle est encore branchée.',
      journaux: 'L’antivirus a signalé un fichier suspect.',
      procedure: 'Rien sur les supports amovibles.',
      repet: 'Première fois qu’on le voit.',
      qui: 'Un stagiaire de la compta.'
    }
  ),
  DX(
    'humain',
    1,
    'Portable professionnel prêté à la famille (6.7, 8.1)',
    'Le portable pro sert aux enfants pour jouer : risque de logiciel malveillant et d’accès aux données.',
    'Rappeler les règles du télétravail, séparer usages pro et perso, vérifier le poste, comptes sans droits d’administration.',
    [
      'Mon fils a installé un jeu sur mon portable pro, c’est un souci ?',
      'En télétravail, toute la famille utilise mon ordinateur du bureau.'
    ],
    {
      procedure: 'La politique de télétravail n’en parle pas.',
      journaux: 'Un logiciel inconnu a été installé.',
      qui: 'Le salarié en télétravail.',
      donnees: 'Oui, des dossiers clients sur le poste.',
      dda: 'La 6.7 est marquée applicable.'
    }
  ),
  // ---------- Locaux et matériel ----------
  DX(
    'phys',
    1,
    'Visiteurs non accompagnés, badges en libre-service (7.2)',
    'N’importe qui peut prendre un badge et circuler seul dans les locaux.',
    'Vérifier l’identité, inscrire au registre, remettre le badge en main propre, accompagner, récupérer le badge à la sortie.',
    [
      'Un inconnu a été vu dans les bureaux avec un badge visiteur.',
      'À l’accueil, les badges visiteurs sont dans une boîte, c’est normal ?'
    ],
    {
      procedure: 'Pas de procédure d’accueil écrite.',
      preuve: 'Le registre des visiteurs est vide.',
      qui: 'L’accueil est souvent vide le midi.',
      repet: 'Ça arrive régulièrement.',
      audit: 'Jamais audité.'
    }
  ),
  DX(
    'phys',
    2,
    'Climatisation de la salle serveur sans surveillance ni redondance (7.11)',
    'Une seule climatisation, sans alarme de température : une panne en été arrête les serveurs.',
    'Surveiller la température avec alarme, prévoir une redondance, l’inclure dans la maintenance (7.13) et dans les risques (climat).',
    [
      'Les serveurs se sont arrêtés tout seuls cet après-midi, il faisait 40 °C dans la salle.',
      'Notre clim de salle serveur est tombée en panne, tout a chauffé.'
    ],
    {
      repet: 'Déjà deux fois cet été.',
      journaux: 'Alertes de surchauffe sur les serveurs.',
      procedure: 'Pas de contrat de maintenance de la clim.',
      risques: 'Le risque n’est pas dans le registre.',
      changement: 'Deux nouveaux serveurs ajoutés cette année.'
    }
  ),
  DX(
    'phys',
    2,
    'Matériel revendu sans effacement sécurisé (7.14)',
    'Les PC ont été vendus après un simple formatage : les données restent récupérables.',
    'Effacer de façon sûre ou détruire les supports, obtenir un certificat, tenir l’inventaire à jour, évaluer s’il y a violation de données.',
    [
      'Un acheteur de nos vieux PC nous dit qu’il a retrouvé nos fichiers !',
      'On a vendu les anciens ordinateurs, juste formatés, ça suffit ?'
    ],
    {
      procedure: 'On formatait rapidement, c’est tout.',
      donnees: 'Oui, des fichiers RH et clients.',
      qui: 'Le stagiaire informatique.',
      preuve: 'Aucun certificat d’effacement.',
      clients: 'L’acheteur menace de publier.'
    }
  )
);
