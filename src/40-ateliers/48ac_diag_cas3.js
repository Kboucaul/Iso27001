/**
 * Diagnostic express : cas supplémentaires (suite : risques, fournisseurs, incidents, documents, audit)
 */

DCASES.push(
  // ---------- Risques et DdA ----------
  DX(
    'risque',
    3,
    'Analyse d’écarts confondue avec l’appréciation des risques',
    'L’organisme a seulement mesuré l’écart à la norme : il n’a ni scénarios, ni niveaux de risque, ni propriétaires.',
    'Conserver l’analyse d’écarts pour le projet, et réaliser une vraie appréciation des risques selon 6.1.2.',
    [
      'Notre gap analysis vaut appréciation des risques, non ?',
      'On a un tableau de conformité aux 93 mesures, ça remplace l’analyse de risques ?'
    ],
    {
      risques: 'Pas de registre, juste un tableau de conformité.',
      preuve: 'Un fichier avec « conforme / non conforme ».',
      procedure: 'Pas de processus d’appréciation écrit.',
      audit: 'L’audit à blanc a demandé les scénarios de risque.',
      qui: 'Un consultant l’a fait en deux jours.'
    }
  ),
  DX(
    'risque',
    2,
    'DdA copiée sur une autre entreprise',
    'La DdA ne correspond ni aux risques ni aux activités de l’organisme : elle a été recopiée.',
    'Refaire la DdA à partir de sa propre appréciation et de son traitement des risques, avec des justifications propres.',
    [
      'On a récupéré la DdA d’une entreprise amie, on l’a juste renommée.',
      'Notre DdA parle d’un datacenter qu’on n’a pas.'
    ],
    {
      dda: 'Elle cite des activités qu’on n’a pas.',
      risques: 'Aucun lien entre risques et mesures.',
      preuve: 'Le nom de l’autre entreprise apparaît encore.',
      audit: 'L’auditeur interne l’a remarqué.',
      qui: 'Le stagiaire l’a adaptée.'
    }
  ),
  DX(
    'risque',
    2,
    'Plan de traitement sans responsables ni échéances',
    'Le plan liste des mesures, sans qui, quand, ni ressources : rien n’avance.',
    'Compléter le plan (responsable, ressources, échéance, évaluation), le faire approuver par les propriétaires et le suivre en comité.',
    [
      'Notre plan de traitement existe depuis un an, rien n’est fait.',
      'Personne ne sait qui doit mettre en place le MFA.'
    ],
    {
      preuve: 'Un tableau sans colonne responsable ni date.',
      direction: 'Jamais présenté en comité.',
      indic: 'Aucun suivi d’avancement.',
      qui: 'Tout le monde pense que c’est la DSI.',
      budget: 'Aucun budget rattaché.'
    }
  ),
  DX(
    'risque',
    3,
    'Assurance cyber prise pour un transfert de responsabilité',
    'L’assurance couvre une partie des pertes, mais l’organisme reste responsable de la sécurité et de ses obligations.',
    'Garder les mesures nécessaires, ne partager que le résiduel, vérifier les exclusions et exigences du contrat d’assurance.',
    [
      'On a pris une assurance cyber, on peut arrêter le reste ?',
      'Notre assureur refuse de payer, il dit qu’on n’avait pas le MFA.'
    ],
    {
      contrat: 'L’assurance exige MFA et sauvegardes hors ligne.',
      risques: 'Les risques sont marqués « transférés ».',
      direction: 'Le DAF pense que c’est réglé.',
      budget: 'Le budget sécurité a été baissé.',
      clients: 'Un client demande nos mesures, pas notre assurance.'
    }
  ),
  DX(
    'risque',
    4,
    'Mesure disproportionnée : ROSI négatif, d’autres options existent',
    'La mesure envisagée coûte plus chaque année que la perte qu’elle évite.',
    'Calculer ALE et ROSI, chercher une mesure moins chère, partager ou accepter formellement le risque si les critères le permettent.',
    [
      'On veut un site de secours à 300 000 € pour un risque qui coûterait 20 000 € par an, c’est raisonnable ?',
      'Le RSSI propose une solution très chère pour un petit risque.'
    ],
    {
      risques: 'Niveau 6, sous le seuil de traitement obligatoire.',
      budget: '300 000 € par an pour cette seule mesure.',
      preuve: 'Aucun calcul d’ALE.',
      direction: 'Le DAF bloque la dépense.',
      proprio: 'Le directeur des opérations.'
    }
  ),
  // ---------- Fournisseurs ----------
  DX(
    'fourn',
    4,
    'Sous-traitance en cascade non maîtrisée (5.21)',
    'Le SaaS confie l’hébergement à un tiers inconnu, hors UE : la chaîne d’approvisionnement TIC n’est pas maîtrisée.',
    'Exiger la liste des sous-traitants, l’accord préalable, les garanties de transfert, et l’intégrer à l’évaluation du fournisseur.',
    [
      'Notre fournisseur SaaS a été racheté, les données partent où maintenant ?',
      'On découvre que notre prestataire sous-traite à une société hors Europe.'
    ],
    {
      contrat: 'Rien sur la sous-traitance.',
      donnees: 'Oui, les données clients.',
      changement: 'Le fournisseur a été racheté le mois dernier.',
      audit: 'Jamais évalué.',
      dda: 'La 5.21 est marquée « non applicable ».'
    }
  ),
  DX(
    'fourn',
    2,
    'Fin de contrat : l’ancien infogéreur garde ses accès',
    'Les accès VPN et administrateur de l’ancien prestataire n’ont pas été retirés.',
    'Retirer tous les accès, changer les secrets partagés, obtenir la restitution et la suppression des données.',
    [
      'On a changé d’infogéreur il y a trois mois, l’ancien se connecte encore !',
      'L’ancien prestataire a encore le mot de passe administrateur.'
    ],
    {
      journaux: 'Connexion VPN de l’ancien prestataire hier.',
      procedure: 'Pas de procédure de fin de contrat.',
      contrat: 'Rien sur la fin de prestation.',
      qui: 'Personne n’a fait la liste des accès.',
      quand: 'Le contrat s’est terminé il y a trois mois.'
    }
  ),
  // ---------- Incidents ----------
  DX(
    'incid',
    1,
    'Ne pas payer la rançon : confiner, éradiquer, restaurer',
    'Payer ne garantit ni la clé, ni l’absence de publication, et finance les criminels : l’ANSSI le déconseille.',
    'Confiner, préserver les preuves, éradiquer, restaurer depuis des sauvegardes saines, notifier, porter plainte, prévenir l’assureur.',
    [
      'Les pirates demandent 50 000 €, le DG veut payer pour aller vite.',
      'On nous dit que payer la rançon c’est plus simple, c’est vrai ?'
    ],
    {
      urgence: 'Oui, tout est chiffré depuis ce matin.',
      preuve: 'Les sauvegardes hors ligne datent d’hier soir.',
      direction: 'Le DG veut payer.',
      journaux: 'L’attaquant est entré par un compte VPN.',
      nis: 'Non, pas concernés.'
    }
  ),
  DX(
    'incid',
    3,
    'Déni de service sur une entité NIS2 : alerte précoce et anti-DDoS',
    'Le service essentiel est indisponible : c’est un incident important pour une entité régulée.',
    'Activer la protection anti-DDoS, envoyer l’alerte précoce sous 24 h, notifier sous 72 h, communiquer aux usagers.',
    [
      'Notre portail de distribution d’énergie est inaccessible depuis ce matin.',
      'Des millions de requêtes bloquent notre site de service public.'
    ],
    {
      nis: 'Oui, entité essentielle.',
      urgence: 'Oui, c’est toujours en cours.',
      donnees: 'Non, aucune donnée volée.',
      clients: 'Les usagers ne peuvent plus déclarer de panne.',
      contrat: 'Notre opérateur propose une protection anti-DDoS.'
    }
  ),
  // ---------- Documentation ----------
  DX(
    'doc',
    1,
    'Politique générale illisible : trop longue et trop technique',
    'Une politique de 80 pages, pleine de détails techniques, que personne ne lit.',
    'Réécrire une politique générale courte, approuvée par la direction ; déplacer les détails dans des politiques thématiques et des procédures.',
    [
      'Notre politique fait 80 pages, personne ne l’a lue, c’est grave ?',
      'L’auditeur dit que notre politique n’est pas une politique.'
    ],
    {
      preuve: 'Elle détaille les ports du pare-feu.',
      direction: 'Le DG ne l’a jamais lue entièrement.',
      procedure: 'Il n’y a pas de politiques thématiques à côté.',
      audit: 'L’audit à blanc l’a relevé.',
      indic: 'Personne ne l’ouvre sur l’intranet.'
    }
  ),
  DX(
    'doc',
    3,
    'Aucune preuve que les processus se déroulent comme prévu (8.1)',
    'Les procédures existent, mais aucun enregistrement ne prouve qu’elles sont appliquées.',
    'Définir les enregistrements à produire (revues, tests, comptes rendus) et les conserver.',
    [
      'L’auditeur nous demande des preuves, on lui dit qu’on le fait, ça ne suffit pas ?',
      'On fait les revues de droits, mais on ne garde rien.'
    ],
    {
      preuve: 'Rien n’est gardé, c’est fait oralement.',
      procedure: 'Oui, les procédures existent.',
      audit: 'L’auditeur a écrit « pas de preuve ».',
      qui: 'Les managers, à l’oral.',
      indic: 'Aucun indicateur.'
    }
  ),
  // ---------- Audit et certification ----------
  DX(
    'audit',
    2,
    'Revue de direction sans décisions (9.3.3)',
    'La revue est une simple présentation : aucune décision, ni action, ni ressource n’en sort.',
    'Traiter tous les éléments d’entrée, conclure par des décisions tracées (améliorations, changements, ressources) dans un compte rendu.',
    [
      'Notre revue de direction, c’est 20 slides et on se quitte, c’est bon ?',
      'L’auditeur dit que notre revue de direction ne sert à rien.'
    ],
    {
      preuve: 'Le support de présentation, pas de compte rendu.',
      direction: 'Le DG écoute mais ne décide rien.',
      audit: 'L’auditeur demande les décisions.',
      indic: 'Les indicateurs sont montrés sans commentaire.',
      repet: 'Toujours comme ça depuis trois ans.'
    }
  ),
  DX(
    'audit',
    3,
    'Programme d’audit qui ne couvre pas tout le périmètre sur le cycle',
    'Depuis trois ans, seuls les services du siège sont audités : les agences et l’exploitation ne l’ont jamais été.',
    'Revoir le programme d’audit pour couvrir toutes les exigences et tout le périmètre sur le cycle, selon l’importance des processus.',
    [
      'Nos agences n’ont jamais été auditées, c’est un problème ?',
      'Le programme d’audit tourne toujours sur les mêmes services.'
    ],
    {
      perim: 'Le siège et 6 agences.',
      preuve: 'Trois rapports, tous sur le siège.',
      certif: 'Le renouvellement est l’an prochain.',
      qui: 'Une seule auditrice interne, au siège.',
      procedure: 'Le programme n’a jamais été revu.'
    }
  ),
  DX(
    'audit',
    4,
    'Constat mal classé : défaillance générale notée en observation',
    'Aucune revue de droits depuis deux ans alors que la politique l’exige : c’est une NC majeure, pas une observation.',
    'Reclasser le constat, lancer une analyse des causes et un plan d’action ; former les auditeurs internes au classement.',
    [
      'Notre auditeur interne a mis « observation » pour l’absence de revue des droits, ça va ?',
      'Le certificateur a trouvé une NC majeure que notre audit interne avait notée en observation.'
    ],
    {
      audit: 'Classé « observation » par l’auditeur interne.',
      preuve: 'Aucune revue de droits depuis deux ans.',
      procedure: 'La politique exige une revue tous les 6 mois.',
      qui: 'Un auditeur interne fraîchement formé.',
      certif: 'L’audit de surveillance arrive.'
    }
  ),
  DX(
    'audit',
    3,
    'Certificat ISO 27001:2013 caduc depuis le 31 octobre 2025',
    'La période de transition vers la version 2022 s’est terminée : un certificat 2013 n’est plus valable.',
    'Organiser au plus vite un audit selon l’ISO 27001:2022 (nouvelle DdA, article 6.3, nouvelles mesures) avec l’organisme de certification.',
    [
      'Un client dit que notre certificat ISO 27001:2013 n’est plus valable, c’est vrai ?',
      'On n’a jamais fait la transition 2022, on est toujours certifiés ?'
    ],
    {
      certif: 'Certificat à la version 2013.',
      dda: 'La DdA liste encore 114 mesures.',
      clients: 'Un appel d’offres nous a été refusé.',
      quand: 'Le certificat devait courir jusqu’en 2026.',
      audit: 'Le dernier audit date de 2024.'
    }
  ),
  DX(
    'audit',
    2,
    'Usage abusif de la marque de certification sur un produit',
    'La certification porte sur le système de management, pas sur un produit : le logo ne va pas sur l’emballage.',
    'Retirer le logo des produits, suivre le règlement d’usage de la marque de l’organisme de certification.',
    [
      'Le marketing a mis le logo ISO 27001 sur notre boîte de logiciel, c’est bien ?',
      'Peut-on écrire « produit certifié ISO 27001 » sur notre application ?'
    ],
    {
      certif: 'Certifiés depuis un an.',
      qui: 'Le service marketing.',
      preuve: 'Le logo est sur l’emballage et le site.',
      perim: 'Le périmètre couvre l’hébergement, pas le produit.',
      procedure: 'Personne n’a lu le règlement d’usage de la marque.'
    }
  ),
  DX(
    'perim',
    3,
    'Périmètre certifié trop étroit pour ce que les clients attendent',
    'Le certificat ne couvre que le service support, alors que les clients pensent que toute la plateforme est certifiée.',
    'Revoir le domaine d’application avec la direction au regard des attentes des clients (4.2, 4.3) et planifier son extension (6.3).',
    [
      'Un client a lu notre certificat et dit qu’il ne couvre presque rien.',
      'Notre périmètre ISO ne couvre que le support, c’est grave ?'
    ],
    {
      perim: 'Le service support uniquement.',
      clients: 'Un grand compte menace de partir.',
      certif: 'Certifiés l’an dernier.',
      direction: 'Le périmètre a été choisi pour aller vite.',
      contrat: 'Le contrat exige la certification de l’hébergement.'
    }
  ),
  DX(
    'perim',
    4,
    'Exigences des parties intéressées non choisies (4.2 c)',
    'On a listé les parties intéressées et leurs attentes, sans dire lesquelles le SMSI prend en charge.',
    'Pour chaque exigence pertinente, décider si le SMSI la traite, le documenter et la relier aux risques et aux objectifs.',
    [
      'On a une liste de 40 attentes de nos clients, on doit toutes les satisfaire ?',
      'L’auditeur demande lesquelles des exigences on traite, je ne comprends pas.'
    ],
    {
      preuve: 'Un registre des parties intéressées sans colonne de décision.',
      audit: 'L’auditeur cite l’article 4.2 c.',
      clients: 'Certains clients demandent des choses contradictoires.',
      direction: 'La direction n’a pas arbitré.',
      certif: 'Étape 1 le mois prochain.'
    }
  ),
  DX(
    'acces',
    2,
    'Revue des droits faite sans trace (5.18)',
    'Les managers disent revoir les droits, mais rien n’est enregistré : impossible de le prouver ni de voir les écarts.',
    'Formaliser la revue (liste extraite, validation par le manager, corrections, archivage) et suivre un indicateur.',
    [
      'On fait la revue des droits par oral avec les managers, ça suffit ?',
      'L’auditeur ne croit pas qu’on revoit les droits.'
    ],
    {
      preuve: 'Aucune trace écrite des revues.',
      procedure: 'La politique demande une revue trimestrielle.',
      indic: 'Aucun indicateur de revue.',
      journaux: 'Des comptes d’anciens stagiaires sont encore actifs.',
      qui: 'Chaque manager, quand il y pense.'
    }
  )
);
