/**
 * Module : fondamentaux de la sécurité de l'information (domaine 1)
 *
 * Actifs, DIC, menace, vulnérabilité, risque, mesures, grands principes.
 */

M({
  id: 'fond',
  t: "Les fondamentaux de la sécurité de l'information",
  ic: 'shield',
  col: '#2457c5',
  ep: 'Domaine 1 · Principes et concepts',
  gens: ['risque', 'ale', 'dispo'],
  cours: `
# 1. L'information est un actif
Un **actif** est tout élément qui a de la **valeur** pour l'organisme. L'information en fait partie, quelle que soit sa forme : fichier, base de données, papier, conversation, mémoire d'un salarié.
- **Actifs primordiaux** : les informations et les processus métier (le fichier clients, la paie, la production).
- **Actifs supports** : ce qui porte les actifs primordiaux : matériels, logiciels, réseaux, locaux, personnes, prestataires.
> On protège d'abord l'information et les processus métier. Les serveurs ne sont que des supports : leur valeur vient de ce qu'ils portent.

# 2. Les trois propriétés : D, I, C
|Propriété|Définition (ISO/IEC 27000)|Exemple d'atteinte|
|Confidentialité|l'information n'est pas rendue disponible ni divulguée à des personnes, entités ou processus non autorisés|fuite du fichier des salaires|
|Intégrité|l'information est exacte et complète|un virement dont le RIB a été modifié|
|Disponibilité|l'information est accessible et utilisable à la demande par une entité autorisée|site de vente en ligne bloqué par un DDoS|
- En anglais on dit **CIA** (Confidentiality, Integrity, Availability) ; en français **DIC** ou **CID**.
- Autres propriétés souvent citées : **authenticité**, **imputabilité** (savoir qui a fait quoi), **non-répudiation**, **fiabilité**.
> La sécurité de l'information, c'est la préservation de la confidentialité, de l'intégrité et de la disponibilité de l'information.

# 3. Menace, vulnérabilité, risque
|Terme|Ce que c'est|Exemple|
|Menace|cause potentielle d'un incident indésirable|un rançongiciel, un incendie, une erreur humaine|
|Vulnérabilité|faiblesse d'un actif ou d'une mesure qu'une menace peut exploiter|un serveur non mis à jour|
|Risque|effet de l'incertitude sur les objectifs ; en pratique, combinaison d'une vraisemblance et de conséquences|chiffrement des données clients par un rançongiciel|
|Mesure (contrôle)|mesure qui maintient ou modifie un risque|sauvegarde hors ligne, correctifs, MFA|
|Risque résiduel|risque qui subsiste après traitement|le risque qui reste malgré les sauvegardes|
= Niveau de risque = vraisemblance × conséquence (gravité)
- Une vulnérabilité sans menace capable de l'exploiter ne crée pas de risque. Une menace sans vulnérabilité non plus.
- L'**événement** de sécurité est un fait observé (une alerte, une tentative). L'**incident** est un événement (ou une série) qui a une probabilité significative de compromettre l'activité ou de menacer la sécurité.
! Piège classique : « le pirate » est une **source de menace**, « le phishing » est une **menace**, « l'absence de formation » est une **vulnérabilité**.

# 4. Les familles de mesures
|Selon l'effet|Rôle|Exemple|
|Préventive|empêche l'incident de se produire|contrôle d'accès, chiffrement, formation|
|Détective|repère l'incident quand il se produit|journalisation, détection d'intrusion, alarme|
|Corrective|limite les dommages et rétablit la situation|restauration de sauvegarde, plan de continuité|
- Selon leur nature (thèmes de l'ISO 27002:2022) : **organisationnelles**, **liées aux personnes**, **physiques**, **technologiques**.
- Selon la norme 27002, on ajoute des attributs : type de mesure (préventive, détective, corrective), propriétés D-I-C, concepts de cybersécurité (identifier, protéger, détecter, répondre, rétablir).

# 5. Les grands principes
- **Besoin d'en connaître** : on n'accède qu'aux informations nécessaires à sa mission.
- **Moindre privilège** : chaque compte n'a que les droits strictement nécessaires.
- **Séparation des tâches** : une même personne ne doit pas pouvoir à la fois initier et valider une opération sensible.
- **Défense en profondeur** : plusieurs couches indépendantes, pour qu'une seule défaillance ne suffise pas.
- **Sécurité dès la conception** (by design) et **par défaut** : penser la sécurité dès le début d'un projet, avec des réglages sûrs par défaut.
- **Approche par les risques** : on investit là où le risque est le plus élevé, pas partout de la même façon.
> Aucune mesure n'apporte une sécurité absolue : on vise un risque résiduel acceptable pour la direction.

# 6. Sécurité de l'information, cybersécurité, vie privée
|Domaine|Ce qu'il couvre|
|Sécurité de l'information|toute l'information, sous toutes ses formes (papier et oral compris)|
|Cybersécurité|la protection dans le cyberespace : systèmes connectés, réseaux, attaques en ligne|
|Sécurité informatique|les systèmes informatiques eux-mêmes|
|Protection de la vie privée|les données à caractère personnel et les droits des personnes (RGPD, ISO/IEC 27701)|
- La sécurité de l'information est la plus large : un document papier oublié dans un train la concerne, sans être un sujet « cyber ».

# 7. Classer l'information
Un schéma courant à 4 niveaux :
|Niveau|Exemple|Règle type|
|Public|plaquette commerciale|diffusion libre|
|Interne|organigramme, procédures|réservé au personnel|
|Confidentiel|contrats, données RH|besoin d'en connaître, chiffrement en transfert|
|Secret / très confidentiel|projet de fusion, secrets de fabrication|liste nominative, chiffrement, traçabilité|
- C'est le **propriétaire de l'actif** qui classe l'information, selon les besoins D-I-C et les exigences légales.
`,
  gloss: [
    ['Actif', "Tout élément ayant de la valeur pour l'organisme"],
    ['Actif primordial', 'Information ou processus métier à protéger en priorité'],
    ['Actif support', 'Élément qui porte un actif primordial : matériel, logiciel, réseau, local, personne'],
    [
      'Confidentialité',
      "Propriété d'une information non divulguée à des personnes, entités ou processus non autorisés"
    ],
    ['Intégrité', "Propriété d'exactitude et de complétude"],
    ['Disponibilité', "Propriété d'être accessible et utilisable à la demande par une entité autorisée"],
    ['Authenticité', "Propriété selon laquelle une entité est ce qu'elle prétend être"],
    ['Non-répudiation', "Capacité à prouver qu'une action a bien eu lieu et qui l'a faite"],
    ['Imputabilité', 'Possibilité de relier une action à son auteur'],
    ['Menace', "Cause potentielle d'un incident indésirable"],
    ['Vulnérabilité', "Faiblesse d'un actif ou d'une mesure pouvant être exploitée par une menace"],
    ['Risque', "Effet de l'incertitude sur les objectifs"],
    ['Vraisemblance', 'Possibilité que quelque chose se produise'],
    ['Conséquence', "Effet d'un événement affectant les objectifs"],
    ['Niveau de risque', 'Importance du risque, combinaison des conséquences et de leur vraisemblance'],
    ['Mesure de sécurité', 'Mesure qui maintient ou modifie un risque (aussi appelée contrôle)'],
    ['Risque résiduel', 'Risque subsistant après le traitement du risque'],
    [
      'Événement de sécurité',
      'Occurrence indiquant une possible violation de la sécurité ou une défaillance des mesures'
    ],
    [
      'Incident de sécurité',
      "Un ou plusieurs événements susceptibles de compromettre l'activité ou de menacer la sécurité"
    ],
    ['Mesure préventive', 'Mesure qui empêche un incident de se produire'],
    ['Mesure détective', 'Mesure qui repère un incident en cours ou passé'],
    ['Mesure corrective', 'Mesure qui limite les dommages et rétablit la situation'],
    ['Besoin d’en connaître', "Principe d'accès limité aux informations nécessaires à la mission"],
    ['Moindre privilège', 'Principe selon lequel un compte ne reçoit que les droits strictement nécessaires'],
    ['Séparation des tâches', 'Répartition des tâches incompatibles entre plusieurs personnes'],
    ['Défense en profondeur', 'Superposition de couches de protection indépendantes'],
    ['Propriétaire de l’actif', "Personne responsable d'un actif, de sa classification et de ses accès"],
    ['Classification', 'Niveau de sensibilité attribué à une information selon ses besoins de protection'],
    ['Cybersécurité', 'Protection des personnes, organisations et systèmes dans le cyberespace'],
    ['Source de menace', "Personne ou phénomène à l'origine d'une menace (attaquant, salarié, nature)"]
  ],
  ex: [
    q(
      "Le RIB d'un fournisseur a été modifié dans le logiciel de comptabilité par un fraudeur. Quelle propriété est d'abord atteinte ?",
      ['Intégrité', 'Disponibilité', 'Confidentialité'],
      "L'information n'est plus exacte : c'est une atteinte à l'intégrité. La confidentialité concerne la divulgation, la disponibilité l'accès."
    ),
    q(
      "Le site de vente en ligne d'une PME est inaccessible pendant 6 heures à cause d'une attaque par déni de service (DDoS). Quelle propriété est atteinte ?",
      ['Disponibilité', 'Intégrité', 'Confidentialité'],
      "Les données ne sont ni volées ni modifiées, mais elles ne sont plus accessibles : c'est la disponibilité."
    ),
    q(
      'Un salarié envoie par erreur le fichier des salaires à toute l’entreprise. Quelle propriété est atteinte ?',
      ['Confidentialité', 'Intégrité', 'Disponibilité'],
      "Des personnes non autorisées ont eu accès à l'information : c'est une atteinte à la confidentialité."
    ),
    q(
      "Dans une PME, le serveur de fichiers n'a pas reçu de correctif depuis 2 ans. Comment qualifier ce fait ?",
      ['Une vulnérabilité', 'Une menace', 'Un incident'],
      "C'est une faiblesse qu'une menace (un logiciel malveillant, un attaquant) peut exploiter : une vulnérabilité."
    ),
    q(
      "Selon l'ISO/IEC 27000, qu'est-ce qu'une menace ?",
      [
        "La cause potentielle d'un incident indésirable",
        "Une faiblesse d'un actif",
        "L'effet de l'incertitude sur les objectifs"
      ],
      "La menace est une cause potentielle. La faiblesse est la vulnérabilité ; l'effet de l'incertitude sur les objectifs est la définition du risque."
    ),
    q(
      "Selon l'ISO/IEC 27000 (reprise de l'ISO 31000), le risque est :",
      [
        "l'effet de l'incertitude sur les objectifs",
        'la probabilité qu’un pirate attaque',
        'une faiblesse exploitable'
      ],
      "C'est la définition générale du risque, reprise de l'ISO 31000. En pratique, on l'estime par une vraisemblance et des conséquences."
    ),
    q(
      'Une alarme de détection d’intrusion dans une salle serveur est une mesure :',
      ['détective', 'préventive', 'corrective'],
      "Elle ne bloque pas l'intrus : elle signale sa présence. C'est une mesure de détection."
    ),
    q(
      "La restauration d'une sauvegarde après un rançongiciel est une mesure :",
      ['corrective', 'préventive', 'détective'],
      'Elle rétablit la situation après l’incident : mesure corrective.'
    ),
    q(
      "L'authentification multifacteur (MFA) sur la messagerie est surtout une mesure :",
      ['préventive', 'détective', 'corrective'],
      "Elle empêche l'usage d'un mot de passe volé : elle prévient l'incident."
    ),
    q(
      'Quel exemple est un actif primordial ?',
      [
        'Le fichier des clients et le processus de facturation',
        'Le serveur qui héberge la base clients',
        'Le câble réseau du 2e étage'
      ],
      'Les actifs primordiaux sont les informations et les processus métier. Le serveur et le câble sont des actifs supports.'
    ),
    q(
      'Qui classe une information selon sa sensibilité ?',
      [
        "Le propriétaire de l'actif",
        "Le prestataire d'hébergement",
        "N'importe quel utilisateur qui l'a reçue"
      ],
      "C'est le propriétaire de l'actif qui en est responsable : il fixe la classification et valide les accès."
    ),
    q(
      'Un comptable peut créer un fournisseur ET valider les paiements vers ce fournisseur. Quel principe est violé ?',
      ['La séparation des tâches', 'La défense en profondeur', 'La disponibilité'],
      "Une même personne cumule deux tâches incompatibles (créer et payer) : la fraude devient facile. C'est la séparation des tâches qui manque."
    ),
    q(
      'Pare-feu, antivirus, MFA, sauvegarde hors ligne et sensibilisation, tous en même temps : quel principe est appliqué ?',
      ['La défense en profondeur', 'Le besoin d’en connaître', 'La non-répudiation'],
      "Plusieurs couches indépendantes : si l'une cède, les autres tiennent. C'est la défense en profondeur."
    ),
    q(
      'Quel domaine est le plus large ?',
      ["La sécurité de l'information", 'La cybersécurité', 'La sécurité informatique'],
      "La sécurité de l'information couvre aussi le papier et l'oral. La cybersécurité vise surtout le cyberespace."
    ),
    q(
      'Une signature électronique qualifiée empêche l’auteur de nier avoir signé. Quelle propriété apporte-t-elle ?',
      ['La non-répudiation', 'La disponibilité', 'Le cloisonnement'],
      "Pouvoir prouver qu'une action a eu lieu et qui l'a faite, sans contestation possible : c'est la non-répudiation."
    ),
    vf(
      'Une vulnérabilité qu’aucune menace ne peut exploiter ne crée pas de risque.',
      true,
      'Le risque naît de la rencontre entre une menace et une vulnérabilité. Sans l’une ou l’autre, pas de scénario de risque.'
    ),
    vf(
      "La sécurité de l'information ne concerne que les données numériques.",
      false,
      "Elle couvre l'information sous toutes ses formes : papier, conversation, connaissances des salariés."
    ),
    vf(
      'Tout événement de sécurité est un incident de sécurité.',
      false,
      "Un événement (une alerte, une tentative bloquée) ne devient incident que s'il a une probabilité significative de compromettre l'activité ou la sécurité."
    ),
    vf(
      'Après traitement, il reste toujours un risque résiduel.',
      true,
      "Aucune mesure n'est parfaite. Le but est que ce risque résiduel soit acceptable et accepté par les propriétaires des risques."
    ),
    vf(
      'Le moindre privilège consiste à donner à chacun les droits les plus faibles possibles, même s’il ne peut plus travailler.',
      false,
      "Le moindre privilège, c'est les droits strictement nécessaires à la mission : ni plus, ni moins."
    ),
    vf(
      "L'ISO 27002:2022 classe les mesures en 4 thèmes : organisationnelles, liées aux personnes, physiques et technologiques.",
      true,
      "Ce sont les 4 thèmes de l'ISO 27002:2022, repris dans l'Annexe A de l'ISO 27001:2022 (articles 5 à 8)."
    ),
    tr(
      'Les trois propriétés de base sont la [confidentialité], l’[intégrité] et la [disponibilité].',
      ['authenticité', 'traçabilité'],
      'C’est le triptyque DIC (CIA en anglais).'
    ),
    tr(
      'Une [menace] exploite une [vulnérabilité] pour porter atteinte à un [actif].',
      ['mesure', 'risque résiduel'],
      'Le scénario de risque relie une menace, une vulnérabilité et un actif.'
    ),
    tr(
      "Le niveau de risque combine la [vraisemblance] d'un scénario et sa [conséquence].",
      ['vulnérabilité', 'classification'],
      'Niveau de risque = vraisemblance × conséquence, selon les échelles définies par l’organisme.'
    ),
    rel(
      'Relie chaque situation à la propriété atteinte',
      [
        ['Fichier clients revendu sur un forum', 'Confidentialité'],
        ['Montant d’une facture modifié', 'Intégrité'],
        ['Messagerie en panne toute la journée', 'Disponibilité'],
        ['Compte utilisé sans qu’on puisse savoir par qui', 'Imputabilité']
      ],
      'Divulgation → confidentialité ; modification → intégrité ; inaccessibilité → disponibilité ; auteur inconnu → imputabilité.'
    ),
    rel(
      'Relie chaque élément à sa catégorie',
      [
        ['Rançongiciel', 'Menace'],
        ['Mot de passe « 123456 »', 'Vulnérabilité'],
        ['Base de données des patients', 'Actif primordial'],
        ['Sauvegarde hors ligne', 'Mesure'],
        ['Groupe cybercriminel', 'Source de menace']
      ],
      'La menace est la cause potentielle, la vulnérabilité la faiblesse, la mesure ce qui modifie le risque.'
    ),
    tri(
      'Classe ces mesures selon leur effet',
      {
        Préventive: ['Chiffrement du disque', 'Formation au phishing', 'Badge d’accès'],
        Détective: ['Journalisation des connexions', 'Alarme intrusion', 'Antivirus qui alerte'],
        Corrective: ['Restauration de sauvegarde', 'Plan de reprise', 'Réinstallation du poste']
      },
      'Préventive = empêcher ; détective = repérer ; corrective = réparer et rétablir.'
    ),
    tri(
      'Actif primordial ou actif support ?',
      {
        'Actif primordial': ['Fichier de paie', 'Processus de commande', 'Plans d’un nouveau produit'],
        'Actif support': [
          'Serveur de messagerie',
          'Ordinateur portable',
          'Prestataire d’hébergement',
          'Local d’archives'
        ]
      },
      'Le primordial a la valeur métier ; le support le porte ou le traite.'
    ),
    er(
      "La disponibilité est la propriété d'une information {exacte et complète|accessible et utilisable à la demande par une entité autorisée}.",
      "« Exacte et complète », c'est l'intégrité. La disponibilité, c'est l'accès quand on en a besoin."
    ),
    er(
      'Un serveur non mis à jour est une {menace|vulnérabilité}.',
      "C'est une faiblesse exploitable : une vulnérabilité. La menace serait le malware qui l'exploite."
    ),
    er(
      'Le risque qui subsiste après traitement s’appelle le risque {inhérent|résiduel}.',
      'Le risque inhérent (ou initial) est avant traitement ; le résiduel est après.'
    ),
    er(
      'Selon le principe du {plus grand|moindre} privilège, un compte ne reçoit que les droits nécessaires.',
      'Moindre privilège : le strict nécessaire.'
    ),
    ord(
      "Remets dans l'ordre la chaîne qui mène à un incident",
      [
        'Une source de menace (groupe cybercriminel)',
        'Une menace (courriel piégé)',
        'Une vulnérabilité exploitée (salarié non formé)',
        'Un incident (postes chiffrés)',
        'Des conséquences (arrêt de la production)'
      ],
      'Source → menace → vulnérabilité → incident → conséquences : c’est la logique d’un scénario de risque.'
    ),
    cw(
      'Mots croisés : les fondamentaux',
      [
        ['MENACE', "Cause potentielle d'un incident"],
        ['ACTIF', "Ce qui a de la valeur pour l'organisme"],
        ['RISQUE', "Effet de l'incertitude sur les objectifs"],
        ['INTEGRITE', 'Exactitude et complétude'],
        ['INCIDENT', 'Événement qui compromet la sécurité'],
        ['MESURE', 'Elle maintient ou modifie un risque'],
        ['RESIDUEL', 'Se dit du risque qui reste après traitement']
      ],
      'Le vocabulaire de base de l’ISO/IEC 27000.'
    ),
    num(
      'Sur une échelle de 1 à 4, un scénario a une vraisemblance de 3 et une gravité de 4. Quel est son niveau de risque (vraisemblance × gravité) ?',
      12,
      '',
      0,
      'Niveau = 3 × 4 = 12 sur un maximum de 16.'
    )
  ]
});
