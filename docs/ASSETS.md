# Visuels Dress’n Trip — Atelier à étagères réglables

La boutique actuelle présente un seul modèle en développement, **Le Dressing Atelier** (`DNT-AT-01`), à **34,99 €**. Sa finition projetée est `ivoire-taupe` (« Ivoire & taupe »). Elle distingue trois types de sources : photographies du prototype physique, référence technique fournie et projections de conception générées. Aucun rendu ou schéma n’est présenté comme une photographie du produit fabriqué ou d’un stock disponible.

## Photos du prototype actuel

| Usage                     | Source conservée              | Fichier servi                         |
| ------------------------- | ----------------------------- | ------------------------------------- |
| Module chargé hors valise | `assets/prototype/module.png` | `public/images/prototype/module.webp` |
| Module installé en valise | `assets/prototype/valise.png` | `public/images/prototype/valise.webp` |

Ces deux photographies sont extraites de la présentation fournie `Dress_n_Trip_Presentation_Finale_PPE_Pepite.pptx`. Elles montrent un cadre rigide clair et des vêtements répartis dans trois compartiments, hors de la valise puis dans une valise cabine.

Le porteur de projet a confirmé que le prototype comporte **deux étagères qui se déplacent indépendamment en hauteur et se bloquent par des vis intérieures**. Le plastique pour le corps et les étagères est une piste demandée pour la prochaine version, pas une composition confirmée de ce prototype. Les photos ne montrent pas les évolutions prévues de façade, suspension, bandes de contact ou mousses encastrées.

La formulation du plastique, ses épaisseurs, les dimensions exactes, la masse et les performances ne sont pas déduites de l’apparence des photos. Les vêtements et la valise servent à montrer l’usage ; ils ne font pas partie du modèle présenté.

## Référence technique de réglage

| Usage                                                      | Source conservée                            | Fichier servi                                       |
| ---------------------------------------------------------- | ------------------------------------------- | --------------------------------------------------- |
| Compréhension des étagères mobiles et du blocage intérieur | `assets/prototype/adjustable-reference.png` | `public/images/prototype/adjustable-reference.webp` |

Cette image fournie est une **référence technique**, et non une photographie supplémentaire du prototype physique. Son rôle est d’expliquer le réglage vertical indépendant des deux étagères et le blocage à vis. Elle reste identifiée séparément des photos réelles et des rendus générés.

## Projection actuelle : plastique fin, ivoire et taupe

| Usage                                      | Source conservée                              | Fichier servi                           |
| ------------------------------------------ | --------------------------------------------- | --------------------------------------- |
| Vue d’ensemble de la direction actuelle    | `assets/generated/atelier-lightweight-v4.png` | `public/images/atelier/overview.webp`   |
| Module ouvert et deux étagères réglables   | Cadrage principal de la même planche          | `public/images/atelier/open.webp`       |
| Schéma technique de déplacement vertical   | Zone supérieure droite de la même planche     | `public/images/atelier/adjustment.webp` |
| Détail du mécanisme et des vis intérieures | Zone inférieure droite de la même planche     | `public/images/atelier/mechanism.webp`  |

La planche actuelle a été créée avec l’outil intégré imagegen selon les précisions du porteur de projet : une coque rigide fine en plastique, deux étagères mobiles en plastique, trois compartiments et un blocage à vis intérieur. La finition mate ivoire et taupe est une projection esthétique ; un traitement peint éventuel, le polymère précis et les épaisseurs ne sont pas confirmés.

L’objectif est une structure fine et légère. **Aucun poids mesuré, gain de place chiffré, charge admissible, résultat anti-plis ou niveau de protection n’est établi par ces images.** La géométrie représentée reste une proposition de conception et ne remplace pas un plan de fabrication validé.

La version projetée ajoute une façade fine en plastique à fermeture par clips avec un joint périphérique. Des bandes de mousse sont envisagées à l’avant et à l’arrière de la ligne des vis et des guides. De fines bandes de silicone ou d’élastomère légèrement agrippantes sont prévues à l’avant et à l’arrière de chaque étagère et du fond pour chercher à limiter les petits mouvements des vêtements.

Ces ajouts, comme la suspension, sont des **propositions de conception non validées, absentes du prototype photographié**. Les matériaux et fixations, la compression des mousses et du joint, la fermeture des clips et le comportement des bandes au contact des textiles doivent être testés. Ne pas transformer les objectifs d’adhérence modérée, de faible rétention de peluches et d’absence de marques en promesses de résultat : aucune immobilité totale, étanchéité ou propriété « sans peluches » n’est confirmée. D’autres coloris et formats restent à l’étude ; ils ne sont pas des variantes commerciales disponibles.

Les cadrages et le schéma montrent différentes lectures de la même projection. Ils ne représentent pas plusieurs prototypes fabriqués ou plusieurs produits.

## Logo et archives

Le logo approuvé est conservé dans `assets/brand/dress-n-trip-logo.png` et servi depuis `public/images/brand/dress-n-trip-logo.png`.

Les références initiales sous `references/`, les cinq anciens rendus textiles colorés, les projections Atelier précédentes chocolat/cognac à aspect cuir et détails teinte laiton, les recadrages sous `assets/catalog/` et leurs anciennes images publiques sont conservés pour la traçabilité et la compatibilité des anciennes URL d’image. La planche intermédiaire `assets/generated/atelier-lightweight-v3.png` est également archivée ; la source courante des WebP est la version `v4`. Ces archives ne constituent plus la direction actuelle du produit et ne doivent pas être remises en avant comme telles. Les pages client représentent le modèle actuel avec les photos, la référence technique et la projection fine en plastique décrites ci-dessus.

## Reconstruire et remplacer les fichiers

`npm run assets` appelle `scripts/prepare-current-assets.mjs`. Le script utilise les sources incluses dans le dépôt pour reconstruire les WebP des photos du prototype, de la référence technique et de la projection actuelle ; aucune clé API, URL distante ou dépendance à un chemin local extérieur au projet n’est nécessaire.

Les emplacements publics constituent les points de remplacement pour les futures photographies autorisées du produit final. Conserver les cadrages adaptés à chaque usage, publier les caractéristiques réellement vérifiées et revoir les mentions de projection, les textes alternatifs et les métadonnées au moment de ce remplacement. Ne pas supprimer les réserves avant validation des matériaux, de la conception et des essais.
