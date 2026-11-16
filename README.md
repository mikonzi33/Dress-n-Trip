# Dress’n Trip

Une boutique française fonctionnelle en **Next.js App Router, TypeScript, React et Tailwind CSS**, fidèle aux références fournies : crème, vert forêt, titres Cormorant Garamond, rendus de concept et cinq nuances du même organisateur.

**Cette version est une démonstration complète, pas un service de vente actif.** Elle ne prend aucun paiement et ne transmet aucune commande. Les prix et caractéristiques ne sont pas validés pour une commercialisation.

## Démarrer

Node.js 22 ou 24 et npm sont recommandés. Aucun compte de service ni secret n’est requis.

```sh
npm ci
cp .env.example .env.local
npm run dev
```

Ouvrir http://localhost:3000. La variable `NEXT_PUBLIC_SITE_URL` est facultative et définit les URL canoniques, le sitemap et les liens structurés au moment de la compilation. Le fichier `.env.example` contient l’origine de la publication de démonstration.

```sh
npm run lint
npm run typecheck
npm test
npm run build
npm run preview
```

Le build produit **`out/`**, un site statique avec du JavaScript React réellement interactif. `next start` n’est pas adapté à ce mode ; utilisez `npm run preview` pour vérifier la production.

## Ce qui fonctionne

- Accueil responsive : héros, trois sélections, cinq coloris interactifs, détail matière, bénéfices et histoire de marque.
- Catalogue de dix déclinaisons : recherche insensible aux accents, catégorie, format, couleur, tri par prix, filtres combinés, résultat vide et réinitialisation.
- Deux fiches produit : cinq couleurs, deux formats, références SKU stables, quantité, galerie, agrandissement, accordéons et produits liés. Le choix est reflété dans l’URL.
- Panier avec variantes séparées, fusion du même SKU, quantité de 1 à 20 par ligne, retrait, sous-total et total en centimes entiers. Tiroir accessible depuis l’en-tête et panier complet.
- Favoris par SKU exact, persistants, avec retrait et ajout au panier. Pas de compte factice.
- Commande de démonstration : formulaire français validé, récapitulatif, consentement explicite, annulation et succès exacts. Aucune saisie de carte.
- Contact et newsletter : validation locale, retours d’état honnêtes, aucun envoi ou abonnement externe simulé.
- Histoire, savoir-faire, trois articles de conseils originaux, FAQ, livraison/retours et pages légales provisoires.
- Métadonnées par page, canoniques, Open Graph, sitemap, robots, JSON-LD Product de concept **sans offre commerciale, stock, note ou avis inventé**.
- Navigation clavier, fenêtres natives `dialog` avec Échap et gestion du focus, liens d’évitement, libellés accessibles, contraste vérifié et animations respectant `prefers-reduced-motion`.
- Polices locales, images WebP locales, pages pré-rendues et aucun appel externe de police ou d’analytics.

## Routes

`/`, `/boutique`, `/produit/dressing-de-voyage-cabine`, `/produit/dressing-de-voyage-grand-format`, `/favoris`, `/panier`, `/commande`, `/commande/succes`, `/commande/annulee`, `/notre-histoire`, `/notre-savoir-faire`, `/conseils-voyage`, `/contact`, `/faq`, `/livraison-retours`, `/mentions-legales`, `/confidentialite`, `/cgv` ; page 404 et états de chargement/erreur inclus.

## Structure et responsabilités

```text
src/
  app/                  Routes, métadonnées, styles et états Next.js
    [slug]/             Pages éditoriales et informations statiquement générées
    produit/[slug]/     Fiches statiquement générées, interactions côté client
    commande/           Démonstration, succès et annulation
  components/           Navigation, cartes, catalogue, galerie, panier et formulaires
  lib/
    catalog.ts          Source de vérité : formats, prix, couleurs, 10 SKU et filtres
    commerce.ts         Calculs et validation des données persistées
    store.ts            Zustand, hydratation et stockage local tolérant aux erreurs
    forms.ts            Validation du formulaire de livraison
    content.ts          Contenus éditoriaux et textes provisoires
    product-faq.ts      FAQ commune au serveur et au client
    seo.ts              Origine et métadonnées
public/images/          Visuels WebP réellement utilisés par la boutique
assets/                 Logo, références d’origine et sources des rendus générés
references/             Deux designs approuvés et deux concepts d’origine
data/                   Données d’exemple et tokens originaux, conservés pour contexte
scripts/prepare-assets.mjs
tests/                  Tests métier, persistance et tests navigateur
docs/                   Checklist, guide des visuels, vérification et passation
.github/workflows/ci.yml
.openai/hosting.json     Identité et configuration Sites (publication privée)
vercel.json             Déploiement statique alternatif et en-têtes de sécurité
```

Les fichiers `data/*.json` sont les références initiales. La boutique lit exclusivement `src/lib/catalog.ts`, pour éviter deux sources de vérité contradictoires.

## Tests navigateur

Après `npm run build` :

```sh
npx playwright install chromium
npm run test:browser
```

Playwright démarre automatiquement l’aperçu statique sur le port 3000, ou réutilise un serveur local existant hors CI. Les deux projets couvrent le bureau 1440 px et un écran mobile de 390 px. Le mobile utilise Chromium avec les paramètres de viewport/tactile d’un iPhone ; il ne remplace pas un test Safari sur appareil réel.

Pour utiliser Chrome déjà installé :

```sh
PLAYWRIGHT_CHANNEL=chrome npm run test:browser
```

Pour une autre instance déjà en fonctionnement, définir `PLAYWRIGHT_BASE_URL`. Les captures de l’accueil se trouvent dans `docs/qa/`. Le rapport HTML détaillé est généré dans `playwright-report/` (ignoré par Git). La CI installe Chromium et exécute ces tests sur le build statique.

## Stockage et confidentialité de la démonstration

`dress-n-trip-shop-v1` dans `localStorage` contient seulement les SKU, quantités et favoris. Les données sont normalisées à la lecture ; un prix altéré dans le navigateur ne remplace pas le catalogue. Le stockage désactivé n’empêche pas la navigation, mais la persistance n’est alors pas garantie.

La commande conserve dans `sessionStorage` un récapitulatif non personnel : référence `DEMO-…`, date, SKU, quantités et total. **Nom, adresse et e-mail n’y figurent pas** et ne sont jamais envoyés. Les formulaires contact/newsletter n’enregistrent aucune donnée. Aucun service de paiement, de messagerie, d’analytics ou de gestion de stock n’est connecté.

## Visuels et remplacement

Les screenshots approuvés définissent le design ; ils ne sont jamais utilisés comme fond de page ou comme interface. Les cartes utilisent cinq rendus indépendants cohérents, clairement présentés comme des concepts. Les vues valise/suspension proviennent des concepts fournis. Les deux formats partagent les mêmes illustrations sans prétendre montrer des dimensions différentes.

Voir [docs/ASSETS.md](docs/ASSETS.md) pour les emplacements et [docs/IMAGE_PROMPTS.md](docs/IMAGE_PROMPTS.md) pour la provenance et le jeu de prompts. Pour reconstruire les WebP à partir des sources incluses : `npm run assets`. Remplacer les fichiers dans les mêmes emplacements par des photos possédées et vérifiées, puis mettre à jour les libellés et spécifications avant la vente.

## Déploiement

**Sites :** `.openai/hosting.json` référence le projet de démonstration privé et le dossier `out`. Le code source exact doit être poussé vers le dépôt source du projet, puis l’archive du build est enregistrée et publiée avec les outils Sites. Conserver son `project_id` lors des mises à jour.

**Vercel :** importer le dépôt GitHub, choisir Node 22/24, commande `npm run build`, sortie `out`, et définir `NEXT_PUBLIC_SITE_URL` sur le domaine retenu. `vercel.json` est inclus. Le déploiement reste entièrement statique et ne requiert aucun secret.

**Autre hébergement statique :** publier le contenu de `out/`. Servir les répertoires avec `index.html`, `404.html` pour les chemins inconnus et ne pas réécrire toutes les URL vers l’accueil. Les routes utilisent une barre finale. Le fichier `_headers` propose les en-têtes pour les hébergeurs compatibles ; vérifier leur application sur l’infrastructure retenue.

## Avant une vraie vente

Cette version ne comporte volontairement aucune intégration Stripe incomplète ou activable par un simple bouton. Pour un paiement réel, passer à un hébergement serveur et créer les sessions de paiement côté serveur avec prix/stock validés, secrets privés, webhooks signés et traitement idempotent des commandes. Aucun secret ne doit être exposé par `NEXT_PUBLIC_*`.

Les autres prérequis : identité commerciale et documents légaux validés, droits de marque, caractéristiques et essais du produit, photos finales, prix/TVA, stock, transport, retours, service client et prestataires de formulaires. La [checklist de lancement](docs/LAUNCH_CHECKLIST.md) conserve tous ces points ouverts. La démonstration ne revendique aucune certification, ancienneté de R&D, avis client ou partenariat commercial.

Consulter [docs/HANDOFF.md](docs/HANDOFF.md) et [docs/VERIFICATION.md](docs/VERIFICATION.md) avant de reprendre le développement.
