## 2026-11-16 15:10 - Codex

- Task: construire intégralement la boutique de démonstration Dress’n Trip en respectant le pack et les visuels approuvés.
- Changed: application Next.js/TypeScript/Tailwind, toutes les routes, données normalisées, cinq rendus cohérents, panier/favoris persistants, recherche/filtres, commande et formulaires de démo, SEO, configuration de publication et CI.
- Verified: lint, typecheck, 15 tests Vitest, build statique, 18 tests navigateur bureau/mobile sur la production, axe A/AA et audit npm sans vulnérabilité. Voir `VERIFICATION.md`.
- Memory: conventions durables dans ce document et le README ; aucun système de mémoire sémantique installé.
- Next: avant commerce réel, terminer `LAUNCH_CHECKLIST.md`. Ne jamais présenter les images générées comme des photos de stock, ni les prix/stock/dimensions comme vérifiés. Aucun paiement ni envoi d’e-mail n’est connecté.

Repères pour les prochains agents :

- Le catalogue actif est `src/lib/catalog.ts` ; `data/*.json` conserve uniquement le matériau initial. Dix SKU, deux formats, cinq coloris. Les totaux sont en centimes entiers.
- Garder les données communes hors des composants `use client` : une constante exportée depuis un module client ne peut pas être parcourue par le serveur. FAQ dans `src/lib/product-faq.ts`.
- Zustand utilise `skipHydration`, normalise les données persistées et hydrate depuis `ShopRuntime`. Le panier/favori est local ; le reçu de démo est limité à l’onglet et exclut les données personnelles.
- L’export Next.js est dans `out/` avec barres finales. `npm run preview` sert le build, pas `next start`. Pas de route API ou de clé Stripe dans cette version statique.
- Les sources d’images sont incluses dans `assets/generated/` et les conversions reproductibles via `npm run assets`. Le concept est à trois compartiments et deux crochets avec sangles crème. Les deux formats partagent les mêmes rendus sans échelle.
- GitHub demandé : `mikonzi33/Dress-n-Trip`. Conserver l’identité du projet dans `.openai/hosting.json` pour les mises à jour Sites ; ne pas créer un second projet.
- Tests locaux : `PLAYWRIGHT_CHANNEL=chrome npm run test:browser` pour Chrome installé, ou `npx playwright install chromium` puis `npm run test:browser`. CI utilise Chromium. Préférer le build statique pour le test de livraison.

## 2026-11-16 15:33 - Codex

- Task: corriger le déploiement Vercel `NEXT_NO_ROUTES_MANIFEST` pour l’export statique.
- Changed: `vercel.json` utilise `framework: null` ; commande `npm run build`, sortie `out` et en-têtes de sécurité conservés. Aucun changement de conception ou de comportement de la boutique.
- Verified: `npm run build` réussi ; contrôle JSON confirmant que seul `framework` change et présence des pages exportées dans `out/`.
- Memory: pour ce déploiement statique, conserver le preset Vercel « Other » (`framework: null`), afin de servir `out/` sans le traitement serveur Next.js. Documentation : https://vercel.com/docs/project-configuration/vercel-json#framework.
- Next: vérifier le statut Vercel associé au commit poussé sur `main`.

## 2026-12-13 19:19 - Codex

- Task: mettre à jour le site selon le prototype fourni et créer l’évolution premium demandée ; appliquer le prix annoncé de 34,99 €.
- Changed: catalogue Atelier unique `DNT-AT-01`, accueil/PDP et contenus, photographies réelles du prototype, projection premium avec façade/suspension/silicone/mousses/habillage vegan, SEO et compatibilité des anciennes URL.
- Verified: lint, typecheck, 17 tests métier/persistance et 22 tests navigateur bureau/mobile avec axe réussis ; build statique réussi. Prix du panier et reçu de démo à 3499 centimes vérifiés.
- Memory: `docs/ATELIER_DESIGN.md` est la référence actuelle, qui remplace la direction produit textile/cinq couleurs/deux formats des anciens documents. Les photos montrent le POC réel ; les rendus Atelier montrent des équipements projetés. Les anciens SKU sont retirés avec notification, sans conversion silencieuse. Les anciens reçus restent historiques.
- Next: confirmer matériaux, mécanismes, poids, dimensions et performances sur un prochain prototype ; conserver le paiement en démonstration. Publication liée au commit courant.

## 2026-12-13 23:40 - Codex

- Task: corriger la silhouette Atelier selon le dessin fourni et les dernières précisions du propriétaire : étagères réglables, plastique et objectif de faible poids.
- Changed: rendu v4 et cadrages, galerie avec dessin de référence identifié, accueil/catalogue/PDP/contenus/SEO, finition ivoire-taupe et documentation. Ajouts projetés : façade à clips avec joint, mousses devant/derrière les fixations, bandes souples agrippantes au contact des vêtements.
- Verified: assets reproductibles, lint, typecheck, 17 tests métier, build statique (23 pages/réponses), 22 tests navigateur bureau/mobile avec axe ; captures et aperçu intégré vérifiés.
- Memory: le propriétaire confirme deux étagères mobiles haut-bas et un blocage intérieur à vis sur le prototype. La matière plastique concerne la prochaine version ; le poids, les guidages exacts, l’étanchéité et les effets sur les textiles restent à valider. L’ancien rendu malle/cuir est remplacé. Voir ATELIER_DESIGN.md pour la provenance et les prompts.
- Next: développer et mesurer le prototype complet ; ne pas promettre zéro mouvement, absence de peluches ou imperméabilité sans essais. SKU DNT-AT-01, prix 3499 centimes, démo et compatibilité historique conservés.

## 2026-12-13 23:54 - Codex

- Task: ajouter les finitions vegan kaki/café foncé/café clair, la personnalisation et la précision « plastique peint argenté » pour les pièces d’aspect métallique.
- Changed: quatre rendus v5 et exports reproductibles, catalogue à quatre SKU, sélection de finition liée à l’URL, accueil interactif, aperçu des deux étagères au clavier, contenus/SEO/docs et tests.
- Verified: lint, typecheck, 17 tests métier/persistance, build statique (23 pages/réponses), 24 tests navigateur bureau/mobile avec axe réussis ; contrôles visuels complémentaires documentés dans VERIFICATION.md.
- Memory: même base plastique fine, trois habillages vegan projetés. DNT-AT-01 conservé ; DNT-AT-KH/CF/CL ajoutés, chaque finition a son image et un lien ?couleur=. Le prix de base 3499 sert aux quatre simulations ; prix définitifs vegan à confirmer. Les curseurs sont une prévisualisation locale, pas une personnalisation stockée/commandée. Pièces visuellement métalliques = plastique peint argenté ; filetages/éléments porteurs à valider.
- Next: valider les matières, finitions, poids, assemblages, maintien et étanchéité sur prototype ; conserver démo et réserves sur les performances. Sources/prompts v5 dans ASSETS.md et IMAGE_PROMPTS_VEGAN.md.

## 2026-12-14 12:53 - Codex

- Task: intégrer le film fourni dans la partie basse de l’accueil et contrôler les informations commerciales contre le guide PPE corrigé.
- Changed: lecteur vidéo portrait avec affiche/description accessible et chargement volontaire, mentions TTC et livraison/retours partagées dans policies.ts, FAQ/CGV/panier/commande alignés, origine canonique Vercel et documentation des sources. PDF non publié.
- Verified: vidéo 70 s H.264 sans audio inspectée, pages pertinentes du PDF rendues/contrôlées, lint/typecheck/17 tests métier/build (23 pages) réussis, 28 tests navigateur bureau/mobile avec axe réussis ; lecture réelle, absence de téléchargement avant lecture, HTTP 206 et aperçu visuel vérifiés.
- Memory: le prix public du guide est TTC. Ses coûts logistiques et provisions pour retours ne fixent pas les tarifs/délais/conditions client ; les délais fournisseur concernent le paiement. Le film illustre des objectifs non testés, sans valider étanchéité/anti-froissement. Vercel est la publication principale demandée ; ne pas synchroniser Sites sans demande.
- Next: confirmer les véritables modalités de livraison/retour, la fiscalité/facturation et les performances avant vente ; conserver le mode démo et les réserves adjacentes au film.
