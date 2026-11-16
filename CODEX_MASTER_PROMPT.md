# CODEX MASTER PROMPT — DRESS’N TRIP REAL E-COMMERCE STORE

You are a senior full-stack engineer, e-commerce UX lead, and design engineer. Build a COMPLETE, REAL, RUNNABLE, responsive French-language storefront called **Dress’n Trip**, based on the visual references and assets in this repository. Work directly in the current project directory. Do not stop at a mockup, static landing page, screenshots, or pseudocode. Create actual source code, working navigation, product variants, cart, and favorites.

## 0. READ THE REFERENCE ASSETS FIRST
- `references/homepage-reference.png`: PRIMARY visual target for page hierarchy, visual language and proportions.
- `references/five-color-catalog-reference.png`: PRIMARY visual target for the five-color lineup and materials sections.
- `references/original-concept-suitcase.png`, `references/original-concept-hanging.png`: original product concept. These are the sources of truth for what the organizer does.
- `assets/brand/dress-n-trip-logo.png`: approved transparent brand logo. It may contain whitespace; crop visually in CSS or generate a clean icon/wordmark SVG matching its style without changing the approved brand concept.
- `assets/catalog/*-reference-crop.png`: optional temporary color-reference images. IMPORTANT: these are crops from a concept board, NOT separate genuine product photos. Use them as placeholders when appropriate; replace with independent, consistent product images if legitimate image generation is available. Never represent simulated renders as photography of a manufactured product.
- `data/products.example.json`: provisional demo product/variant data. Prices are exploratory, not verified production pricing.
- `data/design-tokens.json`: visual tokens.

## 1. OVERALL GOAL & POSITIONING
Create the real website behind the approved visuals. This is a polished, convincing accessible mid-market e-commerce brand — not a luxury perfume website, not a cheap dropshipping template. It should be attractive to travelers and potentially suitable for mainstream practical retailers such as Action, but do NOT claim any existing Action partnership or distribution.

Core product: a foldable hanging wardrobe organizer that fits in a suitcase and can be lifted out and hung in a hotel wardrobe/closet with clothes still inside. Brand promise: "De la valise au placard, sans tout déballer." Main headline: "Voyagez léger, restez organisé." UI and product copy must be in polished, natural French (fr-FR), prices in EUR, shipping defaults to France.

## 2. TECH STACK
- Next.js App Router + TypeScript (latest stable compatible versions), React, Tailwind CSS.
- Responsive components, accessible semantic HTML, keyboard navigation, focus rings, proper alt text.
- Lucide icons. Use next/image for real image assets, with appropriate sizes and priority loading.
- Persistent client-side cart and favorites via Zustand persist/localStorage or equivalent; SSR hydration-safe.
- Structured product data centralised in TS/JSON (do NOT scatter hardcoded products across pages).
- Use minimal dependencies and clean folder structure; include a `.env.example`, README, setup commands.
- All pages must compile and be usable WITHOUT secret API keys. Provide a demo checkout mode if no payment provider is configured.
- If using Stripe, create secure server-side Checkout Sessions with secret env vars, price/stock validation on server, success/cancel pages, webhook verification, and clearly separated sandbox/live setup. Never collect card details in an insecure custom form. If no Stripe credentials exist, demo checkout must clearly say 'Mode démonstration — aucun paiement effectué' and must never imply an order was paid.

## 3. DESIGN — MATCH THE IMAGES CLOSELY
Recreate the DESIGN SYSTEM and CONTENT STRUCTURE of the two reference images, not their screenshot pixels. Build real HTML/CSS, proper scalable layout and functional components; NEVER place the entire screenshot as a full-page background or interactive overlay. The desired style: cream #F7F4EA background, dark forest green #10382F, deeper green #092A24, warm sand #E6D8C5, very subtle lime accent #E6EBA8, soft corners, elegant editorial headings (Cormorant Garamond or Georgia), highly legible Inter body. Rich lifestyle visuals, balanced whitespace, reassuring product details, sharp mobile experience. Smooth restrained hover/transitions and small accessible animations (respect prefers-reduced-motion).

Match the homepage structure:
1) Sticky clean header: logo, Accueil, Nos produits (dropdown), Notre savoir-faire, Conseils voyage; visible search, account placeholder (only if functional), heart badge, cart count. On mobile: functioning hamburger menu and cart/favorites access.
2) Large hero with emotionally compelling product visual: suitcase on bed and hanging organizer in a wardrobe; forest-green text overlay; headline 'Voyagez léger, restez organisé.'; body, 3-step microdiagram ('On range' > 'On suspend' > 'On profite') and primary CTA 'Découvrir nos produits'.
3) 'Nos coups de cœur': real responsive cards with images, names, prices, color chips, clickable favorites, add-to-cart buttons; no invented star ratings or customer counts. If reviews are not present, omit review stars rather than fake them.
4) 'Le Dressing de voyage en 5 coloris': five consistent side-by-side product variants Vert olive / Beige / Anthracite / Bleu marine / Terracotta. Click a variant to update currently selected SKU, product image, price/stock if applicable, and product detail link.
5) 'Notre savoir-faire / Matières & qualité': striking fabric/zipper close-up, copy about intended durable construction and simplicity; real specifications only if verified in project data. Avoid manufactured claims.
6) Benefit icon strip ('De la valise au placard', 'Organisation facile', 'Matière pensée pour durer', 'Léger', 'Installation rapide'). Qualify performance claims pending tests.
7) Brand/story and customer-trust section. DO NOT invent testimonials, reviews, certificates, warranty duration, testing outcomes, years of R&D, or endorsements. If needed in demo, use a section explicitly labeled 'Vos retours après le lancement' without testimonials.
8) Footer with newsletter signup (functioning locally or integrated with an API), categories, contact and policy links, legal links.

## 4. ROUTES — IMPLEMENT ALL
- `/` — complete homepage, visually close to reference.
- `/boutique` — product catalog with searchable results, categories, sorting (prix croissant/décroissant), color/format filters, responsive cards, product quick view if practical.
- `/produit/[slug]` — robust product detail with gallery, zoom/lightbox, 5 color choices, cabin/large format selector as appropriate, quantity stepper, price, add-to-cart, favorite toggle, descriptions, expected dimensions/material fields clearly 'À confirmer' until verified, FAQ accordion, related products.
- `/favoris` — persistent wishlist with remove/move to cart functionality and useful empty state.
- `/panier` — persistent cart with variants, quantity controls, remove items, live totals; shipping estimates described as demo assumptions, not false guarantees.
- `/commande` — functional demo checkout with validated contact/delivery form, order review and explicit demo success; optional secure Stripe checkout only when configured.
- `/commande/succes` and `/commande/annulee` — accurate status pages.
- `/notre-histoire` — brand mission/storytelling grounded in the concept, no fabricated founder history.
- `/notre-savoir-faire` — product design intent, materials quality framework, transparent 'en cours de validation' copy where necessary.
- `/conseils-voyage` — minimum 3 concise genuine travel tips / articles, no fake third-party sources.
- `/contact` — working validated form with demo mode/storage or email integration setup.
- `/faq`, `/livraison-retours`, `/mentions-legales`, `/confidentialite`, `/cgv` — complete navigable pages; for company identity/legal shipping details that are unknown, mark clearly TODO before commercial launch rather than fabricate addresses, SIRET, legal terms or delivery policies.
- Sitewide 404/empty/error/loading states.

## 5. PRODUCT MODEL & CATALOG
Use `data/products.example.json` as inspiration, but normalize product data, and make all catalog links work. Core product available in two proposed sizes: cabine (24,90 € demo/test price) and grand format (34,90 € demo/test price), with 5 colors: vert olive, beige, anthracite, bleu marine, terracotta. These are DRAFT PRICES subject to validation. Each format x color needs a stable SKU, image, alt, stock status, size label, quantity, and clear selection state. Additional complementary products (compression packing cubes and garment cover) may appear as clearly provisional demo categories; don't pretend they are already manufactured. Ensure product photos visually depict the SAME hanging organizer consistently (hooks/straps, shelf count, color, silhouette), not unrelated generic closets. If assets are insufficient, use supplied concept images and tasteful placeholders, not random unrelated product photos. Keep hero and catalogue screenshots out of interactive product card imagery wherever possible.

## 6. SHOPPING & FAVORITES — FULL BEHAVIOR
- Add-to-cart from product cards and PDP, with selected SKU and quantity.
- Cart sidebar/drawer accessible from header, responsive, close/open buttons, update quantities, subtotal, checkout link.
- Persistent cart, robust to refresh and route navigation; distinct color/size variants as separate lines; no duplicate state errors.
- Favorite hearts toggled everywhere; persist through refresh; favorites listing shows correct corresponding variant/product.
- Product search must actually filter products; filters/sort work together; empty-state + reset filters.
- Cart displays transparent pricing. Avoid claiming availability, delivery time or discounts without known backing data.
- Use clear loading/interaction feedback and accessible labels; keyboard interactions tested.
- Newsletter/contact forms must validate and give truthful success feedback; if backend unconfigured, label demo mode and do not pretend email was sent or signup persisted to an external service.

## 7. COPYWRITING & TRUST
Write in French, with a warm but precise retail tone. Suggested truthful phrases:
- 'Pensé pour simplifier chaque départ.'
- 'Une idée simple : passer de la valise au placard en un geste.'
- 'Conception centrée sur la praticité, le rangement et la réutilisation.'
- 'Matières et dimensions définitives en cours de validation.'
DO NOT assert 'plusieurs années de R&D', patented technology, waterproofing, certified durability, lifetime warranty, reviews, '632 avis', '4,8 étoiles', production in France, retail distribution, or verified customer experiences unless new documentary evidence is provided. The reference screenshot includes illustrative fictional claims. These MUST NOT appear as facts on the launched site. You can create an editable R&D timeline component with clearly labeled planned milestones instead.

## 8. PRODUCT IMAGERY
Use the provided original concept and generated concept visuals as design references. Render consistent five-color images if an image generation tool is available. Otherwise use supplied assets (including temporary reference crops) visibly labeled in project docs as concept art, with a straightforward replacement mechanism and named slots. Do not scrape/copy copyrighted competitor product images or represent competitor imagery as ours. Do not rely on unstable external image URLs. Make image placeholders graceful, responsive, accessible.

## 9. SEO, QUALITY, DEPLOYMENT
- Generate per-page metadata, OpenGraph placeholder using owned assets, robots/sitemap, clear canonical URLs when origin is configured.
- Schema.org Product/Offer JSON-LD only with true, correctly labeled available data; no fabricated aggregateRating/review data.
- Good Core Web Vitals: optimized images, lightweight JS, semantic components.
- All interactive elements must be real working controls, not dead decorative buttons.
- Explicit empty states, validation, error boundaries, payment fail states.
- Include `README.md` with setup, demo checkout, replacement product photos, Stripe setup if implemented, deployment guidance (e.g., Vercel), clear list of production blockers.
- Include basic unit/integration tests for variant selection, favorite toggling, cart calculations/persistence, and filtering; if browser testing is available, test mobile + desktop flows.
- Run install, lint, typecheck, tests, and build. Fix all errors before final delivery.

## 10. DEFINITION OF DONE / ACCEPTANCE CHECKLIST
1. `npm install` and `npm run dev` start a working shop locally.
2. UI closely resembles `references/homepage-reference.png` across desktop and phone, without using the reference image as a background.
3. All pages/routes load, navigation works and are responsive.
4. Five colors and two formats are selectable with correct SKU and price.
5. Add to cart, cart quantity/edit/removal and persistence work.
6. Favorites add/remove and persistence work from cards and PDP.
7. Catalogue search, sorting, filters and reset work.
8. Checkout demo validates forms and never takes real payment without secure provider setup.
9. No invented testimonials, R&D history, endorsements, ratings, legal company details or performance certifications.
10. Source is organized, documented, accessible, and build passes.

## 11. HOW TO EXECUTE
First inspect every file in the supplied bundle and existing repository. Give a concise implementation plan, then IMPLEMENT it end to end. Do not ask me repetitive questions: make sensible design decisions using the reference files, and clearly mark unknown production facts as TODO or demo. If working in an existing repository, preserve unrelated work. At the end, give the file tree, steps to run it locally, implemented features, tests/build status and any remaining launch blockers. Keep building until you have functional real pages, not a static example.
