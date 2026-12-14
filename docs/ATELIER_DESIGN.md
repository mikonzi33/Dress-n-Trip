# Atelier — direction produit du 13 décembre 2026

## Sources et priorité

La présentation fournie et les deux photographies montrent un prototype physique : cadre rigide clair, exactement deux étagères intérieures créant trois compartiments, chargé hors valise puis inséré dans une valise cabine. La composition de ce premier cadre n’est pas spécifiée.

Le propriétaire a ensuite fourni un dessin de conception rectangulaire fin, conservé dans `assets/prototype/adjustable-reference.png`, et confirmé que les deux étagères du prototype se déplacent indépendamment vers le haut et le bas, puis se fixent avec un blocage intérieur à vis. Ce principe est confirmé par l’équipe ; le dessin et les photos ne prouvent pas la géométrie finale des guidages, le nombre de fixations ou une charge admissible.

La direction actuelle donne la priorité à un **corps et des étagères en plastique**, à un **objectif de faible poids** et à quatre finitions : plastique mat Ivoire & taupe, ou habillage fin en **cuir vegan Kaki, Café foncé ou Café clair**. Le propriétaire précise que les pièces d’aspect métallique sont en **plastique peint argenté**. Le gabarit reste fin ; l’ancienne malle volumineuse n’est pas réintroduite. Le prix de base annoncé reste **34,99 €** et sert aux quatre configurations de démonstration ; les tarifs définitifs des finitions vegan restent à confirmer.

Les prévisions financières, personas, statistiques d’enquête et pistes de partenariats du dossier ne constituent pas des preuves commerciales pour la boutique.

## Conception actuelle

- Cadre fin, deux étagères indépendantes réglables en hauteur et blocage intérieur à vis : principe actuel confirmé par le propriétaire.
- Plastique mat ivoire/taupe : piste de matière et de finition pour le prochain modèle, pas une composition de prototype déjà vérifiée.
- Habillages fins en cuir vegan kaki et deux tons café, sur la même base plastique. La composition et les assemblages restent à valider.
- Pièces d’aspect métallisé en plastique peint argenté : crochets, clips, boutons et languettes. Ne pas les décrire comme des accessoires en métal massif. Le détail des filetages et éléments porteurs reste à définir.
- Façade fine avec clips et joint périphérique : évolution prévue visant à limiter les entrées d’eau. L’étanchéité n’est ni mesurée ni garantie.
- Mousses tampons encastrées devant et derrière les lignes de fixation : évolution prévue pour amortir le jeu, sans gêner le réglage ni l’accès aux vis.
- Bandes de contact fines et légèrement adhérentes sur chaque tablette et le fond : silicone ou autre élastomère souple envisagé, avec l’objectif de limiter les micro-déplacements des vêtements sans retenir les fibres.
- Suspension discrète et retenues intérieures : développement prévu, encore absent du prototype photographié.

À déterminer par essais : polymère, procédé, épaisseurs, teinte ou peinture, masse totale, assemblages, maintien et charge, résistance des clips/joint, entrées d’eau, collecte de peluches, résidus et marques sur chaque textile, entretien et vieillissement. Ne jamais annoncer un mouvement nul, un poids chiffré, une imperméabilité ou une absence de peluches comme acquis. Le rendu exprime une intention, pas une validation industrielle.

## Images et provenance

Les quatre sources actuelles sont `assets/generated/atelier-plastic-silver-v5.png`, `atelier-vegan-kaki-v5.png`, `atelier-vegan-cafe-v5.png` et `atelier-vegan-caramel-v5.png`, créées avec l’outil intégré **imagegen** à partir de la version v4. Elles conservent la même disposition : module ouvert à gauche, schéma en haut à droite, détail du mécanisme en bas à droite. Les WebP actuels sont leurs optimisations/recadrages, pas des photographies indépendantes. La correspondance exacte est documentée dans `ASSETS.md` et les prompts complets dans `IMAGE_PROMPTS_VEGAN.md`.

Les sources `assets/prototype/module.png` et `valise.png` sont les photographies réelles extraites du dossier fourni. `adjustable-reference.png` est le dessin de référence fourni : une troisième catégorie visuelle explicitement identifiée dans la galerie. Il ne faut pas le présenter comme une photo ou comme un rendu généré.

`atelier-premium.png` conserve l’ancienne proposition rejetée ; `atelier-lightweight-v3.png` et `atelier-lightweight-v4.png` sont des étapes précédentes. Ces archives ne sont pas utilisées sur les pages actuelles. Les anciens fichiers servis restent conservés pour leurs URL historiques.

`npm run assets` reconstruit les fichiers actuels depuis les sources incluses, sans API ou chemin propre à un ordinateur.

## Catalogue et continuité

Un modèle de développement en quatre finitions de simulation dans `src/lib/catalog.ts` : `DNT-AT-01` (ivoire-taupe), `DNT-AT-KH` (vegan-kaki), `DNT-AT-CF` (vegan-cafe), `DNT-AT-CL` (vegan-caramel). Chaque finition conserve son image et son SKU dans le panier et les favoris. La route canonique est `/produit/dressing-de-voyage-atelier/` ; `?couleur=` conserve une sélection de finition. `announcedPrice` fournit le prix formaté de base, `3499` centimes, utilisé pour les quatre configurations sans surcoût inventé. Les autres formats restent à l’étude.

La personnalisation associe le choix de finition et un schéma interactif des deux étagères. Les curseurs illustrent des positions relatives, pas des dimensions ou une course réelle validées. Leurs valeurs restent en mémoire de page ; elles ne sont ni commandées ni enregistrées dans le panier ou le reçu. Aucun service de gravure, marquage nominatif ou donnée personnelle n’est ajouté.

Les anciennes routes cabine et grand format restent générées avec une explication et la canonique Atelier. Les anciens SKU sont retirés du panier et des favoris à l’hydratation avec notification, sans conversion silencieuse. Les reçus de simulation déjà créés conservent leurs montants historiques. Le site reste en démonstration sans paiement ou expédition.

## Contrôle documentaire — 14 décembre 2026

Le guide pédagogique « Guide atelier PPE finance Dress n Trip - prix 34,99 € (corrigé) » comporte 19 pages. Les pages 1, 4 et 8 confirment le prix de base à 34,99 € TTC. Les pages 4 et 8 décrivent des coûts logistiques et une provision pour retours, sans définir un tarif client ni des modalités de retour. Le délai fournisseur de la page 5 est une hypothèse de paiement, pas un délai de livraison. Les modèles financiers, les volumes et les sources fournisseur génériques ne prouvent ni stock, ni partenariat, ni fabrication ou disponibilité.

Conséquences : prix TTC explicite, aucun supplément de TVA au panier de démonstration, coût interne distinct de la livraison client, frais/délais/retours commerciaux encore à définir. Les quatre finitions gardent le montant de base pour la simulation ; les prix finaux vegan ne sont pas confirmés par ce guide. `src/lib/policies.ts` centralise les mentions communes. Le PDF et ses tableaux financiers ne sont pas publiés dans le dépôt ou le site.

Le film fourni montre une photo présentée comme prototype imprimé en 3D et des animations de principe. Il est ajouté sans modifier ses scènes ; le contexte du lecteur distingue ces illustrations du modèle final à deux étagères et maintient les réserves sur les performances. Voir `ASSETS.md` pour sa provenance.

## Prompts historiques (v3 et v4) — archives

Outil intégré imagegen, aucun appel CLI. Le premier rendu ajustable a utilisé le dessin fourni et la photo réelle comme références de forme. L’étape plastique ci-dessous édite ce rendu ; la dernière étape conserve la structure et ajoute les détails demandés.

### Étape plastique (v3)

Use case: precise-object-edit. Asset type: Dress’n Trip revised industrial product concept board for a website.
EDIT THE PROVIDED BOARD: retain the exact landscape three-view layout, pale studio backdrop, the CAD-inspired narrow rectangular case with exactly TWO independently height-adjustable internal shelves (THREE compartments), two top fold-flat suspension attachments, slim opening front cover on left, and right-side technical diagram and screw-lock macro.
PRIMARY CHANGE: the user insists the object must not be heavy. Replace ALL taupe vegan leather upholstery, stitching, thick trim and bulky exposed metal rail hardware with a convincingly thin, lightweight-looking MATTE MOLDED PLASTIC design. Ivory main plastic shell, soft warm taupe outer accents, muted pastel yellow and sage shelves. Plastic can have a satin painted or integral color appearance, absolutely NO leather grain or stitching.
The two shelves remain UP/DOWN ADJUSTABLE and secured by INTERNAL SMALL HAND-TIGHTENED SCREW LOCKS. Integrate slim vertical guide grooves into plastic sidewalls. Replace heavy aluminum rails with narrow ivory plastic guide channels, compact sliding plastic shelf supports and small taupe plastic thumbscrew knobs, with only tiny essential metal threaded details visible. Render the mechanism clearly in bottom-right macro: plastic slider clamps onto integrated guide using a small thumb screw; conceptual interpretation, not a manufacturing blueprint. Upper-right transparent technical diagram has two shelves with subtle up/down arrows and alternate ghost positions. Match all three views.
Main case has thin shell walls, a restrained narrow rim, softly rounded edges, discreet internal reinforcing ribs. Shelves are thin rib-reinforced molded plastic panels, not thick solid slabs. Interior needs to feel compact and light, with unobstructed view of shelf adjustment. Small inset foam strips beside the guides and very slim silicone retainers are discreet, not hiding mechanism. Keep cover as a thin molded plastic front flap fully opened left, no large hinges/metal latch. Keep little top folding attachments minimal.
Quiet premium finish through precision and simplicity, never heavy luxury trunk/wood/metal chest. Only tiny Dress’n Trip wordmark, no other text, no weights/dimensions, no 3rd-party branding. Accurate product visualization. Do not add a third internal shelf. No clothes blocking mechanism.

### Édition précédente (v4)

Use case: precise-object-edit. Edit target: supplied Dress’n Trip lightweight matte plastic concept board. Preserve the landscape three-view layout, ivory/taupe palette, precise thin rectangular molded plastic case with EXACTLY TWO independently height-adjustable yellow and sage shelves (THREE compartments), internal plastic vertical guides and small thumbscrew shelf locks, open front cover at left, top fold-flat suspension tabs, top-right transparent adjustment diagram and bottom-right mechanism macro. No leather, no thick solid shelves or heavy metal rails.
ADD ONLY THE USER'S NEW FUNCTIONAL DESIGN DETAILS:

1. The thin front cover shuts with compact plastic SNAP CLIP LATCHES. Show two small taupe clips on the case free right rim and matching tabs visible on open cover, with a slim dark-sage/grey continuous compressible gasket around the perimeter of the cover. The cover remains fully open so shelves and mechanism are visible. This is a proposed sealing design, no waterproof labels or wet demonstration.
2. On BOTH sides (fore and aft) of EACH interior screw/guide line, inset slender cream foam bumper strips into the inner sidewalls. These parallel soft strips act as damping cushions, leaving the central guide track and thumb knobs accessible. Make fore/aft placement especially clear in the bottom-right macro, where the slider and screw sit between two recessed foam strips.
3. On the TOP CLOTHING CONTACT SURFACE of each adjustable shelf AND the bottom compartment floor add two very thin soft translucent silicone/elastomer gripping strips, lightly tacky-looking satin surface, NOT sticky glue/stringy gel. Low profile, designed to grip folded clothing while aiming not to collect lint. Show them clearly as two narrow inset slightly translucent taupe/ivory bands running left to right across each surface, front and rear. Do not cover mechanism or add clothing that obscures it.
   Apply these details consistently to the main product and macro; the upper-right adjustment diagram stays clean with small up/down arrows and alternate ghost heights. Keep exact shelf count two. Main structure lightweight-looking molded plastic with fine underside reinforcing ribs, delicate rim, tiny hardware. No heavy upholstery, no brass, no invented dimensions, performance labels, certification, water drops, texture debris, extra logos or text besides the existing tiny Dress’n Trip wordmark. Photorealistic clean industrial design concept render.
