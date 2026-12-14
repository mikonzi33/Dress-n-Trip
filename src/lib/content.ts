import { demoPolicies } from './policies';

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
      'Un cadre rectangulaire, deux étagères réglables et trois espaces de rangement. Le mini-dressing évolue à partir de son mécanisme déjà présent sur le prototype.',
    sections: [
      {
        title: 'On ne défait plus sa valise, on l’installe.',
        paragraphs: [
          'La valise que l’on ouvre, les piles de vêtements que l’on déplace, puis que l’on replie au moment de repartir… Dress’n Trip part de ce petit rituel que l’on aimerait simplifier.',
          'Dress’n Trip imagine un module amovible pour regrouper les tenues dans la valise que l’on possède déjà. Deux étagères intérieures créent trois espaces de rangement, dont les hauteurs s’adaptent à l’organisation souhaitée.',
        ],
      },
      {
        title: 'Une première étape bien réelle.',
        paragraphs: [
          'Les photographies montrent notre prototype physique actuel : un cadre rigide clair et deux étagères intérieures formant trois compartiments. Chaque étagère se règle indépendamment vers le haut ou vers le bas, puis se bloque à la hauteur choisie au moyen de fixations internes à vis.',
          'Ce réglage et ce blocage sont déjà présents sur le prototype, selon la confirmation de l’équipe projet. Les photos montrent également le module chargé hors de la valise, puis installé dans une valise cabine.',
          'Ce premier prototype ne possède pas encore de système de suspension, de façade ouvrante ou de finitions Atelier. Sa composition exacte, ses dimensions et son poids ne sont pas publiés comme des caractéristiques définitives.',
        ],
      },
      {
        title: 'Atelier, la prochaine intention.',
        paragraphs: [
          'La direction Atelier conserve un cadre rectangulaire fin et deux étagères en plastique envisagés. Elle se décline en quatre finitions de projet : plastique mat Ivoire & taupe, puis habillage fin en cuir vegan Kaki, Café foncé ou Café clair. Ces trois revêtements sont étudiés sur la même base plastique, avec la légèreté comme objectif.',
          'Les crochets, clips, boutons et languettes d’aspect métallisé sont prévus en plastique peint argenté. Le choix du polymère, du revêtement et de leurs assemblages reste à valider ; la finition visuelle ne détermine pas la construction du filetage intérieur.',
          'Le design projeté prévoit une façade ouvrante à clips, un joint périphérique, une suspension et de fines bandes de contact souples pour accompagner le maintien des vêtements pliés. Des bandes de mousse sont envisagées à l’avant et à l’arrière de la ligne intérieure de vis et de guidage, sans gêner le réglage ni l’accès aux fixations. Ces ajouts restent à réaliser et à tester sur la prochaine version.',
        ],
      },
      {
        title: 'Le soin du détail, avec transparence.',
        paragraphs: [
          'Le modèle Atelier est en développement. Le choix du polymère, les finitions, les assemblages, le maintien des vêtements et l’usage en suspension doivent encore être validés sur un prototype complet. Aucun poids final ni résultat de légèreté n’est annoncé à ce stade.',
          'Les quatre finitions peuvent être explorées dans la démonstration. D’autres formats restent à l’étude. Aucun avis client, test de performance, certificat ou partenariat commercial n’est présenté comme acquis. Nous montrons le chemin parcouru et les choix qu’il reste à éprouver.',
        ],
      },
    ],
  },
  'notre-savoir-faire': {
    title: 'Deux étagères réglables.\nUne organisation à composer.',
    eyebrow: 'Matières & savoir-faire',
    intro:
      'Le réglage en hauteur et le blocage intérieur à vis font déjà partie du prototype. La ligne Atelier développe ce mécanisme dans un cadre fin, en explorant un corps et des étagères en plastique avec la légèreté comme objectif.',
    sections: [
      {
        title: 'Deux étagères intérieures, trois espaces à régler.',
        paragraphs: [
          'Le cadre contient exactement deux étagères intérieures. Elles divisent le module en trois espaces de rangement et peuvent chacune être déplacées indépendamment vers le haut ou vers le bas. Le réglage permet de composer la hauteur des compartiments selon les tenues à organiser.',
          'Cette fonction est confirmée par l’équipe projet sur le prototype actuel. Les photos montrent le module chargé hors de la valise, puis inséré dans une valise cabine. La course de réglage, les dimensions, le poids et la compatibilité avec d’autres bagages restent à préciser.',
        ],
      },
      {
        title: 'Un blocage à vis à l’intérieur du module.',
        paragraphs: [
          'Chaque étagère est immobilisée à la hauteur choisie par une fixation interne à vis. Ce blocage fait partie du mécanisme actuel : l’aménagement peut être réglé, puis maintenu dans la position retenue.',
          'La projection explore des guides en plastique intégrés aux parois et de petits éléments de serrage internes. Leur géométrie finale, leur nombre et leur assemblage ne sont pas présentés comme une construction déjà vérifiée. La charge admissible, la tenue du serrage et les manipulations répétées devront être caractérisées par des essais.',
        ],
      },
      {
        title: 'Le plastique, une piste pour alléger le module.',
        paragraphs: [
          'Un corps et deux étagères en plastique sont envisagés pour la prochaine version. Les teintes ivoire et taupe, un aspect mat, le plastique coloré et une éventuelle finition peinte font partie de la recherche. Le polymère, ses épaisseurs, le procédé de fabrication et le revêtement éventuel restent à sélectionner et à tester.',
          'Les éléments d’aspect métallisé sont prévus en plastique peint argenté : crochets, clips, boutons et languettes conservent une finition visuelle discrète. La construction du filetage et des éléments de fixation porteurs reste à définir et à tester.',
          'La légèreté est un objectif de conception, pas une performance mesurée du modèle final. Le poids réel, la charge supportée, la tenue des surfaces et l’entretien devront être établis sur un prototype complet. Les rendus montrent une projection ; ils ne certifient ni la composition, ni la résistance, ni l’origine de fabrication.',
        ],
      },
      {
        title: 'Quatre finitions, une même structure fine.',
        paragraphs: [
          'La finition Ivoire & taupe présente la direction plastique mate. Les versions Kaki, Café foncé et Café clair explorent un habillage extérieur fin en cuir vegan sur la même coque plastique. Leur composition, leur épaisseur et leur tenue restent à valider, en conservant le gabarit fin du module.',
          'La fiche permet de choisir la finition et de visualiser le déplacement des deux étagères. Cette prévisualisation illustre le réglage physique ; elle ne constitue pas un plan coté et n’enregistre pas les hauteurs dans le panier ou le récapitulatif de simulation.',
        ],
      },
      {
        title: 'Des contacts souples, des réglages accessibles.',
        paragraphs: [
          'De fines bandes en élastomère souple, de type silicone ou gomme, sont envisagées sur les zones en contact avec les vêtements. Leur légère adhérence vise à limiter les petits glissements des tenues pliées. La matière et l’accroche restent à choisir pour tenir compte notamment des lainages, des fibres et des peluches.',
          'Des bandes de mousse encastrées sont prévues en avant et en arrière de la ligne intérieure de vis et de guidage. Elles visent à amortir le jeu et les mouvements, en laissant les vis accessibles et les étagères libres de se régler. Leur implantation, leur densité et leur tenue devront être éprouvées.',
          'Les essais devront mesurer le maintien, l’accumulation de fibres et de peluches, ainsi que les éventuels résidus ou marques sur les tissus. Aucun résultat de maintien absolu, de protection anti-plis ou de compatibilité avec tous les textiles n’est annoncé.',
        ],
      },
      {
        title: 'Une façade à clips, une protection à éprouver.',
        paragraphs: [
          'La prochaine version prévoit une façade ouvrante maintenue fermée par des clips, associée à un joint périphérique. L’ensemble vise à limiter l’entrée d’eau ; l’étanchéité demeure un objectif de conception, sans performance mesurée ni certification à ce stade.',
          'La fermeture, le joint, leurs manipulations répétées et leur poids devront être testés ensemble. Le système de suspension est lui aussi prévu pour une prochaine version, avec une stabilité et une charge admissible à valider. Ces équipements ne sont pas présents sur le prototype photographié.',
        ],
      },
      {
        title: 'Les prochaines validations.',
        paragraphs: [
          'Les dimensions, le poids total, la capacité, la compatibilité avec les bagages, les assemblages et les manipulations répétées feront partie des essais sur la version complète. Le maintien des tenues, le contact avec les fibres, les résidus éventuels et l’entrée d’eau devront être évalués ; les effets sur le froissement nécessitent des tests comparatifs.',
          'Un même modèle en développement est proposé en quatre finitions de projection. D’autres formats restent à l’étude. Les caractéristiques vérifiées, les tarifs finaux des habillages vegan et les photos du produit final seront publiés avant toute vente réelle.',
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
          demoPolicies.shippingNote,
          'Le formulaire utilise la France pour tester le parcours. Cela ne définit pas encore une zone de livraison commerciale.',
          'Aucun transporteur, délai, numéro de suivi ou promesse de disponibilité n’est associé à cette simulation.',
        ],
      },
      {
        title: 'Frais de livraison : ce qui reste à fixer.',
        paragraphs: [
          'Le dossier du projet prévoit un coût logistique interne. Ce coût n’est pas un tarif de livraison facturé au client et ne confirme pas une livraison offerte. Les frais réels seront indiqués avant toute vente.',
          'Aucun délai d’expédition ou de livraison n’est confirmé. Les délais de paiement fournisseur du prévisionnel ne sont pas des délais de livraison client.',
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
          demoPolicies.returnsNote,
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
          'La version de démonstration est publiée sur Vercel. Les coordonnées complètes de l’hébergeur et les informations applicables au futur domaine commercial doivent être finalisées avant lancement.',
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
          'Vous pouvez découvrir le modèle en développement, choisir l’une des quatre finitions projetées, prévisualiser le réglage des étagères, créer un panier, enregistrer un favori et valider un formulaire de simulation. La validation ne conclut aucune vente et ne réserve aucun stock.',
        ],
      },
      {
        title: 'Modèle en développement et prix annoncé.',
        paragraphs: [
          demoPolicies.priceNote,
          'Le prix du prévisionnel est exprimé toutes taxes comprises (TTC). Il sert ici aux quatre configurations de démonstration, sans calcul de taxe supplémentaire au panier. Le régime fiscal réel, la facturation, la disponibilité et les caractéristiques contractuelles restent à valider avant la vente.',
          'Les photos du prototype actuel et les rendus de projection Atelier sont identifiés séparément. Le plastique et ses finitions, les trois habillages vegan, les pièces en plastique peint argenté, la suspension, la façade à clips avec joint, les bandes de contact souples et les mousses autour du guidage appartiennent au design projeté. La légèreté, le maintien et l’étanchéité sont des objectifs à tester. Les vêtements, valises et décors ne sont pas inclus. Les hauteurs affichées dans la prévisualisation ne sont pas enregistrées comme une personnalisation du produit commandé.',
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
