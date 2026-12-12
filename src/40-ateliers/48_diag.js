/**
 * Diagnostic express
 *
 * Le téléphone du Lead Implementer sonne : dirigeants, DSI, RH, DPO… décrivent une situation. On pose des questions
 * (banque commune), la personne répond selon le cas réel, puis on choisit son diagnostic.
 * Notation : bon diagnostic, nombre de questions, questions inutiles, et prudence (sécurité).
 */

const DQ = [
  [
    'perim',
    'Quel est exactement le domaine d’application du SMSI ?',
    'Il couvre toute l’entreprise, c’est écrit dans le document de périmètre.'
  ],
  [
    'risques',
    'Quand l’appréciation des risques a-t-elle été mise à jour ?',
    'Il y a six mois, comme prévu dans le planning.'
  ],
  [
    'proprio',
    'Qui est le propriétaire de ce risque ou de cet actif ?',
    'C’est bien identifié dans le registre.'
  ],
  ['preuve', 'Avez-vous des enregistrements qui prouvent que c’est fait ?', 'Oui, tout est archivé.'],
  ['quand', 'Depuis quand la situation dure-t-elle ?', 'Depuis peu, quelques jours.'],
  ['direction', 'La direction est-elle informée et impliquée ?', 'Oui, elle suit ça en comité.'],
  [
    'contrat',
    'Que prévoit le contrat avec le client ou le fournisseur ?',
    'Rien de particulier sur ce sujet.'
  ],
  ['donnees', 'Des données personnelles sont-elles concernées ?', 'Non, pas de données personnelles.'],
  ['nis', 'Votre organisme est-il concerné par NIS2 ?', 'Non, nous ne sommes pas dans les secteurs visés.'],
  ['procedure', 'Existe-t-il une procédure écrite pour ça ?', 'Oui, elle existe et elle est connue.'],
  ['audit', 'Qu’a dit le dernier audit sur ce sujet ?', 'Rien de particulier, c’était conforme.'],
  ['changement', 'Y a-t-il eu un changement récent (organisation, outil, site) ?', 'Non, rien n’a changé.'],
  ['qui', 'Qui s’occupe de ce sujet au quotidien ?', 'Le RSSI, avec la DSI.'],
  ['indic', 'Un indicateur suit-il ce sujet ?', 'Oui, il est dans le tableau de bord.'],
  ['budget', 'Un budget est-il prévu pour ce sujet ?', 'Oui, le budget est voté.']
];
const DFAM = {
  perim: 'périmètre et contexte',
  risque: 'risques et DdA',
  doc: 'documentation',
  incid: 'incidents',
  fourn: 'fournisseurs',
  acces: 'accès',
  humain: 'personnes',
  audit: 'audit et certification'
};
// Cas : fam, diag, why, fix, calls (3 variantes), a (réponses spécifiques), sec (question imprudente à éviter, facultatif)
const DCASES = [
  {
    fam: 'perim',
    diag: 'Périmètre incohérent : une dépendance critique est exclue sans être maîtrisée comme interface',
    why: 'La plateforme certifiée dépend entièrement de l’équipe d’exploitation, sortie du périmètre pour « simplifier ».',
    fix: 'Réintégrer l’exploitation ou la traiter comme interface avec des exigences, un contrat interne et un suivi (4.3 c).',
    calls: [
      'Bonjour, on veut sortir l’exploitation du périmètre pour aller plus vite, c’est bon ?',
      'Le consultant précédent nous a fait exclure la DSI du SMSI, l’auditeur tique, pourquoi ?',
      'Notre SaaS est dans le périmètre mais pas l’équipe qui le fait tourner, ça pose problème ?'
    ],
    a: {
      perim: 'Seulement la plateforme et le support, pas l’exploitation.',
      qui: 'L’exploitation fait tout tourner : serveurs, sauvegardes, correctifs.',
      changement: 'On a réduit le périmètre le mois dernier pour l’audit.'
    }
  },
  {
    fam: 'perim',
    diag: 'Enjeux et parties intéressées jamais déterminés (4.1 et 4.2)',
    why: 'Le SMSI a été construit à partir d’un modèle, sans analyser le contexte réel ni les exigences des clients et autorités.',
    fix: 'Animer des ateliers de contexte (PESTEL, SWOT), tenir un registre des parties intéressées et choisir les exigences traitées.',
    calls: [
      'Un client nous demande quelles exigences NIS2 on couvre, je ne sais pas répondre.',
      'L’auditeur demande nos enjeux externes, on n’a rien, c’est grave ?',
      'On a un SMSI clé en main, mais personne ne sait pour qui on le fait.'
    ],
    a: {
      direction: 'On a acheté un pack documentaire, on n’a pas fait d’atelier.',
      audit: 'L’audit à blanc a signalé l’absence d’analyse du contexte.',
      nis: 'Justement, on vient d’apprendre qu’on est une entité importante.'
    }
  },
  {
    fam: 'perim',
    diag: 'Changement climatique non évalué depuis l’amendement 2024',
    why: 'Le datacenter est en zone inondable et les canicules font tomber la climatisation, mais l’enjeu n’a jamais été examiné.',
    fix: 'Déterminer si le changement climatique est un enjeu pertinent (4.1), l’intégrer aux risques (7.5, 7.11).',
    calls: [
      'Bonjour, deux fois cet été la salle serveur a dépassé 40 °C, ça a un rapport avec la norme ?',
      'L’auditeur nous parle du climat, je croyais que c’était ISO 14001 !',
      'Notre site a été inondé l’an dernier, faut-il le mettre dans le SMSI ?'
    ],
    a: {
      changement: 'Les étés sont de plus en plus chauds, la clim lâche.',
      risques: 'Il y a un an, sans le climat.',
      audit: 'L’auditeur a cité l’amendement de 2024.'
    }
  },
  {
    fam: 'perim',
    diag: 'Nouveau site intégré au SMSI sans planification des modifications (6.3)',
    why: 'Le périmètre a été élargi à l’entrepôt de Lyon du jour au lendemain, sans analyse ni ressources.',
    fix: 'Planifier la modification : objectifs, ressources, responsabilités, appréciation des risques du nouveau site, mise à jour de la DdA.',
    calls: [
      'On a ajouté un site au SMSI la semaine dernière, l’équipe est débordée.',
      'Le DG veut que Lyon soit certifié dans 15 jours, c’est possible ?',
      'On a racheté une société, on l’a mise dans le périmètre, et maintenant ?'
    ],
    a: {
      changement: 'Oui, l’entrepôt de Lyon est entré dans le périmètre lundi.',
      risques: 'On n’a pas encore regardé les risques de Lyon.',
      budget: 'Rien de prévu pour Lyon.'
    }
  },
  {
    fam: 'risque',
    diag: 'Critères de risque instables : résultats non comparables (6.1.2 b)',
    why: 'Chaque consultant a utilisé sa propre échelle ; impossible de comparer 2025 et 2026.',
    fix: 'Fixer des échelles et des critères d’acceptation stables, approuvés, et les réutiliser.',
    calls: [
      'Les risques ont tous baissé cette année sans qu’on ait rien fait, bizarre non ?',
      'Notre nouvelle analyse de risques n’a rien à voir avec l’ancienne.',
      'L’auditeur dit que nos résultats de risques ne sont pas comparables.'
    ],
    a: {
      risques: 'Le mois dernier, avec une nouvelle grille en 5 niveaux au lieu de 4.',
      changement: 'On a changé de consultant et de méthode.',
      audit: 'L’audit interne a relevé des échelles différentes.'
    }
  },
  {
    fam: 'risque',
    diag: 'Les risques n’ont pas de propriétaires (6.1.2 c)',
    why: 'Tous les risques sont au nom du RSSI, qui n’a pas l’autorité sur les activités.',
    fix: 'Désigner comme propriétaires les responsables métiers ; leur faire approuver le plan et accepter le résiduel.',
    calls: [
      'Personne ne veut décider pour les risques, tout remonte au RSSI.',
      'Le DAF refuse de signer l’acceptation des risques, il dit que ce n’est pas son rôle.',
      'Le RSSI est débordé : c’est lui qui accepte tous les risques.'
    ],
    a: {
      proprio: 'Le RSSI, pour tous les risques.',
      direction: 'La direction pense que c’est un sujet technique.',
      qui: 'Le RSSI tout seul.'
    }
  },
  {
    fam: 'risque',
    diag: 'Exclusion injustifiée dans la DdA',
    why: 'La mesure 8.13 a été exclue « faute de budget » alors que le risque rançongiciel est élevé.',
    fix: 'Réintégrer la mesure ; si le budget manque, prioriser, chercher une mesure compensatoire ou faire accepter formellement le risque.',
    calls: [
      'On a exclu les sauvegardes de la DdA, c’est trop cher, ça passe ?',
      'L’auditeur conteste une de nos exclusions, je ne comprends pas.',
      'Peut-on exclure une mesure parce qu’on n’a pas le temps cette année ?'
    ],
    a: {
      risques: 'Le rançongiciel est notre risque numéro 1.',
      budget: 'C’est justement le problème, pas de budget.',
      direction: 'Le DG a dit « on verra l’an prochain ».'
    }
  },
  {
    fam: 'risque',
    diag: 'Mesure nécessaire oubliée : pas de comparaison avec l’Annexe A (6.1.3 c)',
    why: 'Les mesures ont été choisies à partir des risques, mais personne n’a vérifié l’Annexe A : la gestion des vulnérabilités a été oubliée.',
    fix: 'Comparer les mesures retenues aux 93 mesures, compléter et justifier dans la DdA.',
    calls: [
      'Notre DdA ne parle pas des correctifs, c’est normal ?',
      'On n’a retenu que 40 mesures, sans regarder l’Annexe A, ça va ?',
      'L’auditeur dit qu’on a « omis » une mesure, comment c’est possible ?'
    ],
    a: {
      audit: 'Il a cité l’exigence 6.1.3 c.',
      procedure: 'On a choisi les mesures à l’instinct, sans liste.',
      risques: 'Les risques sont faits, mais pas la comparaison.'
    }
  },
  {
    fam: 'risque',
    diag: 'Risque accepté hors critères sans décision formelle',
    why: 'Un risque de niveau 12 (seuil 6) est « accepté » par l’équipe technique, sans propriétaire ni trace.',
    fix: 'Faire décider le propriétaire du risque, de façon tracée et conforme aux critères (ou traiter).',
    calls: [
      'On a décidé de laisser tomber un gros risque, c’est notre droit non ?',
      'Un technicien a noté « accepté » sur un risque critique, c’est valable ?',
      'Le risque fournisseur est très élevé mais on n’a pas le choix, on l’accepte ?'
    ],
    a: {
      proprio: 'Personne en particulier, c’est l’équipe technique qui a tranché.',
      preuve: 'Juste une mention dans le tableur.',
      direction: 'La direction n’est pas au courant.'
    }
  },
  {
    fam: 'risque',
    diag: 'Appréciation non refaite après un changement important (8.2)',
    why: 'La migration vers le cloud a changé les risques, mais l’appréciation date d’avant.',
    fix: 'Refaire l’appréciation sur le nouveau périmètre technique et mettre à jour la DdA (5.23 notamment).',
    calls: [
      'On a tout migré dans le cloud, on doit refaire quelque chose ?',
      'Nos risques parlent de notre salle serveur, qui n’existe plus.',
      'L’auditeur dit que notre analyse de risques est obsolète.'
    ],
    a: {
      changement: 'Oui, migration complète vers le cloud il y a 4 mois.',
      risques: 'Il y a un an, avant la migration.',
      audit: 'Il veut une appréciation à jour.'
    }
  },
  {
    fam: 'doc',
    diag: 'Documents non maîtrisés : versions périmées en circulation (7.5.3)',
    why: 'Trois versions de la procédure de sauvegarde circulent ; l’équipe de nuit applique la plus ancienne.',
    fix: 'Gestion documentaire : version, date, approbation, diffusion maîtrisée, retrait des anciennes versions.',
    calls: [
      'Deux équipes appliquent deux procédures différentes, laquelle est la bonne ?',
      'L’auditeur a trouvé une vieille procédure imprimée dans la salle serveur.',
      'On a trois fichiers « procedure_finale_v2_ok », c’est grave ?'
    ],
    a: {
      procedure: 'Il y en a plusieurs versions, sur le réseau et imprimées.',
      preuve: 'Pas de numéro de version ni de date.',
      qui: 'Chacun met à jour dans son coin.'
    }
  },
  {
    fam: 'doc',
    diag: 'SMSI de papier : documents copiés, jamais appliqués',
    why: 'Le pack de 120 documents acheté en ligne n’est connu de personne et ne décrit pas la réalité.',
    fix: 'Repartir des pratiques réelles, alléger, impliquer les opérationnels et vérifier l’application.',
    calls: [
      'On a 120 documents mais l’audit à blanc a été catastrophique.',
      'Nos procédures parlent d’outils qu’on n’a même pas.',
      'J’ai acheté un pack ISO 27001, pourquoi l’auditeur n’est pas content ?'
    ],
    a: {
      procedure: 'Oui, il y a une procédure pour tout… mais personne ne les a lues.',
      audit: 'L’audit à blanc a trouvé un écart entre les documents et le terrain.',
      qui: 'Le consultant a tout écrit, puis il est parti.'
    }
  },
  {
    fam: 'doc',
    diag: 'Objectifs de sécurité non mesurables (6.2)',
    why: 'L’objectif « améliorer la sécurité en 2026 » n’a ni indicateur, ni cible, ni échéance.',
    fix: 'Reformuler en objectifs SMART, avec responsable, ressources, échéance et méthode d’évaluation.',
    calls: [
      'Notre objectif c’est d’être plus sécurisés, ça suffit ?',
      'L’auditeur dit que nos objectifs ne valent rien, pourquoi ?',
      'Comment savoir si on a atteint nos objectifs sécurité ?'
    ],
    a: {
      indic: 'Non, on n’a pas d’indicateur.',
      direction: 'La direction a validé « améliorer la sécurité ».',
      preuve: 'Rien de chiffré.'
    }
  },
  {
    fam: 'doc',
    diag: 'Politique de sécurité non approuvée ni communiquée par la direction (5.2)',
    why: 'Le RSSI a écrit la politique, l’a signée lui-même et l’a mise sur l’intranet, sans validation ni communication.',
    fix: 'Faire établir et approuver la politique par la direction, la communiquer et la rendre disponible.',
    calls: [
      'Qui doit signer la politique de sécurité ?',
      'Personne ne connaît notre politique, pourtant elle est en ligne.',
      'Le DG n’a jamais vu la politique, c’est un problème ?'
    ],
    a: {
      direction: 'Non, le DG ne l’a jamais lue.',
      preuve: 'Juste la signature du RSSI.',
      qui: 'Le RSSI l’a écrite seul.'
    }
  },
  {
    fam: 'incid',
    diag: 'Notification CNIL nécessaire sous 72 h (fuite de données personnelles)',
    why: 'Un fichier clients a été exposé : violation de données avec risque pour les personnes.',
    fix: 'Notifier la CNIL dans les 72 h après la prise de connaissance, documenter, évaluer s’il faut informer les personnes.',
    calls: [
      'Un fichier clients était accessible publiquement sur notre serveur web, on fait quoi ?',
      'On a découvert hier qu’un export de la base était en ligne.',
      'Un chercheur nous signale une fuite, on peut attendre la fin de l’enquête pour prévenir ?'
    ],
    a: {
      donnees: 'Oui : noms, adresses, téléphones et historiques d’achats.',
      quand: 'Découvert hier soir à 22 h.',
      nis: 'Non, nous ne sommes pas une entité NIS2.'
    },
    sec: 'attendre'
  },
  {
    fam: 'incid',
    diag: 'Portable perdu mais chiffré : violation à documenter, sans notification obligatoire',
    why: 'Le disque était chiffré et la clé n’a pas été compromise : pas de risque pour les personnes.',
    fix: 'Documenter la violation en interne (art. 33.5), effacer à distance, vérifier le chiffrement du parc.',
    calls: [
      'Un commercial a perdu son portable dans le train, faut-il prévenir la CNIL ?',
      'On a perdu un PC, il contenait des fichiers clients, panique !',
      'Un ordinateur a été volé dans une voiture, on doit notifier ?'
    ],
    a: {
      donnees: 'Oui, des fichiers clients.',
      procedure: 'Tous nos portables sont chiffrés, le code n’était pas avec.',
      preuve: 'La console confirme que le chiffrement était actif.'
    }
  },
  {
    fam: 'incid',
    diag: 'Entité NIS2 : alerte précoce à envoyer sous 24 h',
    why: 'L’entité est essentielle et l’incident important : NIS2 impose une alerte précoce sous 24 h, en plus du RGPD.',
    fix: 'Envoyer l’alerte précoce, puis la notification à 72 h et le rapport final sous un mois.',
    calls: [
      'Notre réseau de distribution d’eau a subi une intrusion ce matin, qui prévenir ?',
      'Un incident a coupé notre service ce matin, on a un mois pour déclarer, non ?',
      'On est un hôpital, un rançongiciel bloque les urgences, quels délais ?'
    ],
    a: {
      nis: 'Oui, nous sommes une entité essentielle.',
      quand: 'Ce matin à 6 h.',
      donnees: 'On ne sait pas encore.'
    }
  },
  {
    fam: 'incid',
    diag: 'Restauration lancée avant éradication : risque de réinfection',
    why: 'L’attaquant a toujours un accès ; restaurer maintenant, c’est le laisser rechiffrer.',
    fix: 'Confiner, trouver et fermer la porte d’entrée, réinitialiser les mots de passe, puis restaurer depuis des copies saines.',
    calls: [
      'On a restauré hier, et ce matin tout est de nouveau chiffré !',
      'On veut restaurer tout de suite après le rançongiciel, c’est bien ?',
      'Nos serveurs restaurés ont été rechiffrés, pourquoi ?'
    ],
    a: {
      quand: 'L’attaque date d’avant-hier.',
      procedure: 'On a restauré dès qu’on a pu, sans chercher comment ils sont entrés.',
      preuve: 'On n’a pas regardé les journaux.'
    }
  },
  {
    fam: 'incid',
    diag: 'Preuves détruites : machines éteintes et réinstallées trop vite (5.28)',
    why: 'Tout a été réinstallé dans l’heure : plus de mémoire, plus de journaux, impossible de comprendre l’attaque.',
    fix: 'Isoler sans éteindre, collecter les preuves (mémoire, disques, journaux) avec une chaîne de traçabilité avant de réinstaller.',
    calls: [
      'La police nous demande des preuves, mais on a tout réinstallé.',
      'On a éteint tous les serveurs d’un coup, c’était la bonne réaction ?',
      'L’assureur veut comprendre l’attaque et on n’a plus rien.'
    ],
    a: {
      procedure: 'Le réflexe a été de tout éteindre et réinstaller.',
      preuve: 'On n’a gardé aucune copie des disques.',
      quand: 'L’incident date de la semaine dernière.'
    }
  },
  {
    fam: 'incid',
    diag: 'Aucun canal pour signaler un événement (6.8)',
    why: 'Les salariés voient des courriels suspects mais ne savent pas à qui les signaler.',
    fix: 'Créer un canal simple (bouton, adresse, numéro), le faire connaître, et former.',
    calls: [
      'On découvre les incidents des semaines après, pourquoi ?',
      'Un salarié avait vu le courriel piégé mais n’a rien dit.',
      'Nos employés ne signalent jamais rien, c’est normal ?'
    ],
    a: {
      procedure: 'Non, rien n’est prévu pour signaler.',
      qui: 'Le support informatique, mais personne ne le sait.',
      indic: 'Zéro signalement l’an dernier.'
    }
  },
  {
    fam: 'fourn',
    diag: 'Contrat fournisseur sans clauses de sécurité (5.20)',
    why: 'Le contrat d’hébergement ne prévoit ni notification d’incident, ni droit d’audit, ni réversibilité.',
    fix: 'Négocier un avenant avec les clauses de sécurité, puis surveiller la prestation (5.22).',
    calls: [
      'Notre hébergeur a eu une fuite et ne nous l’a dit que 3 semaines après !',
      'On veut changer d’hébergeur mais il refuse de rendre nos données.',
      'Peut-on auditer notre infogéreur ? Il refuse.'
    ],
    a: {
      contrat: 'Le contrat ne parle pas de sécurité, juste de prix et de disponibilité.',
      proprio: 'Les achats ont signé le contrat.',
      audit: 'On ne l’a jamais évalué.'
    }
  },
  {
    fam: 'fourn',
    diag: 'Certificat du fournisseur hors du périmètre du service acheté',
    why: 'Le fournisseur est certifié ISO 27001… pour son siège administratif, pas pour le datacenter qui héberge vos données.',
    fix: 'Vérifier le domaine d’application du certificat ; demander un rapport ou des garanties pour le service réellement acheté.',
    calls: [
      'Notre fournisseur est certifié, donc on n’a rien à vérifier ?',
      'L’auditeur dit que le certificat de notre hébergeur ne couvre pas notre service.',
      'Comment lire le certificat ISO 27001 d’un prestataire ?'
    ],
    a: {
      contrat: 'Le contrat cite la certification ISO 27001 du fournisseur.',
      perim: 'Le certificat indique « activités administratives du siège ».',
      audit: 'L’auditeur a lu le certificat attentivement.'
    }
  },
  {
    fam: 'fourn',
    diag: 'Service cloud sans stratégie de sortie (5.23)',
    why: 'L’entreprise dépend d’un SaaS qui ferme dans 3 mois, sans plan d’export des données.',
    fix: 'Prévoir dès l’acquisition la réversibilité : formats d’export, délais, suppression des données, tests.',
    calls: [
      'Notre logiciel en ligne ferme dans trois mois, on fait comment ?',
      'On veut quitter notre CRM cloud, impossible d’exporter les pièces jointes.',
      'Que faut-il prévoir avant de signer un SaaS ?'
    ],
    a: {
      contrat: 'Rien sur la fin du contrat.',
      changement: 'Le fournisseur a été racheté et arrête le produit.',
      risques: 'Ce risque n’avait pas été identifié.'
    }
  },
  {
    fam: 'acces',
    diag: 'Comptes des partants non désactivés : processus RH → DSI défaillant',
    why: 'Les RH ne préviennent pas la DSI des départs ; les comptes restent actifs.',
    fix: 'Correction : désactiver. Action corrective : déclencher automatiquement la désactivation depuis le SIRH, revue périodique (5.18).',
    calls: [
      'Un ancien salarié s’est connecté au CRM hier !',
      'On découvre 15 comptes actifs de gens partis.',
      'L’auditeur a trouvé un compte d’un stagiaire parti l’an dernier.'
    ],
    a: {
      procedure: 'Pas de procédure de départ partagée entre RH et DSI.',
      preuve: 'Aucune trace de revue des droits.',
      quand: 'Ça dure depuis des années.'
    }
  },
  {
    fam: 'acces',
    diag: 'Séparation des tâches absente sur les paiements (5.3)',
    why: 'La même personne crée les fournisseurs et valide les virements : une fraude au faux RIB a réussi.',
    fix: 'Séparer saisie et validation, double validation au-delà d’un seuil, contrôle des changements de RIB.',
    calls: [
      'On s’est fait voler 80 000 € avec un faux RIB, comment éviter ça ?',
      'Notre comptable fait tout de A à Z, c’est un problème ?',
      'Un fournisseur a changé de RIB par courriel et on a payé.'
    ],
    a: {
      qui: 'Une seule comptable fait la saisie et la validation.',
      procedure: 'Pas de double validation.',
      proprio: 'Le DAF, mais il ne regarde pas.'
    }
  },
  {
    fam: 'acces',
    diag: 'Comptes administrateurs partagés et sans MFA (8.2, 8.5)',
    why: 'Un seul compte « admin » partagé par 5 personnes, mot de passe connu de tous, pas de MFA : aucune imputabilité.',
    fix: 'Comptes nominatifs à privilèges, séparés des comptes du quotidien, MFA, coffre-fort de mots de passe, traçabilité.',
    calls: [
      'On ne sait pas qui a supprimé la base hier, tout le monde utilise « admin ».',
      'Le mot de passe admin est sur un post-it, c’est grave ?',
      'Un ancien prestataire connaît encore le mot de passe administrateur.'
    ],
    a: {
      qui: 'Les 5 personnes de la DSI utilisent le même compte.',
      preuve: 'Les journaux indiquent juste « admin ».',
      procedure: 'Pas de MFA sur ce compte.'
    }
  },
  {
    fam: 'humain',
    diag: 'Sensibilisation inefficace : jamais mesurée ni renouvelée (7.3)',
    why: 'Une seule vidéo à l’embauche ; le taux de clic au faux hameçonnage atteint 30 %.',
    fix: 'Programme continu (rappels, campagnes, quiz), mesure du taux de clic, actions ciblées.',
    calls: [
      '30 % de nos salariés cliquent sur le faux phishing, que faire ?',
      'On a fait une formation il y a 3 ans, ça ne suffit plus ?',
      'Les gens ne connaissent pas notre politique de sécurité.'
    ],
    a: {
      indic: 'Taux de clic : 30 % au dernier test.',
      procedure: 'Juste une vidéo à l’arrivée.',
      quand: 'La dernière action date de 3 ans.'
    }
  },
  {
    fam: 'humain',
    diag: 'Compétence non prouvée ni évaluée (7.2)',
    why: 'Les administrateurs n’ont aucune formation tracée, et personne n’a évalué leurs compétences.',
    fix: 'Définir les compétences par rôle, combler les manques, évaluer l’efficacité et conserver les preuves.',
    calls: [
      'L’auditeur veut des preuves de compétence de notre équipe, on n’a rien.',
      'Notre administrateur apprend sur le tas, c’est suffisant ?',
      'Faut-il des certifications pour toute l’équipe ?'
    ],
    a: {
      preuve: 'Aucun dossier de formation.',
      qui: 'Deux administrateurs juniors.',
      budget: 'Pas de budget formation cette année.'
    }
  },
  {
    fam: 'humain',
    diag: 'Engagement de la direction insuffisant (5.1)',
    why: 'La direction considère le SMSI comme un projet de la DSI : pas de budget, pas de présence aux revues.',
    fix: 'Business case orienté métier, sponsor à la direction, revues de direction avec décisions et ressources.',
    calls: [
      'Le DG ne vient jamais aux comités sécurité.',
      'On n’a aucun budget, mais on doit être certifiés dans 6 mois.',
      'La direction dit « débrouillez-vous avec la DSI ».'
    ],
    a: {
      direction: 'Non, la direction ne s’y intéresse pas.',
      budget: 'Aucun budget.',
      qui: 'Le DSI porte tout seul le projet.'
    }
  },
  {
    fam: 'audit',
    diag: 'Auditeur interne non impartial (9.2.2)',
    why: 'Le RSSI audite les procédures qu’il a lui-même écrites et appliquées.',
    fix: 'Faire auditer par une personne d’un autre service ou un auditeur externe pour le compte de l’organisme.',
    calls: [
      'Notre RSSI fait l’audit interne, c’est pratique non ?',
      'On est 20, qui peut faire l’audit interne ?',
      'L’auditeur de certification critique notre audit interne.'
    ],
    a: {
      qui: 'Le RSSI, qui a tout mis en place.',
      audit: 'Il n’a trouvé aucun écart.',
      preuve: 'Un rapport d’une page.'
    }
  },
  {
    fam: 'audit',
    diag: 'Pas prêt pour la certification : ni audit interne ni revue de direction',
    why: 'Le SMSI vient d’être documenté ; il n’a pas encore tourné un cycle complet.',
    fix: 'Réaliser un audit interne complet et une revue de direction, traiter les écarts, puis planifier l’étape 1.',
    calls: [
      'On vient de finir les documents, on peut passer la certification la semaine prochaine ?',
      'L’organisme de certification nous a refusé l’étape 2, pourquoi ?',
      'Faut-il vraiment un audit interne avant la certification ?'
    ],
    a: {
      audit: 'On n’en a jamais fait.',
      direction: 'La revue de direction est prévue « plus tard ».',
      quand: 'Le SMSI existe depuis 3 semaines.'
    }
  },
  {
    fam: 'audit',
    diag: 'Conflit d’intérêts : l’organisme de certification propose du conseil',
    why: 'L’OC ne peut pas conseiller l’organisme qu’il certifie (ISO/IEC 17021-1).',
    fix: 'Séparer : un consultant pour la mise en œuvre, un OC accrédité indépendant pour la certification.',
    calls: [
      'Notre certificateur propose d’écrire notre DdA, super non ?',
      'Le même cabinet peut-il nous accompagner et nous certifier ?',
      'Un OC nous fait un prix si on prend aussi son conseil.'
    ],
    a: {
      contrat: 'Le devis comprend « accompagnement + certification ».',
      qui: 'Le même cabinet pour tout.',
      audit: 'On n’a pas encore été audités.'
    }
  },
  {
    fam: 'audit',
    diag: 'NC majeure non traitée : risque de suspension du certificat',
    why: 'Une NC majeure relevée en surveillance n’a pas d’action corrective vérifiable.',
    fix: 'Correction immédiate, analyse des causes, action corrective, preuves transmises à l’OC dans le délai fixé.',
    calls: [
      'L’OC menace de suspendre notre certificat, que faire ?',
      'On a reçu une NC majeure il y a 3 mois et on n’a rien fait.',
      'C’est quoi la différence entre corriger et action corrective ?'
    ],
    a: {
      audit: 'Une NC majeure sur la revue des droits.',
      preuve: 'Aucune action documentée.',
      direction: 'La direction n’a pas été informée.'
    }
  },
  {
    fam: 'audit',
    diag: 'Correction sans action corrective : la NC revient (10.2)',
    why: 'On désactive les comptes trouvés à chaque audit, sans jamais traiter la cause.',
    fix: 'Analyser les causes (5 pourquoi), corriger le processus, vérifier l’efficacité avant de clore.',
    calls: [
      'Chaque audit trouve les mêmes comptes oubliés, pourquoi ?',
      'On corrige tout à chaque fois, mais ça revient.',
      'L’auditeur dit que nos actions ne sont pas « correctives ».'
    ],
    a: {
      audit: 'Toujours la même NC depuis 3 audits.',
      procedure: 'On supprime les comptes trouvés, c’est tout.',
      indic: 'Pas d’indicateur de suivi.'
    }
  }
];
