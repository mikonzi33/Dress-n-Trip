export type InfoSection = { title: string; paragraphs: string[] };
export type InfoPage = {
  title: string;
  eyebrow: string;
  intro: string;
  sections: InfoSection[];
  provisional?: boolean;
};
export const infoPages: Record<string, InfoPage> = {
  'notre-histoire': {
    title: 'L’esprit du voyage.\nLe sens de l’organisation.',
    eyebrow: 'L’esprit Dress’n Trip',
    intro:
      'Un mini-dressing pour la valise existante. Une idée devenue prototype, qui ouvre aujourd’hui un nouveau chapitre de design.',
    sections: [
      {
        title: 'On ne défait plus sa valise, on l’installe.',
        paragraphs: [
          'La valise que l’on ouvre, les piles de vêtements que l’on déplace, puis que l’on replie au moment de repartir… Dress’n Trip part de ce petit rituel que l’on aimerait simplifier.',
          'Dress’n Trip imagine un module amovible à trois compartiments pour regrouper les tenues dans la valise que l’on possède déjà. L’organisation accompagne le voyage, du moment où l’on prépare ses affaires à celui où l’on les retrouve.',
        ],
      },
      {
        title: 'Une première étape bien réelle.',
        paragraphs: [
          'Les photographies montrent notre prototype physique actuel : un cadre rigide clair, trois compartiments horizontaux et des vêtements rangés à l’intérieur. Le module a été installé dans une valise cabine pour explorer cet usage concret.',
          'Ce premier prototype ne possède pas encore de système de suspension, de façade ouvrante ou d’habillage Atelier. Sa composition exacte, ses dimensions et son poids ne sont pas publiés comme des caractéristiques définitives.',
        ],
      },
      {
        title: 'Atelier, la prochaine intention.',
        paragraphs: [
          'La direction Atelier donne à cette organisation une allure de malle de voyage : teintes chocolat et cognac, habillage extérieur en cuir vegan envisagé et finitions métalliques teinte laiton. Une identité propre à Dress’n Trip, pensée jusque dans les détails intérieurs.',
          'Le design projeté prévoit une façade ouvrante, une suspension, des retenues en silicone entre les étagères et des coussinets en mousse encastrés dans les parois intérieures. Ces éléments apparaissent dans les rendus de projection ; ils ne sont pas encore présents sur le prototype photographié.',
        ],
      },
      {
        title: 'Le soin du détail, avec transparence.',
        paragraphs: [
          'Le modèle Atelier est en développement. Les matières finales, les assemblages, le maintien des vêtements et l’usage en suspension doivent encore être validés sur un prototype complet.',
          'Les formats et coloris supplémentaires restent à l’étude. Aucun avis client, test de performance, certificat ou partenariat commercial n’est présenté comme acquis. Nous montrons le chemin parcouru et les choix qu’il reste à éprouver.',
        ],
      },
    ],
  },
  'notre-savoir-faire': {
    title: 'Une nouvelle allure.\nChaque détail à éprouver.',
    eyebrow: 'Matières & savoir-faire',
    intro:
      'La ligne Atelier associe une structure organisée à une direction de design inspirée des malles de voyage. Voici ce qui existe aujourd’hui et ce qui guide la prochaine version.',
    sections: [
      {
        title: 'Trois compartiments, un point de départ tangible.',
        paragraphs: [
          'Le prototype physique présente un cadre rigide clair et trois compartiments horizontaux. Les photos fournies montrent le module chargé hors de la valise, puis inséré dans une valise cabine.',
          'Cette preuve de concept permet d’explorer l’organisation et la manipulation du module. Elle ne démontre pas encore une compatibilité universelle, un gain de place mesuré ou une réduction des plis.',
        ],
      },
      {
        title: 'Un habillage Atelier à développer.',
        paragraphs: [
          'Le projet prévoit un extérieur en cuir vegan, dans des tons chauds chocolat et cognac, avec des détails métalliques teinte laiton. « Cuir vegan » désigne ici la matière non animale envisagée pour l’habillage ; sa composition précise et sa provenance restent à sélectionner et à vérifier.',
          'Les rendus illustrent cette intention esthétique. Ils ne constituent pas une photographie d’un produit fini, ni une certification de matière ou une preuve de durabilité. L’origine de fabrication et les consignes d’entretien seront précisées après validation.',
        ],
      },
      {
        title: 'Maintenir les tenues, accompagner les gestes.',
        paragraphs: [
          'Des retenues en silicone entre les étagères sont prévues pour accompagner le maintien des vêtements. Des coussinets en mousse encastrés dans les parois latérales intérieures font également partie du design projeté.',
          'Leur forme, leur densité, leurs fixations et leur comportement au contact des textiles doivent être testés. Aucun résultat anti-plis, antichoc ou de protection contre les liquides n’est revendiqué à ce stade.',
        ],
      },
      {
        title: 'Ouvrir, accéder, suspendre : une évolution prévue.',
        paragraphs: [
          'La façade ouvrante et le système de suspension appartiennent à la prochaine version Atelier. Ils visent un accès direct aux compartiments et une nouvelle façon d’installer son dressing à destination.',
          'Le prototype physique actuel n’en est pas équipé. Les mécanismes, la stabilité et la charge admissible devront être validés avant qu’un usage en suspension puisse être recommandé.',
        ],
      },
      {
        title: 'Les prochaines validations.',
        paragraphs: [
          'Les dimensions, le poids, la capacité, la compatibilité avec les bagages, les assemblages et les manipulations répétées feront partie des essais sur la version complète. Les éventuels effets sur le froissement nécessitent des tests comparatifs.',
          'Un seul modèle en développement est présenté dans la boutique. D’autres formats et coloris restent à l’étude. Les caractéristiques vérifiées et les photos du produit final seront publiées avant toute vente réelle.',
        ],
      },
    ],
  },
  'livraison-retours': {
    title: 'Livraison & retours',
    eyebrow: 'Les informations utiles',
    provisional: true,
    intro:
      'Cette boutique est une démonstration : aucune commande réelle, aucun colis et aucun retour physique ne sont traités.',
    sections: [
      {
        title: 'Ce que simule le parcours.',
        paragraphs: [
          'Le formulaire utilise la France comme pays de livraison. Le tarif de 0,00 € sert uniquement au calcul de démonstration : il ne constitue pas une offre de livraison gratuite.',
          'Aucun transporteur, délai, numéro de suivi ou promesse de disponibilité n’est associé à cette simulation.',
        ],
      },
      {
        title: 'À compléter avant le lancement — TODO.',
        paragraphs: [
          'Zones desservies, origine d’expédition, transporteurs, tarifs, éventuel seuil de gratuité et délais indicatifs : à définir et à publier.',
          'Procédure en cas de colis perdu ou endommagé, interlocuteur et moyen de contact vérifié : à compléter.',
        ],
      },
      {
        title: 'Retours et réclamations — TODO.',
        paragraphs: [
          'Les modalités applicables aux ventes réelles, l’adresse de retour, les frais éventuels, le formulaire et le traitement des remboursements doivent être établis et validés avant toute commercialisation.',
          'Aucune politique de retour commerciale n’est promise dans cette version. Vous pouvez retirer librement les articles de votre panier de démonstration.',
        ],
      },
    ],
  },
  'mentions-legales': {
    title: 'Mentions légales',
    eyebrow: 'En toute transparence',
    provisional: true,
    intro:
      'Version de démonstration du projet Dress’n Trip. Les informations d’identification commerciale ci-dessous restent à compléter avant le lancement.',
    sections: [
      {
        title: 'Éditeur du site — TODO avant commercialisation.',
        paragraphs: [
          'Raison sociale ou identité de l’éditeur, forme juridique, capital le cas échéant, siège, numéro d’immatriculation/SIRET et TVA : non fournis, à renseigner.',
          'Responsable de publication, adresse de contact vérifiée et téléphone professionnel : à renseigner. Aucune identité d’entreprise n’est inventée dans cette démonstration.',
        ],
      },
      {
        title: 'Hébergement — informations à finaliser.',
        paragraphs: [
          'Le dépôt contient une configuration de publication statique compatible avec Sites ou un hébergement Next.js. Les coordonnées complètes de l’hébergeur retenu pour le domaine commercial doivent être renseignées avant lancement.',
        ],
      },
      {
        title: 'Images et contenu.',
        paragraphs: [
          'Les visuels de marque et les références proviennent du dossier de projet fourni. Les photographies du cadre clair montrent le prototype physique actuel. Les rendus Atelier sont des projections de design générées : ils montrent une évolution envisagée, pas un stock fabriqué ni un produit fini.',
          'Les droits sur le nom, le logo, le domaine et l’ensemble des ressources doivent être vérifiés par l’éditeur avant exploitation commerciale. Aucun partenariat de distribution n’est annoncé.',
        ],
      },
      {
        title: 'Statut du site.',
        paragraphs: [
          'Le panier, les favoris et le parcours de commande permettent de tester l’expérience. Aucun paiement, aucune commande commerciale ni confirmation de livraison ne sont produits.',
        ],
      },
    ],
  },
  confidentialite: {
    title: 'Votre confidentialité',
    eyebrow: 'Vos données, simplement',
    provisional: true,
    intro:
      'La démonstration limite les données au fonctionnement local de la boutique. Voici ce qui se passe dans cette version.',
    sections: [
      {
        title: 'Panier et favoris sur cet appareil.',
        paragraphs: [
          'Le navigateur enregistre les références des variantes, les quantités et les favoris dans son stockage local, sous la clé dress-n-trip-shop-v1. Aucun compte client n’est créé.',
          'Pour les effacer, retirez vos articles et favoris ou supprimez les données du site dans votre navigateur. Sans stockage autorisé, la boutique fonctionne pendant la session mais peut oublier votre sélection au rechargement.',
        ],
      },
      {
        title: 'Formulaires de démonstration.',
        paragraphs: [
          'Les coordonnées de livraison restent dans la mémoire du formulaire et ne sont ni transmises à un serveur ni enregistrées dans le récapitulatif. Utilisez des informations fictives. Après navigation ou rechargement, ces champs sont réinitialisés.',
          'Le formulaire de contact et la newsletter vérifient les champs localement. Aucun message n’est envoyé, aucune liste externe n’est alimentée et ces données ne sont pas conservées.',
        ],
      },
      {
        title: 'Récapitulatif de simulation.',
        paragraphs: [
          'Seuls un identifiant de test, la date, les références, les quantités et le montant simulé sont conservés dans le stockage de session de l’onglet sous la clé dress-n-trip-demo-receipt. Aucune adresse ni aucun e-mail n’y figure.',
          'Ce récapitulatif disparaît à la fermeture de la session de l’onglet selon les réglages de votre navigateur.',
        ],
      },
      {
        title: 'Services techniques et mesure d’audience.',
        paragraphs: [
          'Cette application n’intègre aucun outil d’analyse d’audience, traceur publicitaire ni police chargée à distance. L’hébergeur peut traiter des données techniques nécessaires à la diffusion du site ; ses conditions et durées doivent être précisées pour la publication commerciale.',
        ],
      },
      {
        title: 'À compléter pour la vente réelle — TODO.',
        paragraphs: [
          'Identité et contact du responsable de traitement, finalités, bases applicables, prestataires, durées de conservation, modalités d’exercice des droits et gestion des consentements : à définir avec les services réellement activés.',
          'Cette page décrit la démonstration actuelle ; elle doit être revue avant de brancher paiement, livraison, compte client, newsletter ou outil de mesure.',
        ],
      },
    ],
  },
  cgv: {
    title: 'Conditions de démonstration',
    eyebrow: 'Avant de continuer',
    provisional: true,
    intro:
      'Aucune vente réelle n’est proposée dans cette version. Ce document explique le test de la boutique ; les CGV commerciales restent à établir.',
    sections: [
      {
        title: 'Objet de la démonstration.',
        paragraphs: [
          'Vous pouvez découvrir le modèle en développement, créer un panier, enregistrer un favori et valider un formulaire de simulation. La validation ne conclut aucune vente et ne réserve aucun stock.',
        ],
      },
      {
        title: 'Modèle en développement et prix annoncé.',
        paragraphs: [
          'Le prix affiché sur la fiche est le prix annoncé pour le modèle en développement. Il sert au calcul de cette simulation, sans possibilité de paiement. La fiscalité, la disponibilité et les caractéristiques contractuelles doivent être finalisées avant toute vente réelle.',
          'Les photos du prototype actuel et les rendus de projection Atelier sont identifiés séparément. La suspension, la façade ouvrante, les retenues en silicone, les coussinets en mousse et l’habillage extérieur appartiennent au design projeté. Les formats et coloris supplémentaires restent à l’étude. Les vêtements, valises et décors ne sont pas inclus.',
        ],
      },
      {
        title: 'Paiement, livraison et confirmation.',
        paragraphs: [
          'Aucune carte bancaire n’est demandée. Aucun prestataire de paiement n’est connecté. Le bouton de confirmation crée uniquement un récapitulatif de test dans l’onglet courant.',
          'Aucun e-mail, aucune facture, aucune expédition ni aucun remboursement réel ne sont déclenchés. La simulation peut être annulée sans effet commercial.',
        ],
      },
      {
        title: 'CGV commerciales — TODO avant lancement.',
        paragraphs: [
          'L’identité du vendeur, les caractéristiques essentielles, les prix et taxes, les conditions de paiement, de livraison, de rétractation, les garanties applicables et les moyens de résolution des litiges doivent être renseignés et validés avant toute vente.',
          'Ces éléments ne sont pas inventés dans cette version. Le passage au commerce réel nécessite un circuit de paiement sécurisé, des stocks vérifiés, des conditions complètes et un processus de traitement des commandes.',
        ],
      },
    ],
  },
};
export const articles = [
  {
    id: 'valise-capsule',
    number: '01',
    title: 'Composer une valise qui vous ressemble.',
    tag: 'Avant le départ',
    text: 'Commencez par les moments de votre séjour : trajet, promenade, dîner, repos. Posez une tenue par situation sur le lit, puis cherchez les pièces qui peuvent servir plusieurs fois. Une palette de couleurs facile à associer aide à créer plusieurs tenues avec moins de vêtements.',
    extra:
      'Préparez vos affaires avant de choisir ce que vous ajoutez « au cas où ». Gardez les objets dont vous avez besoin pendant le trajet dans un compartiment directement accessible. La bonne valise contient ce qui vous est utile, dans un ordre que vous comprenez.',
  },
  {
    id: 'rangement',
    number: '02',
    title: 'Ranger par usage, retrouver sans chercher.',
    tag: 'Dans la valise',
    text: 'Regroupez ce qui sert ensemble : les vêtements du quotidien, les affaires de nuit et les petits accessoires. Choisissez une méthode de pliage cohérente et des piles peu hautes, pour repérer vos affaires au premier regard.',
    extra:
      'Réservez une pochette distincte pour le linge porté. Avant de fermer, vérifiez que les fermetures ne forcent pas et que les objets rigides ne compriment pas les pièces fragiles. Pour tout organisateur, suivez les dimensions et limites de charge du produit final.',
  },
  {
    id: 'arrivee',
    number: '03',
    title: 'À l’arrivée, prendre cinq minutes pour soi.',
    tag: 'Sur place',
    text: 'Choisissez un espace pour vos affaires dès l’arrivée. Sortez ce qui doit être aéré, séparez les objets du trajet de ceux du séjour et placez vos essentiels à portée de main. Ce petit rituel permet de retrouver rapidement ses repères.',
    extra:
      'Posez votre module de rangement sur une surface stable et adaptée, sans forcer les parois de la valise. Suivez les indications du produit final pour sa manipulation et sa charge. Au moment du retour, rassemblez vos affaires par compartiment et faites un dernier tour de la chambre, des prises jusqu’aux étagères.',
  },
];
