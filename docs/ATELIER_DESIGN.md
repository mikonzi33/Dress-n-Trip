# Atelier — direction produit du 13 décembre 2026

## Sources et priorité

La présentation produit fournie (diapositives 1 et 3) et les photos du propriétaire montrent un prototype physique : cadre rigide clair, trois compartiments horizontaux, module chargé hors valise puis inséré dans une valise cabine. La composition de ce cadre n’est pas spécifiée. Il ne comporte pas de suspension ou de façade ouvrante.

Le propriétaire a ensuite demandé une évolution premium : suspension, façade ouvrante, retenues silicone dans les compartiments, mousses encastrées sur les parois latérales intérieures et revêtement extérieur en cuir vegan. Ces demandes remplacent l’ancien concept textile souple. Le prix explicitement annoncé par le propriétaire est **34,99 €** ; il prévaut sur les anciens montants de la présentation.

Les prévisions financières, personas, statistiques d’enquête et pistes de partenariats du dossier ne sont pas utilisés comme preuves commerciales sur la boutique.

## Ce qui est présenté

- **Prototype actuel** : deux photographies réelles sous `assets/prototype/`, reproduites sans remplacement du produit.
- **Atelier** : une projection générée avec l’outil intégré **imagegen**, conservant la structure rigide à trois compartiments et ajoutant les détails demandés. Palette chocolat/cognac/ivoire, surpiqûres claires et métal ton laiton, sous l’identité propre Dress’n Trip.
- **À valider** : composition du revêtement, silicone, mousses, dimensions, poids, assemblages, mécanismes, charge suspendue, entretien, maintien, effet sur les plis et protection contre les liquides. Aucune certification, performance ou origine n’est supposée.

## Assets

La source de la projection est `assets/generated/atelier-premium.png`. Les fichiers `public/images/atelier/overview.webp`, `open.webp`, `closed.webp` et `detail.webp` sont des versions optimisées et des recadrages du même rendu. Ils ne constituent pas quatre photographies indépendantes. Les deux photos de prototype sont servies depuis `public/images/prototype/`.

Le script `scripts/prepare-current-assets.mjs` permet de reconstruire les fichiers servis depuis les sources incluses. Il ne nécessite aucun accès API ou chemin propre à un ordinateur.

## Catalogue et continuité

Un modèle de développement est actif : `DNT-AT-01`, route canonique `/produit/dressing-de-voyage-atelier/`, prix de référence `3499` centimes dans `src/lib/catalog.ts`. `announcedPrice` fournit le prix formaté aux métadonnées et aux textes. Les autres coloris et formats sont des extensions à l’étude.

Les anciennes routes cabine et grand format restent générées, avec une explication et la canonique Atelier. Les anciens SKU ne sont pas transformés silencieusement en un produit différent : ils sont retirés du panier et des favoris à l’hydratation, avec une notification. Les reçus de simulation déjà créés conservent leurs montants historiques.

## Prompt final (outil intégré imagegen)

Use case: product-mockup. Asset type: premium industrial design concept board for Dress’n Trip, a removable suitcase wardrobe insert based on reference images. Image1 and image2 are shape and function references: rigid light-colored rectangular box with EXACTLY THREE horizontal open clothing compartments, two internal dividers, compact nearly square front profile, sized conceptually to fit inside an existing cabin suitcase. Create a refined premium evolution with these REQUIRED visible features: 1) TWO substantial polished brass swivel hanging hooks attached to reinforced top anchors so the entire rigid module can hang from a wardrobe rail; 2) a full-height hinged front door/panel, shown open 110 degrees on the main unit and closed on a second smaller view; 3) silicone clothing-retention straps/low transparent silicone retaining bands inside EACH shelf across the folded clothes, NOT long external straps; 4) recessed padded foam cushions on both INSIDE SIDEWALLS, covered in cream microfiber, visibly inset into the rigid side panels rather than bulky protruding pillows; 5) exterior entirely clad in finely grained dark chocolate brown VEGAN leather with cognac tan edge piping, rounded reinforced corners, precise cream saddle stitching, brass small clasps and a restrained small embossed Dress’n Trip wordmark. A luxury heritage travel trunk feeling, original brand identity, no third-party logos, no LV letters, no repeating monogram, no decorative checkers. Palette chocolate/cognac/ivory/brass. The main open unit dominates two-thirds of the landscape composition at a front three-quarter angle suspended from a minimal oak rail with hooks clearly visible, showing 3 compartments with folded charcoal, cream and grey clothes retained by transparent silicone bands. On the right a smaller view of the SAME EXACT product with front cover shut showing leather and latch. At lower right a detailed macro inset of the silicone retainer and inset padded sidewall; arrange on warm ivory studio background with plenty of breathing room, high-end photorealistic 3D concept render, soft directional studio lighting and subtle shadows. No people, no wheels, no external suitcase, no marketing copy, no labels, no dimensions, no water drops. Keep engineering plausible, door hinges and two suspension anchors visible, exactly three compartments, not a soft cloth hanging closet.
