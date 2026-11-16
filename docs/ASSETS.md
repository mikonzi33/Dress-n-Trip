# Visuels Dress’n Trip

Les images du dossier fourni sont des concepts, pas des photographies d’un stock fabriqué. Les deux références de page sont conservées dans `references/` et ne sont jamais affichées en tant qu’interface.

| Usage                  | Source conservée                                                  | Fichier servi                               |
| ---------------------- | ----------------------------------------------------------------- | ------------------------------------------- |
| Logo approuvé          | `assets/brand/dress-n-trip-logo.png`                              | `public/images/brand/dress-n-trip-logo.png` |
| Héros valise + placard | `assets/generated/hero.png`                                       | `public/images/concept/hero.webp`           |
| Catalogue, 5 couleurs  | `assets/generated/{coloris}.png`                                  | `public/images/catalog/{coloris}.webp`      |
| Détail matière         | `assets/generated/material.png`                                   | `public/images/concept/material.webp`       |
| Vue repliée            | `references/original-concept-suitcase.png`, zone image sans texte | `public/images/concept/packed.webp`         |
| Vue suspendue          | `references/original-concept-hanging.png`, zone image sans texte  | `public/images/concept/hanging.webp`        |

Les cinq identifiants de couleur sont `vert-olive`, `beige`, `anthracite`, `bleu-marine` et `terracotta`. Les fichiers `assets/catalog/*-reference-crop.png` sont conservés pour la traçabilité, mais ne servent pas les cartes interactives.

Les rendus ont été créés avec l’outil intégré imagegen à partir des références originales. Les deux crochets, les sangles crème et les trois compartiments restent cohérents. Les vues matière et valise restent olive quelle que soit la couleur choisie ; leurs libellés l’indiquent. Les deux formats utilisent une illustration commune sans échelle contractuelle.

`npm run assets` reconstruit les WebP et l’icône à partir des sources locales, sans API ou chemin propre à un ordinateur. Les sources de génération et les prompts sont inclus, sans dépendance à une URL d’image distante.

Pour la commercialisation : remplacer les fichiers servis par des photos autorisées du produit réel, conserver les rapports de cadrage, compléter les dimensions et matières dans le catalogue, puis revoir les mentions « concept », les textes alternatifs et les métadonnées. Ne pas retirer les réserves avant vérification du produit.
