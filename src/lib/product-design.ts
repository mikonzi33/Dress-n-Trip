export const gallery = [
  {
    id: 'open',
    label: 'le concept ouvert',
    src: '/images/atelier/open.webp',
    alt: 'Rendu du concept Atelier ouvert avec trois compartiments, deux crochets et sa façade ouvrante',
    kind: 'concept',
  },
  {
    id: 'closed',
    label: 'le concept fermé',
    src: '/images/atelier/closed.webp',
    alt: 'Rendu du concept fermé : extérieur chocolat, bordures cognac et fermoir ton laiton',
    kind: 'concept',
  },
  {
    id: 'detail',
    label: 'les détails intérieurs',
    src: '/images/atelier/detail.webp',
    alt: 'Projection des retenues en silicone et des coussinets en mousse encastrés dans la paroi intérieure',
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
] as const;
export const designDetails = [
  {
    id: 'front',
    title: 'Une façade qui se referme',
    text: 'Un panneau ouvrant et un fermoir ton laiton pour réunir les vêtements dans un module fermé. Un détail de conception à valider sur le prochain prototype.',
    image: gallery[1],
    icon: 'door',
  },
  {
    id: 'silicone',
    title: 'Des retenues en silicone',
    text: 'Des bandes intérieures envisagées devant chaque compartiment pour accompagner le maintien des vêtements. Leur fixation et leur tension restent à tester.',
    image: gallery[2],
    icon: 'grip',
  },
  {
    id: 'foam',
    title: 'Des mousses encastrées',
    text: 'Des coussinets intégrés aux parois latérales, sous une finition douce. L’objectif : soigner le contact avec les vêtements sans encombrer les étagères.',
    image: gallery[2],
    icon: 'layers',
  },
  {
    id: 'hanging',
    title: 'Une suspension intégrée',
    text: 'Deux points de suspension renforcés sont dessinés au sommet du module. La fixation et la charge admissible devront être validées avant tout usage suspendu.',
    image: gallery[0],
    icon: 'hanger',
  },
] as const;
