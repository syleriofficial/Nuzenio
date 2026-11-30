# Nuzenio — हिंदी डिजिटल पत्रिका

Fresh static Astro foundation. Old news branches are intentionally untouched.

## Development
Node 22; run npm ci, npm run dev, npm run check, npm run build, npm test.
The dependency lockfile is committed; CI uses npm ci. Lighthouse runs three independent mobile homepage audits, retaining all reports. The performance gate is median >= 90; accessibility and best practices must reach 90 in every run. This reduces runner noise without reducing the threshold.

## Content
Markdown files in src/content/articles use a validated schema. Draft defaults to true; future-dated posts and drafts are excluded from all public routes and lists. Use a unique ASCII slug, real author, publication date, verified sources, and explicit editorial approval before changing draft to false. The included template is intentionally unpublished.

## Cloudflare
Use the existing Cloudflare Worker named nuzenio, connected to this repository. Production branch: main; build command: npm run build; deploy command: npx wrangler deploy; preview build command: npm run build; preview command: npx wrangler preview (Wrangler >= 4.135.0); root: /; Node 22. The wrangler.jsonc config serves dist as static assets and includes the required previews block. If a branch-specific build shows Build command: None, configure that preview branch directly (or use npm run build && npx wrangler preview as its preview command with the build command unset). Do not retry an old configuration without verifying the effective commands. Enable Preview URLs while leaving the production workers.dev URL disabled. No application secrets or database bindings are required. Verify the branch Preview before merging or attaching the production domain. PUBLIC_INDEXING_ENABLED defaults to false; set it to true only in the approved production build after content, canonical domain, privacy/editorial pages and migration have been verified. Empty categories remain noindex even then. Never enable indexing for previews. Verify legacy URLs before configuring any redirects.

## Scope
Hindi home, six category archives, article layout, local search, accessibility basics, metadata, sitemap, robots, security headers and draft editorial pages. No fake public articles, tracking, ads, account system, external search service, or deployment secrets. The privacy copy needs review against actual hosting configuration before launch.

## Release gate
CI, lockfile, dependency security audit, mobile and desktop visual QA, accessibility and performance checks, legacy URL inventory and redirect decisions, confirmed Cloudflare setup, real editorial content and launch approval. The smoke checks describe this empty foundation and should evolve when approved content is added.
