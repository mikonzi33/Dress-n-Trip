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
