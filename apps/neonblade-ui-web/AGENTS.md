<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.

<!-- END:nextjs-agent-rules -->

# NeonBlade UI — Supplementary Agent Rules

> Full project context is in CLAUDE.md. Read it first.

## Before Writing Any Code

1. Read `CLAUDE.md` for complete project conventions.
2. Check `src/lib/docs/data.ts` to understand current categories and components.
3. For component work, look at an existing similar component (e.g., `src/lib/components/ui/backgrounds/AsciiRain/index.tsx`) to match the code style.

---

## Task-Specific Workflows

### Adding a new component

Strictly follow the 6-step checklist in CLAUDE.md. All six steps are required. The component will not appear on the website unless all four maps (`demomap`, `foldermap`, `propsmap`, `usagemap`) and `data.ts` are updated.

### Editing an existing component

- The source of truth is `src/lib/components/ui/<category>/<FolderName>/index.tsx`.
- If the component also exists in `packages/registry/components/<slug>/`, keep them in sync.
- If the component has an HTML / CSS port in `src/lib/components/vanilla/<slug>/`, keep its visuals, `data-*` API, and `meta.json` in sync too.
- If props change, update `src/lib/docs/components/<slug>/props.ts`.
- If the usage example changes, update `src/lib/docs/components/<slug>/usage.ts`.

### Adding an HTML / CSS port

1. Create `src/lib/components/vanilla/<slug>/` with `component.html`, `component.css`, optional `component.js`, `demo.html`, `demo.css`, `meta.json`, and `README.md`.
2. Match the React component's visuals, defaults, and customizations; map props to `data-*` attributes and/or CSS variables.
3. Set `vanilla: true` on the matching entry in `src/lib/docs/data.ts`.
4. Verify `/components/<category>/<slug>?format=vanilla` on desktop and mobile.
5. Do not add ports to `packages/registry` or the CLI.

### Adding a website-level page or section

- Pages go under `src/app/` following Next.js App Router conventions.
- Server components by default; add `"use client"` only when required.
- Use existing `Navbar` and `Footer` components from `src/components/`.
- Match the dark aesthetic: `bg-black` / `bg-background`, white text, neon accents.

### Working with charts

Chart components use `recharts` under `src/lib/components/ui/charts/`. They follow the same doc integration flow as all other components.

---

## Key File Locations (Quick Reference)

| Purpose            | Path                                             |
| ------------------ | ------------------------------------------------ |
| Component metadata | `src/lib/docs/data.ts`                           |
| Demo map           | `src/lib/docs/demomap.tsx`                       |
| Folder name map    | `src/lib/docs/foldermap.ts`                      |
| Props map          | `src/lib/docs/propsmap.tsx`                      |
| Usage code map     | `src/lib/docs/usagemap.ts`                       |
| Component sources  | `src/lib/components/ui/<category>/<Name>/`       |
| HTML / CSS ports   | `src/lib/components/vanilla/<slug>/`             |
| Vanilla loader     | `src/lib/docs/vanilla.ts`                        |
| Format switch      | `src/components/ComponentFormatSwitch.tsx`       |
| Vanilla doc tabs   | `src/components/VanillaDocTabs.tsx`              |
| Vanilla API tables | `src/components/VanillaApiTables.tsx`            |
| Per-component docs | `src/lib/docs/components/<slug>/`                |
| Registry manifests | `packages/registry/components/<slug>/index.json` |
| Registry index     | `packages/registry/registry.json`                |
| Global styles      | `src/app/globals.css`                            |
| Shared utility     | `src/lib/utils.ts` (exports `cn()`)              |

---

## CSS Variable Reference

```css
--neon-cyan: #00f3ff /* primary neon accent */ --neon-pink: #ff00ff
  /* secondary neon accent */ --neon-green: #39ff14 /* tertiary neon accent */
  --background: #050505 /* near-black page background */ --foreground: #ededed
  /* default text */;
```

Use these via Tailwind: `text-neon-cyan`, `border-neon-pink`, `bg-neon-green`, or directly via `var(--neon-cyan)` in CSS.

---

## Validation Before Committing

```bash
pnpm lint
pnpm check-types
pnpm build
```

All three must pass. Fix any TypeScript errors and lint warnings before considering a task done.

---

## Design Guardrails

- Every new component must look good on a **near-black background** (`#050505`).
- Glow effects: use `box-shadow` with neon color + `filter: drop-shadow()` for SVGs.
- Typography hierarchy: `font-orbitron` for component labels/headings, Rajdhani for body/prose.
- Prefer `clip-path` corner-cut geometry over `border-radius` for the cyberpunk aesthetic.
- Animations should feel **precise and mechanical**, not bubbly or organic.
