# FABRIK

FABRIK is a visual web-development asset library prototype. Its core workflow is:

**Browse visually → Preview → Customize → Copy curated code or a curated implementation prompt.**

Implementations and prompts are predefined product content; this frontend does not generate them with AI.

## Stack

- React 19 and TypeScript (strict mode)
- TanStack Start and TanStack Router (file-based routes)
- Tailwind CSS 4 with semantic OKLCH design tokens
- Radix UI primitives and Lucide icons
- Vite/Nitro build tooling

## Local development

```sh
npm install
npm run dev
```

Verification commands:

```sh
npx tsc --noEmit
npm run lint
npm run build
```

No automated test suite is currently configured.

## Project structure

- `src/routes/` — file-based pages and route metadata
- `src/components/ui/` — reusable UI primitives
- `src/components/layout/` — application shell, header, and footer
- `src/components/library/` — asset browsing, preview, customization, code, search, and save UI
- `src/data/` — typed domain contracts and structured mock catalog data
- `src/lib/` — providers and shared utilities
- `src/styles.css` — global semantic tokens, themes, and motion defaults

## Data and future Laravel integration

Pages currently consume typed mock records from `src/data/`. Keep domain records and curated code/prompt content independent from route presentation so those imports can later be replaced by Laravel API responses. The route and product components should remain largely unchanged; validation, fetching, caching, persistence, and server-side authorization belong at the future API boundary rather than inside presentation components.
