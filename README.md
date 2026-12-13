# Dress’n Trip

Une boutique française fonctionnelle en **Next.js App Router, TypeScript, React et Tailwind CSS**. La version actuelle présente **Le Dressing Atelier**, un seul modèle en développement, au prix annoncé de **34,99 €** (`3499` centimes, SKU `DNT-AT-01`). L’identité Dress’n Trip associe crème, vert forêt, titres Cormorant Garamond et une nouvelle direction Atelier chocolat, cognac et détails teinte laiton.

**Cette version est une démonstration complète, pas un service de vente actif.** Elle ne prend aucun paiement et ne transmet aucune commande. Le prix est celui annoncé pour le projet ; les caractéristiques finales, la fiscalité et les conditions commerciales restent à valider avant la vente. Les photos du prototype actuel et les rendus de la version Atelier projetée sont identifiés séparément.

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

- Accueil responsive : présentation Atelier, module à trois compartiments, détails du design projeté, photos du prototype physique et histoire de marque.
- Catalogue d’un seul modèle : recherche insensible aux accents, filtres de catégorie/modèle/finition projetée, tri, résultat vide et réinitialisation. Les formats et coloris supplémentaires sont à l’étude.
- Fiche actuelle `/produit/dressing-de-voyage-atelier/` : prix annoncé, quantité, galerie ouverte/fermée/détail, photos du prototype, agrandissement et accordéons. Les anciennes URL cabine et grand format restent utilisables comme alias et indiquent la nouvelle URL canonique.
- Panier persistant avec fusion du même SKU, quantité de 1 à 20, retrait, sous-total et total en centimes entiers. Tiroir accessible depuis l’en-tête et panier complet.
- Favoris persistants pour le SKU actuel, avec retrait et ajout au panier. Les anciennes sélections des modèles remplacés sont retirées à l’hydratation, avec une notification invitant à revoir le nouveau produit. Pas de compte factice.
- Commande de démonstration : formulaire français validé, récapitulatif, consentement explicite, annulation et succès exacts. Aucune saisie de carte.
- Contact et newsletter : validation locale, retours d’état honnêtes, aucun envoi ou abonnement externe simulé.
- Histoire, savoir-faire, trois articles de conseils originaux, FAQ, livraison/retours et pages légales provisoires.
- Métadonnées par page, canoniques, Open Graph, sitemap, robots, JSON-LD Product en développement **sans offre commerciale, stock, note ou avis inventé**.
- Navigation clavier, fenêtres natives `dialog` avec Échap et gestion du focus, liens d’évitement, libellés accessibles, contraste vérifié et animations respectant `prefers-reduced-motion`.
- Polices locales, images WebP locales, pages pré-rendues et aucun appel externe de police ou d’analytics.

## Routes

`/`, `/boutique`, `/produit/dressing-de-voyage-atelier`, `/favoris`, `/panier`, `/commande`, `/commande/succes`, `/commande/annulee`, `/notre-histoire`, `/notre-savoir-faire`, `/conseils-voyage`, `/contact`, `/faq`, `/livraison-retours`, `/mentions-legales`, `/confidentialite`, `/cgv` ; page 404 et états de chargement/erreur inclus.

Les anciennes routes `/produit/dressing-de-voyage-cabine` et `/produit/dressing-de-voyage-grand-format` sont toujours générées. Elles affichent le modèle Atelier et une balise canonique vers `/produit/dressing-de-voyage-atelier/`, sans réintroduire les anciens produits ou prix.

## Structure et responsabilités

```text
src/
  app/                  Routes, métadonnées, styles et états Next.js
    [slug]/             Pages éditoriales et informations statiquement générées
    produit/[slug]/     Fiches statiquement générées, interactions côté client
    commande/           Démonstration, succès et annulation
  components/           Navigation, cartes, catalogue, galerie, panier et formulaires
  lib/
    catalog.ts          Source de vérité : modèle Atelier, prix, SKU, alias et filtres
    commerce.ts         Calculs et validation des données persistées
    store.ts            Zustand, hydratation et stockage local tolérant aux erreurs
    forms.ts            Validation du formulaire de livraison
    content.ts          Contenus éditoriaux et textes provisoires
    product-faq.ts      FAQ commune au serveur et au client
    seo.ts              Origine et métadonnées
public/images/atelier/  Rendu Atelier optimisé et vues ouverte/fermée/détail
public/images/prototype/ Photos du prototype physique actuel
assets/generated/       Source du rendu Atelier ; anciens concepts archivés
assets/prototype/       Photos extraites de la présentation fournie
assets/brand/           Logo de marque approuvé
references/             Références historiques du projet
data/                   Données d’exemple et tokens originaux, conservés pour contexte
scripts/prepare-current-assets.mjs
tests/                  Tests métier, persistance et tests navigateur
docs/                   Checklist, guide des visuels, vérification et passation
.github/workflows/ci.yml
.openai/hosting.json     Identité et configuration Sites (publication privée)
vercel.json             Déploiement statique alternatif et en-têtes de sécurité
```

Les fichiers `data/*.json` et les anciens concepts décrivent une étape antérieure du projet. La boutique lit exclusivement `src/lib/catalog.ts`, qui contient le modèle Atelier actuel, pour éviter deux sources de vérité contradictoires.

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

La suite actuelle comprend 17 tests métier/persistance et 22 cas navigateur sur les deux tailles d’écran. Elle couvre notamment le prix annoncé, les alias des anciennes fiches, la suppression des SKU remplacés lors de l’hydratation et les parcours de démonstration. Voir `docs/VERIFICATION.md` pour le dernier résultat de validation.

## Stockage et confidentialité de la démonstration

`dress-n-trip-shop-v1` dans `localStorage` contient seulement les SKU, quantités et favoris. Les données sont normalisées à la lecture ; un prix altéré dans le navigateur ne remplace pas le catalogue. Le stockage désactivé n’empêche pas la navigation, mais la persistance n’est alors pas garantie.

La clé reste identique pour reconnaître les anciennes sélections. Seul `DNT-AT-01` est un SKU actif : les anciens SKU sont supprimés du panier et des favoris à l’hydratation, puis une notification invite à consulter le modèle et son nouveau prix. Une ancienne sélection n’est jamais convertie silencieusement en achat du nouveau modèle.

La commande conserve dans `sessionStorage` un récapitulatif non personnel : référence `DEMO-…`, date, SKU, quantités et total. **Nom, adresse et e-mail n’y figurent pas** et ne sont jamais envoyés. Les récapitulatifs déjà créés conservent leurs valeurs d’origine ; ils ne sont pas recalculés au nouveau tarif. Les formulaires contact/newsletter n’enregistrent aucune donnée. Aucun service de paiement, de messagerie, d’analytics ou de gestion de stock n’est connecté.

## Visuels et remplacement

Les photographies de `assets/prototype/` montrent le prototype physique fourni : un cadre rigide clair à trois compartiments, chargé hors de la valise puis installé dans une valise cabine. Elles ne montrent pas les ajouts premium.

Le visuel `assets/generated/atelier-premium.png` est une planche de projection créée avec l’outil intégré imagegen. Elle propose un habillage extérieur en cuir vegan chocolat/cognac, des détails teinte laiton, une façade ouvrante, une suspension, des retenues en silicone et des coussinets en mousse encastrés. Ces choix sont explicitement présentés comme **prévus et à valider**, sans les attribuer au prototype actuel. Les vues ouverte, fermée et de détail sont des cadrages optimisés de cette même planche.

Les anciens rendus et leurs fichiers servis sont conservés comme archives et pour la compatibilité des anciennes URL d’image. Les pages client actuelles ne les utilisent plus pour présenter le produit.

Voir [docs/ASSETS.md](docs/ASSETS.md) pour les emplacements et [docs/ATELIER_DESIGN.md](docs/ATELIER_DESIGN.md) pour le prompt et la provenance du nouveau rendu. Les anciens prompts restent archivés dans `docs/IMAGE_PROMPTS.md`. `npm run assets` exécute `scripts/prepare-current-assets.mjs` et reconstruit les WebP actuels à partir des sources incluses, sans appel API ni chemin propre à un ordinateur. Les photos de la version Atelier finalisée devront remplacer les projections avant la vente, avec une mise à jour des libellés et des spécifications vérifiées.

## Déploiement

**Sites :** `.openai/hosting.json` référence le projet de démonstration privé et le dossier `out`. Le code source exact doit être poussé vers le dépôt source du projet, puis l’archive du build est enregistrée et publiée avec les outils Sites. Conserver son `project_id` lors des mises à jour.

**Vercel :** importer le dépôt GitHub, choisir Node 22/24, commande `npm run build`, sortie `out`, et définir `NEXT_PUBLIC_SITE_URL` sur le domaine retenu. `vercel.json` utilise `framework: null` (preset « Other ») pour servir l’export statique sans rechercher un manifeste serveur Next.js ; conserver ce réglage et les en-têtes de sécurité existants. Le déploiement reste entièrement statique et ne requiert aucun secret.

**Autre hébergement statique :** publier le contenu de `out/`. Servir les répertoires avec `index.html`, `404.html` pour les chemins inconnus et ne pas réécrire toutes les URL vers l’accueil. Les routes utilisent une barre finale. Le fichier `_headers` propose les en-têtes pour les hébergeurs compatibles ; vérifier leur application sur l’infrastructure retenue.

## Avant une vraie vente

Cette version ne comporte volontairement aucune intégration Stripe incomplète ou activable par un simple bouton. Pour un paiement réel, passer à un hébergement serveur et créer les sessions de paiement côté serveur avec prix/stock validés, secrets privés, webhooks signés et traitement idempotent des commandes. Aucun secret ne doit être exposé par `NEXT_PUBLIC_*`.

Les autres prérequis : identité commerciale et documents légaux validés, droits de marque, caractéristiques et essais du produit, photos finales, prix/TVA, stock, transport, retours, service client et prestataires de formulaires. La [checklist de lancement](docs/LAUNCH_CHECKLIST.md) conserve tous ces points ouverts. La démonstration ne revendique aucune certification, ancienneté de R&D, avis client ou partenariat commercial.

Consulter [docs/HANDOFF.md](docs/HANDOFF.md) et [docs/VERIFICATION.md](docs/VERIFICATION.md) avant de reprendre le développement.
