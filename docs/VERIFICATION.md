# Vérification de livraison — 16 novembre 2026

- `npm install` : dépendances installées, lockfile inclus. Node 24.15 utilisé.
- `npm run lint` : réussi, aucune erreur ni avertissement.
- `npm run typecheck` : réussi.
- `npm test` : **15 tests réussis**. Dix SKU uniques, sélection format/couleur, calculs en centimes, quantités, normalisation de données, favoris, filtres combinés, persistance Zustand réelle et validation de livraison.
- `npm run build` : réussi avec Next.js 16.4.6, React 19.3.1 et export statique de toutes les routes.
- `PLAYWRIGHT_CHANNEL=chrome npm run test:browser` : **18 tests réussis** sur le build de production, bureau 1440 × 1000 et mobile 390 × 844.
- Accessibilité axe : aucune violation détectée dans le périmètre WCAG A/AA automatisable sur accueil, catalogue, fiche produit et commande vide, sur les deux tailles d’écran. Échap, menus, dialogues et champs sont aussi exercés dans les parcours.
- `npm audit` après mise à jour de sharp et minimatch : **0 vulnérabilité signalée**, développement inclus.
- Aperçu dans le navigateur intégré : visuel de l’accueil et ajout au panier vérifiés.

Les tests navigateur couvrent choix de couleur et format, zoom et Échap, ajout/retrait du panier, quantités, totaux, rafraîchissement, favoris par variante, filtres/recherche/tri/réinitialisation, menu mobile, recherche globale, contact/newsletter, toutes les routes éditoriales et légales, métadonnées canoniques, 404, formulaire de commande et succès sans paiement. Le récapitulatif de commande est vérifié sans adresse ou e-mail.

Les captures se trouvent dans `docs/qa/`. Les images et couleurs sont comparées visuellement aux références, sans prétendre à une correspondance pixel par pixel. Les contrôles automatiques d’accessibilité ne remplacent pas un audit humain complet avec lecteur d’écran. Les performances réseau et Safari sur appareil réel ne sont pas mesurés.

La vente réelle, la livraison et l’envoi d’e-mails restent désactivés par conception. Les prérequis commerciaux sont détaillés dans `LAUNCH_CHECKLIST.md`.
