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
    title: 'Moins déballer.\nPlus découvrir.',
    eyebrow: 'L’esprit Dress’n Trip',
    intro: 'Et si l’on passait moins de temps à ranger, et plus de temps à profiter du voyage ?',
    sections: [
      {
        title: 'Une idée simple, une envie d’ailleurs.',
        paragraphs: [
          'La valise que l’on ouvre, les piles de vêtements que l’on déplace, puis que l’on replie au moment de repartir… Dress’n Trip part de ce petit rituel que l’on aimerait simplifier.',
          'Le concept : un dressing souple qui accueille vos vêtements dans la valise et se suspend à l’arrivée. Vos affaires restent ensemble. Votre esprit peut déjà être ailleurs.',
        ],
      },
      {
        title: 'Le quotidien comme point de départ.',
        paragraphs: [
          'Nous imaginons un objet utile, accessible et agréable à utiliser. Des compartiments ouverts pour voir ses affaires, un format pliable pour passer d’un lieu à un autre, et cinq nuances faciles à aimer.',
          'Il ne s’agit pas d’une promesse de performance déjà éprouvée : c’est notre intention de conception, que les prototypes et les essais devront confirmer.',
        ],
      },
      {
        title: 'Une collection qui prend forme.',
        paragraphs: [
          'Dress’n Trip est un projet en développement. Les images sont des illustrations de concept ; les deux formats, les matières, les dimensions et les prix sont provisoires.',
          'Nous choisissons de vous montrer cette étape avec transparence. Il n’existe pas encore d’avis clients vérifiés ni d’historique de commercialisation à raconter. La suite s’écrira avec le produit final.',
        ],
      },
    ],
  },
  'notre-savoir-faire': {
    title: 'Le sens du détail.\nL’envie de faire simple.',
    eyebrow: 'Matières & savoir-faire',
    intro:
      'Une conception centrée sur la praticité, le rangement et la réutilisation. Des intentions claires, des choix à valider.',
    sections: [
      {
        title: 'D’abord, l’usage.',
        paragraphs: [
          'Le concept réunit trois compartiments et une suspension à deux points, illustrés dans les visuels. L’objectif est de retrouver ses vêtements sans tout déplacer à chaque arrivée.',
          'Le passage entre position repliée et suspendue, l’accès aux compartiments et la compatibilité avec différentes penderies feront partie des essais sur prototype.',
        ],
      },
      {
        title: 'Matières : choisir, puis vérifier.',
        paragraphs: [
          'Le tissage olive et les finitions visibles sont des représentations du concept. La composition, le grammage, la résistance des coutures, la tenue des fermetures et la charge admissible restent à confirmer.',
          'Aucune propriété déperlante, imperméable, certification ou origine de fabrication n’est revendiquée. Les consignes d’entretien seront définies à partir des matières finales.',
        ],
      },
      {
        title: 'Deux formats envisagés.',
        paragraphs: [
          'Un format cabine et un grand format sont proposés pour explorer différents besoins de rangement. Les illustrations ne montrent pas leur échelle respective.',
          'Dimensions ouvertes et repliées, poids, capacité et compatibilité avec les bagages : à confirmer pour chaque format avant toute vente réelle.',
        ],
      },
      {
        title: 'La suite, étape par étape.',
        paragraphs: [
          'Étape prévue : valider les matériaux et les dimensions sur prototype. Étape prévue : tester les fixations, les fermetures et les manipulations répétées. Étape prévue : publier les caractéristiques vérifiées et les photos du produit final.',
          'Ce programme est prévisionnel. Aucune de ces étapes n’est présentée comme achevée.',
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
          'Les visuels de marque et les références proviennent du dossier de projet fourni. Les images produit de la boutique sont des rendus de concept générés : elles ne représentent pas un stock fabriqué.',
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
          'Vous pouvez explorer le catalogue, choisir un coloris et un format, créer un panier, enregistrer des favoris et valider un formulaire de simulation. La validation ne conclut aucune vente et ne réserve aucun stock.',
        ],
      },
      {
        title: 'Produits et prix indicatifs.',
        paragraphs: [
          'Les cinq coloris et deux formats sont provisoires. Les prix exploratoires de 24,90 € et 34,90 € servent exclusivement au test. Fiscalité, disponibilité et caractéristiques contractuelles ne sont pas confirmées.',
          'Les visuels sont des illustrations de concept. Les vêtements, valises et décors ne font pas partie d’une offre.',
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
      'Si vous suspendez un organisateur, vérifiez d’abord la stabilité de la penderie et l’adéquation des fixations. Ne surchargez pas l’installation. Au moment du retour, rassemblez vos affaires par compartiment et faites un dernier tour de la chambre, des prises jusqu’aux étagères.',
  },
];
