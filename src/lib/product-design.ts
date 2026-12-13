export const gallery = [
  {
    id: 'open',
    label: 'le concept ouvert',
    src: '/images/atelier/open.webp',
    alt: 'Projection du module en plastique mat : deux étagères réglables, bandes de contact, façade ouverte avec clips et joint périphérique',
    kind: 'concept',
  },
  {
    id: 'adjustment',
    label: 'le réglage des étagères',
    src: '/images/atelier/adjustment.webp',
    alt: 'Schéma de concept : deux étagères se déplacent indépendamment vers le haut et le bas dans un cadre rigide',
    kind: 'concept',
  },
  {
    id: 'mechanism',
    label: 'le blocage à vis intérieur',
    src: '/images/atelier/mechanism.webp',
    alt: 'Détail projeté du blocage à vis, encadré par deux bandes de mousse, et des bandes de contact sur la tablette',
    kind: 'concept',
  },
  {
    id: 'prototype-module',
    label: 'le prototype réel hors valise',
    src: '/images/prototype/module.webp',
    alt: 'Photo du prototype physique actuel : cadre clair rigide et trois compartiments chargés de vêtements',
    kind: 'prototype',
  },
  {
    id: 'prototype-valise',
    label: 'le prototype réel en valise',
    src: '/images/prototype/valise.webp',
    alt: 'Photo du prototype physique actuel inséré dans une valise cabine bordeaux',
    kind: 'prototype',
  },
  {
    id: 'reference',
    label: 'le dessin de référence fourni',
    src: '/images/prototype/adjustable-reference.webp',
    alt: 'Dessin de référence fourni par l’équipe : cadre rectangulaire fin avec deux étagères, jaune et verte',
    kind: 'reference',
  },
] as const;

export const imageLabels = {
  concept: {
    badge: 'Rendu du concept Atelier',
    caption:
      'Projection générée : structure et étagères en plastique, habillage vegan en option. Pièces d’aspect métallisé en plastique peint argenté. Géométrie, matières et poids à valider. Les détails communs sont illustrés en finition ivoire.',
  },
  prototype: {
    badge: 'Photo du prototype actuel',
    caption:
      'Photographie fournie du prototype physique actuel. L’équipe confirme deux étagères réglables et un blocage intérieur à vis ; les nouveaux équipements restent à développer.',
  },
  reference: {
    badge: 'Dessin de référence fourni',
    caption:
      'Dessin de conception transmis par l’équipe, utilisé comme référence de forme et de disposition. Ce document n’est pas une photographie du produit fabriqué.',
  },
} as const;

export const designDetails = [
  {
    id: 'adjustment',
    title: 'Des étagères réglables',
    text: 'Deux étagères intérieures, chacune mobile vers le haut ou le bas, pour répartir trois espaces selon les vêtements. Un principe déjà présent sur le prototype, confirmé par l’équipe.',
    image: gallery[1],
    icon: 'layers',
  },
  {
    id: 'locking',
    title: 'Un blocage à vis intérieur',
    text: 'Après le réglage, les vis intérieures fixent les étagères à la hauteur choisie. Le rendu explore des supports compacts et des guidages intégrés ; leur forme définitive reste à valider.',
    image: gallery[2],
    icon: 'grip',
  },
  {
    id: 'plastic',
    title: 'La légèreté comme objectif',
    text: 'Un corps et des étagères en plastique, avec une finition mate ou un habillage en cuir vegan fin. Les pièces d’aspect métallisé sont prévues en plastique peint argenté. Épaisseur, assemblage et poids seront testés sur prototype.',
    image: gallery[0],
    icon: 'layers',
  },
  {
    id: 'front',
    title: 'Une façade à clips',
    text: 'Un panneau fin se ferme avec des clips, contre un joint périphérique envisagé. L’étanchéité est un objectif à tester ; elle n’est pas encore démontrée.',
    image: gallery[0],
    icon: 'door',
  },
  {
    id: 'damping',
    title: 'Des bandes qui amortissent',
    text: 'Des bandes de mousse sont prévues devant et derrière les lignes de fixation, pour amortir le jeu sans gêner les vis. Sur les tablettes, des bandes souples légèrement adhérentes visent à limiter les micro-déplacements sans retenir les fibres. Matière, tenue et contact textile à tester.',
    image: gallery[2],
    icon: 'grip',
  },
  {
    id: 'hanging',
    title: 'Une suspension à développer',
    text: 'Des attaches rabattables sont esquissées au sommet. Leur fixation, la stabilité et la charge admissible devront être validées avant tout usage suspendu.',
    image: gallery[0],
    icon: 'hanger',
  },
] as const;
