# Dress’n Trip

Une boutique française fonctionnelle en **Next.js App Router, TypeScript, React et Tailwind CSS**. La version actuelle présente **Le Dressing Atelier**, un module en développement décliné en **quatre finitions de démonstration** : plastique Ivoire & taupe, vegan Kaki, vegan Café foncé et vegan Café clair. Le prix de base annoncé est **34,99 €** (`3499` centimes), utilisé pour les quatre finitions dans la simulation ; les tarifs finaux des habillages vegan restent à valider. L’identité Dress’n Trip associe crème, vert forêt et titres Cormorant Garamond à un produit fin, avec la légèreté comme objectif de conception et aucun poids mesuré annoncé.

**Cette version est une démonstration complète, pas un service de vente actif.** Elle ne prend aucun paiement et ne transmet aucune commande. Le prix est celui annoncé pour le projet ; les caractéristiques finales, la fiscalité et les conditions commerciales restent à valider avant la vente. Les photos du prototype actuel et les rendus de la version Atelier projetée sont identifiés séparément.

## Démarrer

La publication principale est [dress-n-trip.vercel.app](https://dress-n-trip.vercel.app/). Le prix de base du projet est exprimé **TTC** ; la livraison à 0 € est exclusivement une hypothèse de simulation, sans tarif ou délai client confirmé. Les textes partagés se trouvent dans `src/lib/policies.ts`.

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

- Accueil responsive : présentation Atelier, deux étagères réglables formant trois compartiments, explication du blocage à vis intérieur, distinction entre prototype, référence technique et design projeté, puis histoire de marque.
- Catalogue du même modèle en quatre finitions projetées : recherche insensible aux accents, filtres de catégorie/modèle/finition, tri, résultat vide et réinitialisation. D’autres formats restent à l’étude.
- Fiche actuelle `/produit/dressing-de-voyage-atelier/` : choix fonctionnel de finition, prix de simulation, quantité, galerie adaptée, schéma de réglage, détail du mécanisme, référence technique et photos du prototype, agrandissement et accordéons. Deux curseurs illustrent le réglage indépendant des étagères. Les anciennes URL cabine et grand format restent utilisables comme alias et indiquent la nouvelle URL canonique.
- Panier persistant avec fusion du même SKU, quantité de 1 à 20, retrait, sous-total et total en centimes entiers. Tiroir accessible depuis l’en-tête et panier complet.
- Favoris persistants par SKU de finition, avec retrait et ajout de la configuration choisie au panier. Les anciennes sélections des modèles remplacés sont retirées à l’hydratation, avec une notification invitant à revoir le produit actuel. Pas de compte factice.
- Commande de démonstration : formulaire français validé, récapitulatif, consentement explicite, annulation et succès exacts. Aucune saisie de carte.
- Contact et newsletter : validation locale, retours d’état honnêtes, aucun envoi ou abonnement externe simulé.
- Film de présentation fourni, intégré sous le prototype sur l’accueil : lecteur vertical natif, lancement volontaire, affiche locale et description textuelle accessible. Aucun téléchargement du MP4 avant lecture (`preload="none"`).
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
    catalog.ts          Source de vérité : modèle Atelier, 4 finitions/SKU, prix, alias et filtres
    commerce.ts         Calculs et validation des données persistées
    store.ts            Zustand, hydratation et stockage local tolérant aux erreurs
    forms.ts            Validation du formulaire de livraison
    content.ts          Contenus éditoriaux et textes provisoires
    product-faq.ts      FAQ commune au serveur et au client
    seo.ts              Origine et métadonnées
public/images/atelier/  Projections des 4 finitions, vues ouvertes, réglage et mécanisme
public/images/prototype/ Photos du prototype et référence technique distincte
assets/generated/       Sources des 4 planches actuelles ; anciens concepts archivés
assets/prototype/       Photos extraites de la présentation et référence de réglage fournie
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

La suite couvre les données du catalogue, les prix et calculs, les finitions, le stockage, les alias des anciennes fiches et les parcours de démonstration sur les deux tailles d’écran. Consulter `docs/VERIFICATION.md` pour les effectifs et le dernier résultat de validation.

## Stockage et confidentialité de la démonstration

`dress-n-trip-shop-v1` dans `localStorage` contient seulement les SKU, quantités et favoris. Les données sont normalisées à la lecture ; un prix altéré dans le navigateur ne remplace pas le catalogue. Le stockage désactivé n’empêche pas la navigation, mais la persistance n’est alors pas garantie.

La clé reste identique pour reconnaître les anciennes sélections. Les quatre SKU actifs sont `DNT-AT-01` (plastique), `DNT-AT-KH` (vegan Kaki), `DNT-AT-CF` (vegan Café foncé) et `DNT-AT-CL` (vegan Café clair). Les SKU des modèles remplacés sont supprimés du panier et des favoris à l’hydratation, puis une notification invite à consulter le catalogue actuel. Une ancienne sélection n’est jamais convertie silencieusement en achat d’un autre modèle.

La personnalisation conserve la finition choisie au moyen de son SKU. Les deux curseurs d’étagère sont une prévisualisation CSS du réglage physique ; leurs hauteurs ne sont enregistrées ni dans le panier ni dans les récapitulatifs et ne constituent pas une commande de fabrication sur mesure. Aucun nom, monogramme ou autre donnée personnelle n’est recueilli par cette prévisualisation.

La commande conserve dans `sessionStorage` un récapitulatif non personnel : référence `DEMO-…`, date, SKU, quantités et total. **Nom, adresse et e-mail n’y figurent pas** et ne sont jamais envoyés. Les récapitulatifs déjà créés conservent leurs valeurs d’origine ; ils ne sont pas recalculés au nouveau tarif. Les formulaires contact/newsletter n’enregistrent aucune donnée. Aucun service de paiement, de messagerie, d’analytics ou de gestion de stock n’est connecté.

## Produit, sources et visuels

Le prototype repose sur un **cadre rigide et deux étagères réglables indépendamment en hauteur**. Les deux étagères créent trois compartiments ; leur position se bloque au moyen de vis accessibles à l’intérieur. Le porteur de projet a confirmé ce fonctionnement pour le prototype existant. Le corps et les étagères en plastique sont une piste pour la prochaine version, pas une composition confirmée du prototype photographié. Les photographies fournies montrent le module chargé hors de la valise, puis inséré dans une valise cabine ; elles ne documentent pas à elles seules tout le mécanisme.

La référence `assets/prototype/adjustable-reference.png` complète cette explication. Elle est présentée comme une **référence technique**, séparément des photographies du prototype physique. Les précisions actuelles sur les deux étagères mobiles et la demande de plastique pour la prochaine version priment sur les descriptions plus anciennes du dossier.

Les quatre sources actuelles sont les planches `assets/generated/atelier-plastic-silver-v5.png`, `atelier-vegan-kaki-v5.png`, `atelier-vegan-cafe-v5.png` et `atelier-vegan-caramel-v5.png`. Elles montrent la même base plastique fine et ses deux étagères réglables, avec quatre finitions de projection. Les trois versions vegan ajoutent un habillage extérieur fin ; elles conservent le gabarit du module, sans le transformer en malle volumineuse.

Les fichiers `overview.webp`, `open.webp`, `adjustment.webp` et `mechanism.webp` sous `public/images/atelier/` proviennent de la planche plastique : vue d’ensemble, module ouvert, schéma technique et détail intérieur. Les trois paires `vegan-kaki.webp` / `vegan-kaki-overview.webp`, `vegan-cafe.webp` / `vegan-cafe-overview.webp` et `vegan-caramel.webp` / `vegan-caramel-overview.webp` montrent respectivement les finitions Kaki, Café foncé et Café clair. Tous sont des rendus de conception, pas des photographies du prototype fabriqué. Les planches précédentes restent archivées.

Les pièces d’aspect métallisé sont prévues en **plastique peint argenté**, notamment les crochets, clips, boutons et languettes. Cet aspect visuel ne confirme pas la matière du filetage intérieur ou de tous les éléments porteurs. Le polymère de la coque et des étagères, les habillages vegan, leurs épaisseurs, la peinture, la masse finale, la résistance et la compatibilité avec les bagages restent à valider. La finesse de la coque et l’objectif de légèreté ne constituent pas une mesure de poids ni une preuve de performance.

La prochaine version prévoit une façade fine en plastique fermée par clips et un joint périphérique, des bandes de mousse à l’avant et à l’arrière de la ligne des vis et des guides, ainsi que de fines bandes de silicone ou d’élastomère légèrement agrippantes à l’avant et à l’arrière de chaque étagère et du fond. Ces aménagements, comme la suspension, sont des **évolutions proposées et non validées, absentes du prototype photographié**.

L’objectif est de limiter les petits déplacements des vêtements sans retenir les peluches ni marquer les tissus. L’adhérence, le contact textile, les mousses, les clips et le joint devront être essayés. Aucune immobilité totale, étanchéité ou propriété « sans peluches » n’est garantie. Les anciennes projections volumineuses chocolat/cognac à détails teinte laiton, ainsi que les concepts textiles suspendus, restent des archives. La direction actuelle est celle des quatre modules fins à éléments en plastique peint argenté, avec un prix de base annoncé de 34,99 € pour la simulation.

Voir [docs/ASSETS.md](docs/ASSETS.md) pour les emplacements et [docs/ATELIER_DESIGN.md](docs/ATELIER_DESIGN.md) pour la provenance de la projection actuelle. Les anciens prompts restent archivés dans `docs/IMAGE_PROMPTS.md`. `npm run assets` exécute `scripts/prepare-current-assets.mjs` et reconstruit les WebP actuels à partir des sources incluses, sans appel API ni chemin propre à un ordinateur. Les photos du produit final devront remplacer les projections avant la vente, avec une mise à jour des libellés et des spécifications vérifiées.

## Déploiement

**Publication principale actuelle : Vercel**, à l’adresse https://dress-n-trip.vercel.app/, automatiquement depuis `main`. Les autres configurations conservées dans le dépôt ne changent pas ce choix. Le domaine Vercel est l’origine canonique par défaut ; `NEXT_PUBLIC_SITE_URL` peut le remplacer pour un futur domaine.

**Sites :** `.openai/hosting.json` référence le projet de démonstration privé et le dossier `out`. Le code source exact doit être poussé vers le dépôt source du projet, puis l’archive du build est enregistrée et publiée avec les outils Sites. Conserver son `project_id` lors des mises à jour.

**Vercel :** importer le dépôt GitHub, choisir Node 22/24, commande `npm run build`, sortie `out`, et définir `NEXT_PUBLIC_SITE_URL` sur le domaine retenu. `vercel.json` utilise `framework: null` (preset « Other ») pour servir l’export statique sans rechercher un manifeste serveur Next.js ; conserver ce réglage et les en-têtes de sécurité existants. Le déploiement reste entièrement statique et ne requiert aucun secret.

**Autre hébergement statique :** publier le contenu de `out/`. Servir les répertoires avec `index.html`, `404.html` pour les chemins inconnus et ne pas réécrire toutes les URL vers l’accueil. Les routes utilisent une barre finale. Le fichier `_headers` propose les en-têtes pour les hébergeurs compatibles ; vérifier leur application sur l’infrastructure retenue.

## Avant une vraie vente

Cette version ne comporte volontairement aucune intégration Stripe incomplète ou activable par un simple bouton. Pour un paiement réel, passer à un hébergement serveur et créer les sessions de paiement côté serveur avec prix/stock validés, secrets privés, webhooks signés et traitement idempotent des commandes. Aucun secret ne doit être exposé par `NEXT_PUBLIC_*`.

Les autres prérequis : identité commerciale et documents légaux validés, droits de marque, caractéristiques et essais du produit, photos finales, prix/TVA, stock, transport, retours, service client et prestataires de formulaires. La [checklist de lancement](docs/LAUNCH_CHECKLIST.md) conserve tous ces points ouverts. La démonstration ne revendique aucune certification, ancienneté de R&D, avis client ou partenariat commercial.

Consulter [docs/HANDOFF.md](docs/HANDOFF.md) et [docs/VERIFICATION.md](docs/VERIFICATION.md) avant de reprendre le développement.

## Vérification du guide financier et vidéo — 14 décembre 2026

Le guide PPE corrigé confirme le prix public de base à 34,99 € TTC. Ses coûts de transport et provisions pour retours sont des hypothèses internes ; ils ne fixent pas les frais client, les délais ou les conditions de retour. La boutique garde ces éléments à confirmer, sans transformer le budget en politique commerciale. Les stocks prévisionnels, financements, sources fournisseur génériques et objectifs de ventes ne sont pas publiés comme des faits commerciaux. Le PDF n’est pas inclus dans les fichiers publics ou le dépôt.

Le film fourni (`public/videos/dress-n-trip-presentation.mp4`, H.264, 70 secondes, sans audio) mêle photo du prototype et schémas de principe. Ses affirmations de protection contre l’eau et le froissement restent qualifiées comme des objectifs à tester dans le texte adjacent. Le fichier est remuxé sans réencodage pour placer l’index MP4 en tête ; son contenu visuel est préservé. L’affiche est une image extraite du film.
