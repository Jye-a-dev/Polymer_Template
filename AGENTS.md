# AGENTS.md — Polymer 3 Frontend Architecture

## Core Stack & Web Components Rules

- **Polymer 3 Only (ES Modules + W3C Web Components):** All custom elements MUST extend `PolymerElement` from `@polymer/polymer/polymer-element.js` (using `@customElement` / `@property` from `@polymer/decorators` or `static get properties()` + `static get template()`).
- **Strict Legacy Ban:** NEVER use Polymer 1/2 syntax (`<link rel="import">`, `Polymer({ is: '...' })`, `bower.json`).
- **Shadow DOM & Tailwind CSS v4:** Isolate component styles in Shadow DOM. Import Tailwind CSS v4 via `@import "tailwindcss";` in `src/styles/global.css` and share compiled styles into Shadow DOM via Constructable Stylesheets (`adoptedStyleSheets` from `@/styles/shared-styles`). Do NOT create `tailwind.config.js`.
- **Icons:** Use `lucide` (`createElement` / SVG helpers) instead of inline raw SVG boilerplate.

## Project Structure (Thin Pages + Feature-Based Hybrid)

- `src/pages/`, `src/router/index.ts`, `src/app-root.ts`, `index.html`: Keep thin. Pages only map routes to feature root custom elements.
- `src/features/<name>/`: Put all domain logic here (`api/`, `components/`, `schemas/`, `services/`, `types/`).
- `src/components/ui/`: Shared reusable UI custom elements (`app-button`, `app-input`).
- `src/layouts/`: Structural shells using `<slot>` (`main-layout`).
- `src/stores/`: Global reactive state shared across Web Components.
- `src/lib/`: Infrastructure wrappers (`http-client.ts` configured with `env.VITE_API_BASE_URL`).

## TypeScript, Env & Quality Gates

- **Path Alias:** Always use `@/*` -> `./src/*` (configured in `tsconfig.json` and `vite.config.ts`).
- **TypeScript Strict:** Keep `"strict": true` and `"experimentalDecorators": true`. Never use `any` without justification.
- **Env Validation:** Validate all `import.meta.env` values with Zod in `src/config/env.ts`; never read raw `import.meta.env` inside features.
- **Git & Formatting:** Run `npm run type-check`, `npm run lint`, and `npm run build` before committing. Follow Conventional Commits (`feat:`, `fix:`, `chore:`, `docs:`, `refactor:`).
