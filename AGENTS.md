<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

## Dress’n Trip

- Read `README.md`, `docs/HANDOFF.md` and the original `CODEX_MASTER_PROMPT.md` before substantive changes.
- Preserve the cream/forest brand and the rigid three-compartment product direction documented in `docs/ATELIER_DESIGN.md`. Distinguish the photographed physical prototype from the projected premium Atelier design.
- The module has exactly two independently height-adjustable internal shelves, secured by interior screw locks (owner-confirmed prototype principle). Current projected direction is thin plastic body and shelves, ivory/taupe matte or optional painted finish. Low weight is a design goal, not a measured specification; the old leather trunk rendering is superseded.
- Keep the store in explicitly labeled demo mode until real business, product, payment and fulfillment details are validated. Never fabricate reviews, certifications, partnerships, specifications or availability.
- Active product data lives in `src/lib/catalog.ts`; use integer cents and stable variant SKUs.
- The current development model is `DNT-AT-01` at 3499 cents. Additional sizes and finishes are planned, not current inventory. Keep legacy product URL aliases and the explicit retirement notice for old cart/favorite SKUs.
- Keep shared data outside client component modules. Preserve SSR-safe store hydration and the absence of personal data in demo receipts.
- Run lint, typecheck, unit tests and build for application changes; run the relevant browser tests for shopping or accessibility changes.
- Keep changes committed and pushed to the configured GitHub remote. Add concise handoff context in `docs/HANDOFF.md` after meaningful work.
