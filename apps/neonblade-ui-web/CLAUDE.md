# NeonBlade UI — Agent Instructions

> Also read AGENTS.md in this directory for supplementary rules.

## Project Overview

NeonBlade UI is a **futuristic / cyberpunk / neon-themed React component library** distributed as a CLI-installable registry. The monorepo has two primary surfaces:

1. **Website** (`apps/neonblade-ui-web`) — Next.js App Router site with landing page, component docs/previews, templates, and installation guide.
2. **Registry** (`packages/registry`) — Component source files + JSON manifests served by the registry CDN.
3. **CLI** (`packages/cli`) — `npx neonblade add <component>` installer.

The design language is: **neon glows, corner-cut geometry, dark backgrounds, sci-fi typography (Orbitron / Rajdhani), cyberpunk color palette** (cyan `#00f3ff`, pink `#ff00ff`, green `#39ff14`).

---

## Monorepo Commands

```bash
pnpm install          # install all workspace deps
pnpm dev              # run all apps in dev mode (Turborepo)
pnpm build            # build all
pnpm lint             # lint all
pnpm check-types      # TypeScript check across workspace
```

The website dev server runs from `apps/neonblade-ui-web`. Navigate there and use `pnpm dev` for isolated work.

---

## Tech Stack (Non-Negotiable Choices)

| Area            | Choice                                                                   |
| --------------- | ------------------------------------------------------------------------ |
| Framework       | Next.js 16 App Router (React 19)                                         |
| Styling         | **Tailwind CSS v4** (`@import "tailwindcss"` in globals.css)             |
| Language        | TypeScript strict                                                        |
| Fonts           | Orbitron (`font-orbitron`) for headings, Rajdhani (`font-sans`) for body |
| Animation       | Framer Motion                                                            |
| Icons           | Lucide React + react-icons                                               |
| Class merging   | `cn()` from `@/lib/utils` (`clsx` + `tailwind-merge`)                    |
| Package manager | **pnpm** (never npm/yarn)                                                |
| Monorepo        | Turborepo                                                                |

**Tailwind v4 note:** No `tailwind.config.js`. Config lives in `globals.css` via `@theme inline {}`. CSS variables are defined under `:root`. Do NOT add a v3-style config file.

---

## File Structure — Website App

```
src/
  app/                          # Next.js App Router pages
    page.tsx                    # Home/landing page
    layout.tsx                  # Root layout (fonts, metadata, Analytics)
    globals.css                 # Tailwind v4 entry + CSS variables
    components/                 # /components listing + [category]/[slug] detail pages
    docs/                       # /docs (installation guide)
    templates/                  # /templates page
    showcase/                   # component showcase
    demo/                       # full-page component demos (e.g. holographic-terrain)
    api/                        # API routes (contact form, etc.)
    contact/                    # /contact page

  components/                   # Shared website-level UI (Navbar, Footer, Hero, etc.)
    Navbar.tsx
    Footer.tsx
    Hero.tsx
    Features.tsx
    StatsSection.tsx
    CommunityFeedback.tsx
    CTA.tsx
    DocTabs.tsx
    CopyButton.tsx
    AnnouncementBanner.tsx
    DesktopSidebar.tsx
    MobileSidebar.tsx
    ComponentFormatSwitch.tsx  # React / HTML · CSS switch on component pages
    VanillaDocTabs.tsx         # HTML/CSS preview + usage + source tabs
    VanillaApiTables.tsx       # HTML/CSS attributes + CSS variable tables

  lib/
    utils.ts                    # cn() helper
    firebase-admin.ts           # Firebase Admin SDK
    components/ui/              # All reusable NeonBlade components (source of truth)
      backgrounds/
      buttons/
      cards/
      charts/
      cursors/
      elements/
      footers/
      inputs/
      layout/
      modals/
      navbars/
      sidebar/
      sliders/
      tables/
      tabs/
      text/
      breadcrumb/
    vanilla/                    # Standalone HTML / CSS ports (not in registry/CLI)
      <slug>/
        component.html
        component.css
        component.js          # optional
        demo.html
        demo.css
        meta.json
        README.md
    docs/
      data.ts                   # Category + component metadata registry (CategoryData[])
      types.ts                  # PropDefinition type
      demomap.tsx               # slug → Demo React component
      foldermap.ts              # slug → PascalCase folder name
      propsmap.tsx              # slug → PropDefinition[]
      usagemap.ts               # slug → usage code string
      vanilla.ts                # reads HTML/CSS port files + builds the preview document
      components/               # Per-component docs files
        <slug>/
          demo.tsx              # Demo React component
          props.ts              # PropDefinition[] export
          usage.ts              # Usage code string export
```

---

## How the Component Doc System Works

Each component on the website at `/components/[category]/[slug]` is powered by **four maps** + **data.ts**:

1. **`data.ts`** — defines the component in a `CategoryData[]` array with `name`, `slug`, `description`, `is_new?`, `is_updated?`, `vanilla?`, and optionally `demo` (for full-page demo route).
2. **`demomap.tsx`** — maps `slug → React.FC` (the demo component).
3. **`foldermap.ts`** — maps `slug → PascalCase folder name` under `src/lib/components/ui/<category>/`.
4. **`propsmap.tsx`** — maps `slug → PropDefinition[]`.
5. **`usagemap.ts`** — maps `slug → string` (usage code snippet shown in docs).

The component source is read **at build/request time from the filesystem** via `fs.readFile` in the `[slug]/page.tsx` server component — it reads `index.tsx` and any `.css` file from `src/lib/components/ui/<category>/<FolderName>/`.

When a component has an HTML / CSS port, the docs page also shows a
**React / HTML · CSS** format switch above the Preview / Usage / Source Code
tabs:

- `ComponentData.vanilla: true` enables the switch for that component.
- `src/lib/docs/vanilla.ts` reads `src/lib/components/vanilla/<slug>/` and
  returns `null` if `component.html` or `component.css` is missing.
- The HTML / CSS tab renders `demo.html` + `demo.css` in a sandboxed,
  auto-resizing iframe, shows `component.html` in Usage, shows
  `component.html` + `component.css` (+ optional `component.js`) in Source
  Code, and builds its tables from `meta.json`.
- The format persists in the URL as `?format=vanilla`.

---

## Adding a New Component — Complete Checklist

Follow every step or the docs page will 404 or show empty content.

### 1. Create the component source

```
src/lib/components/ui/<category>/<PascalCaseName>/
  index.tsx          # Main component (export named + interface)
  index.css          # (optional) component-scoped CSS
  meta.json          # { "dependencies": ["framer-motion"] }
```

- Named export preferred: `export function MyComponent(...)`.
- Export the props interface too: `export interface MyComponentProps {}`.
- Include `"use client"` directive if using hooks/events.
- Use `cn()` from `@/lib/utils` for conditional classes.
- All styling via Tailwind v4 classes; plain CSS only for complex effects.

### 2. Create docs files

```
src/lib/docs/components/<slug>/
  demo.tsx     # Shows the component in a realistic context
  props.ts     # PropDefinition[] array, default import
  usage.ts     # const usage = `...import snippet...`; export default usage;
```

### 3. Update the four maps

**`src/lib/docs/demomap.tsx`** — add import + map entry:

```tsx
import MyComponentDemo from "./components/<slug>/demo";
// inside demoMap:
"<slug>": MyComponentDemo,
```

**`src/lib/docs/foldermap.ts`** — add entry:

```ts
"<slug>": "PascalCaseFolderName",
```

**`src/lib/docs/propsmap.tsx`** — add import + map entry:

```tsx
import myComponentProps from "./components/<slug>/props";
// inside propsMap:
"<slug>": myComponentProps,
```

**`src/lib/docs/usagemap.ts`** — add import + map entry:

```ts
import myComponentUsage from "./components/<slug>/usage";
// inside usageMap:
"<slug>": myComponentUsage,
```

### 4. Register in data.ts

Add to the appropriate category's `components` array in `src/lib/docs/data.ts`:

```ts
{
  name: "My Component",
  slug: "my-component",
  description: "Short description.",
  is_new: true,
}
```

### 5. Add to registry package

```
packages/registry/components/<slug>/
  index.tsx        # Copy of the component source
  index.json       # Registry manifest (see format below)
  <name>.css       # (optional) copy of CSS
```

**`index.json` format:**

```json
{
  "name": "<slug>",
  "files": [
    {
      "path": "components/neonblade-ui/<slug>/index.tsx",
      "url": "https://neonbladeui-registry.vercel.app/components/<slug>/index.tsx"
    }
  ],
  "dependencies": ["framer-motion"]
}
```

### 6. Update `packages/registry/registry.json`

Add an entry to the `"components"` array:

```json
{
  "name": "<slug>",
  "category": "<category>",
  "description": "Short description."
}
```

### 7. Optional — add an HTML / CSS port

Ports are standalone versions for non-React sites. They are **not** added to the
registry or CLI.

```
src/lib/components/vanilla/<slug>/
  component.html   # minimal copy-paste markup
  component.css    # scoped styles
  component.js     # optional, only when CSS cannot express the behaviour
  demo.html        # multi-example preview markup
  demo.css         # preview-only layout styles
  meta.json        # { name, preview.height, attributes[], cssVariables[] }
  README.md        # quick start + React prop → HTML/CSS mapping
```

- Match the React visuals and defaults exactly.
- Expose props as `data-*` attributes and/or CSS custom properties.
- Keep classes scoped; no Tailwind, React, or build-step dependency.
- Set `vanilla: true` on the `data.ts` entry.
- Verify `/components/<category>/<slug>?format=vanilla` on desktop and mobile.
- Keep `meta.json` in sync with the real attributes and variables.

See `src/lib/components/vanilla/README.md` and the existing `accent-frame`,
`corner-cut-button`, and `neon-glow-corner-cut-card` ports for conventions.

---

## Naming Conventions

| Thing                  | Convention                             |
| ---------------------- | -------------------------------------- |
| React component        | PascalCase (`NeonInput`)               |
| Component folder (lib) | PascalCase (`NeonInput/`)              |
| Registry/docs slug     | kebab-case (`neon-input`)              |
| CSS files              | kebab-case (`neon-input.css`)          |
| Category folders       | kebab-case (`inputs/`, `backgrounds/`) |

---

## Styling Rules

- **Tailwind v4 first.** Utility classes are preferred for layout, spacing, color, typography.
- **Plain CSS** (`index.css`) only for: complex keyframe animations, pseudo-elements with dynamic content, effects that Tailwind can't express cleanly.
- **Never add global CSS side effects.** Styles must be scoped to the component.
- CSS variables for brand colors: `var(--neon-cyan)`, `var(--neon-pink)`, `var(--neon-green)`.
- Fonts: `font-orbitron` for headings/labels, default (`font-sans` = Rajdhani) for body.
- Dark background is `#050505` (near-black). Most components are designed on this background.

---

## Component Design Principles

1. **All props must have sensible defaults** — component renders beautifully out of the box.
2. **Highly customizable through props** — colors, sizes, variants, animation toggles, etc.
3. **Export the props interface** so consumers get IntelliSense.
4. **Futuristic aesthetic** — neon glows, corner-cut shapes (`clip-path: polygon(...)`), dark backgrounds, geometric precision.
5. **Performance conscious** — canvas/WebGL components must clean up event listeners and animation frames in `useEffect` cleanup.
6. **Minimal dependencies** — justify any new npm package. Zero deps preferred.

---

## Common Patterns

**Corner-cut shape** (CSS utility defined in globals.css):

```css
.corner-cut {
  clip-path: polygon(
    0 0,
    100% 0,
    100% calc(100% - 20px),
    calc(100% - 20px) 100%,
    0 100%
  );
}
```

**Class merging:**

```ts
import { cn } from "@/lib/utils";
className={cn("base-classes", condition && "conditional-class", className)}
```

**"use client" rule:** Add it to any component that uses `useState`, `useEffect`, `useRef`, event handlers, or browser APIs.

---

## Website Page Architecture

- `/` — Landing: Navbar → Hero → StatsSection → Features → CommunityFeedback → CTA → Footer
- `/components` — Grid listing all components from `data.ts` categories
- `/components/[category]/[slug]` — Component detail with Demo / Usage / Props / Source / CLI tabs, plus a React / HTML · CSS format switch when a port exists
- `/docs` — Installation + framework setup guide
- `/templates` — Template showcase
- `/showcase` — Component showcase
- `/demo/[slug]` — Full-page isolated component demos (for canvas/WebGL heavy components)

---

## What NOT to Do

- Do not use `npm` or `yarn` — always `pnpm`.
- Do not create a `tailwind.config.js` — Tailwind v4 is configured in `globals.css`.
- Do not add global CSS that leaks outside the component.
- Do not add HTML / CSS ports to `packages/registry` or the CLI. Ports are
  website-only.
- Do not skip any step in the "Adding a New Component" checklist.
- Do not change website layout/structure/design unless explicitly asked.
- Do not over-engineer: no unnecessary abstractions, helpers for one-off uses, or unsolicited refactors.
- Do not add comments, docstrings, or type annotations to code you didn't change.
