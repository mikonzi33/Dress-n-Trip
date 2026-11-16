# Jeu de prompts final

Mode : **outil intégré imagegen**, sans CLI ni clé API. Sorties conservées dans `assets/generated/`, formats de diffusion sous `public/images/`. Les références servent à préserver le produit et la direction artistique ; aucune image de concurrent n’est utilisée.

## Héros — `assets/generated/hero.png`

Références : `homepage-reference.png` pour la direction et `original-concept-hanging.png` pour la construction.

> Use case: product-mockup. Asset type: wide 16:9 website hero image, NO TEXT or logos or UI. Use reference 1 only for the warm French travel brand art direction and scene: beautifully lit calm hotel room, olive green foldable three-compartment wardrobe organizer shown packed with folded white shirt and cream straps in an open graphite suitcase on an ivory quilted bed; to the right the SAME three-compartment organizer hangs by TWO silver hooks on beige webbing straps from a wooden closet rail. Reference 2 is the exact source of truth for the organizer construction, three open shelf compartments, cream hook straps, olive woven fabric, white zippered packing pouch on top shelf and stacked folded neutral clothing in middle and lower shelves. Wide scene, suitcase center and hanging organizer on right. Left third is soft dark forest-green shadow with low detail for HTML headline overlay. Natural warm daylight, quiet cream and oak hotel room, premium believable 3D concept render, realistic texture, olive green. No text, no watermark, no decorative graphics. This image is disclosed as concept art, not manufactured product photography.

## Catalogue — cinq fichiers `{coloris}.png`

Référence commune : `original-concept-hanging.png`. Un appel indépendant par couleur, avec le même prompt ci-dessous. Substitutions : `vert-olive` → muted olive green #74795B ; `beige` → warm beige #DDC7AC ; `anthracite` → dark charcoal #424444 ; `bleu-marine` → deep navy #263D58 ; `terracotta` → warm terracotta #A85B42.

> Use case: product-mockup. Create ONE independent square catalog product render, no text, no logos, no UI, not a board or collage. Reference image shows the exact product construction. A foldable travel wardrobe organizer with THREE open shelf compartments, TWO cream webbing straps with silver hooks, soft rectangular woven {color} fabric body, a zippered packing pouch containing white folded shirt in top compartment, cream grey navy folded sweaters in middle compartment, beige trousers and striped white tops in lower compartment. Full front-on straight product view, both hooks entirely visible, all product entirely visible with generous margin, hanging on a slim horizontal light oak rail near the top edge. Plain warm ivory studio wall background #f2eee5, soft natural light from left, very subtle shadow under product, centered identical proportions as reference, three open compartments only. Main textile body including pouch is {color}. Cream straps, silver hooks and clothes stay neutral. A consistent practical travel product concept, not luxurious packaging, no extra pockets, no suitcase or room furniture. This will be labeled concept render.

## Détail matière — `assets/generated/material.png`

Référence : le rendu `vert-olive.png` ci-dessus.

> Use case: product-mockup. Asset type: website material detail banner. Reference image is the exact olive woven travel organizer. Create a landscape extreme macro closeup of its olive fabric zippered pouch seam and two brushed brass zipper pulls. Frame diagonal zipper and densely woven olive textile filling entire image, crisp tactile fabric detail, warm soft daylight, cream highlights, natural realistic 3D product concept render. No clothing, no hands, no hooks, no logos, no text. NO WATER DROPS, no water or performance demonstrations, no certifications. Colors muted olive #74795B and warm sand. Emphasize weave and zipper as an illustrative concept material detail.
