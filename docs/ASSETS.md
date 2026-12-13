# Visuels Dress’n Trip — version Atelier

La boutique actuelle présente un seul modèle en développement, **Le Dressing Atelier** (`DNT-AT-01`). Elle distingue les photographies du prototype physique et les projections de sa prochaine évolution. Aucun rendu n’est présenté comme la photographie d’un produit fini ou d’un stock disponible.

## Photos du prototype actuel

| Usage                     | Source conservée              | Fichier servi                         |
| ------------------------- | ----------------------------- | ------------------------------------- |
| Module chargé hors valise | `assets/prototype/module.png` | `public/images/prototype/module.webp` |
| Module installé en valise | `assets/prototype/valise.png` | `public/images/prototype/valise.webp` |

Ces deux photographies sont extraites de la présentation fournie `Dress_n_Trip_Presentation_Finale_PPE_Pepite.pptx`. Elles montrent le cadre rigide clair à trois compartiments horizontaux. Elles documentent le prototype actuel, sans système de suspension, façade ouvrante, retenues silicone, coussinets de mousse ou habillage extérieur Atelier.

La matière du cadre, ses dimensions exactes, son poids et ses performances ne sont pas déduits de son apparence. Les vêtements et la valise servent à montrer l’usage ; ils ne font pas partie du modèle présenté.

## Projection premium Atelier

| Usage                                  | Source conservée                       | Fichier servi                         |
| -------------------------------------- | -------------------------------------- | ------------------------------------- |
| Vue d’ensemble de la direction Atelier | `assets/generated/atelier-premium.png` | `public/images/atelier/overview.webp` |
| Dressing ouvert                        | Cadrage de la même planche             | `public/images/atelier/open.webp`     |
| Dressing fermé                         | Cadrage de la même planche             | `public/images/atelier/closed.webp`   |
| Détail des aménagements intérieurs     | Cadrage de la même planche             | `public/images/atelier/detail.webp`   |

La planche a été créée avec l’outil intégré imagegen, à partir de la direction demandée pour Dress’n Trip. Elle propose un extérieur chocolat et cognac à aspect cuir vegan, une quincaillerie teinte laiton, une façade ouvrante, des crochets de suspension, des retenues en silicone entre les étagères et des coussinets en mousse encastrés dans les parois latérales intérieures.

Ces éléments sont des **intentions de conception à valider sur la prochaine version**. Le rendu ne confirme ni la composition finale du revêtement, ni les assemblages, la capacité de charge, l’effet anti-plis, la protection des textiles ou contre les liquides. L’esthétique de malle de voyage appartient au projet Dress’n Trip ; aucun partenariat avec une autre marque n’est annoncé. D’autres coloris et formats restent à l’étude.

Les trois cadrages décrivent la même projection. Ils ne constituent pas trois prototypes, trois produits ni des photographies supplémentaires d’un objet fabriqué.

## Logo et archives

Le logo approuvé est conservé dans `assets/brand/dress-n-trip-logo.png` et servi depuis `public/images/brand/dress-n-trip-logo.png`.

Les références initiales sous `references/`, les cinq anciens rendus colorés sous `assets/generated/`, les recadrages sous `assets/catalog/` et les anciennes images servies sous `public/images/catalog/` ou `public/images/concept/` sont conservés pour la traçabilité et la compatibilité des anciennes URL d’image. Les pages client actuelles ne s’en servent plus pour représenter le modèle Atelier.

## Reconstruire et remplacer les fichiers

`npm run assets` appelle `scripts/prepare-current-assets.mjs`. Le script utilise uniquement les PNG inclus dans le dépôt et reconstruit les WebP du prototype et de la projection Atelier ; aucune clé API, URL distante ou dépendance à un chemin local extérieur au projet n’est nécessaire.

Les emplacements publics constituent les points de remplacement pour les futures photographies autorisées du produit final. Conserver les cadrages adaptés à chaque usage, publier les caractéristiques réellement vérifiées et revoir les mentions de projection, les textes alternatifs et les métadonnées au moment de ce remplacement. Ne pas supprimer les réserves avant validation des matériaux, de la conception et des essais.
