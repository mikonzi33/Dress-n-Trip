<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

## Dress’n Trip

- Read `README.md`, `docs/HANDOFF.md` and the original `CODEX_MASTER_PROMPT.md` before substantive changes.
- Preserve the cream/forest brand and the rigid three-compartment product direction documented in `docs/ATELIER_DESIGN.md`. Distinguish the photographed physical prototype from the projected premium Atelier design.
- The module has exactly two independently height-adjustable internal shelves, secured by interior screw locks (owner-confirmed prototype principle). Current projected direction is thin plastic body and shelves: ivory/taupe matte plus thin vegan wraps in khaki, dark coffee and light coffee. All metallic-looking appearance parts are silver-painted plastic. Low weight is a design goal, not a measured specification; the old bulky trunk rendering is superseded.
- Keep the store in explicitly labeled demo mode until real business, product, payment and fulfillment details are validated. Never fabricate reviews, certifications, partnerships, specifications or availability.
- Active product data lives in `src/lib/catalog.ts`; use integer cents and stable variant SKUs.
- Primary publication is https://dress-n-trip.vercel.app/ through GitHub main. Do not update the Sites mirror unless requested. Shared project price/shipping/returns copy lives in `src/lib/policies.ts`; logistics costs and return provisions in financial documents are not customer fees or approved policies.
- The Atelier demo has four projected finish SKUs: `DNT-AT-01`, `DNT-AT-KH`, `DNT-AT-CF`, `DNT-AT-CL`, all using 3499 cents for simulation; final vegan finish prices remain unconfirmed. Keep legacy product URL aliases, selected finish query links and the retirement notice for old SKUs. Shelf sliders are an illustrative preview, not saved cart configuration or validated dimensions.
- Keep shared data outside client component modules. Preserve SSR-safe store hydration and the absence of personal data in demo receipts.
- Run lint, typecheck, unit tests and build for application changes; run the relevant browser tests for shopping or accessibility changes.
- Keep changes committed and pushed to the configured GitHub remote. Add concise handoff context in `docs/HANDOFF.md` after meaningful work.
