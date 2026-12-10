# neonblade-ui-web

Website application for NeonBlade UI.

## Tech Stack

- Framework: Next.js (App Router)
- Runtime/UI: React + TypeScript
- Styling: Tailwind CSS v4 + component-scoped CSS when needed
- Motion/icons/helpers: Framer Motion, Lucide React, react-icons, clsx, tailwind-merge
- Tooling: ESLint, PostCSS, TypeScript
- Analytics: Vercel Analytics

## Development

From the monorepo root:

```bash
pnpm dev
```

Or run only this app:

```bash
pnpm --filter neonblade-ui-web dev
```

Build this app:

```bash
pnpm --filter neonblade-ui-web build
```

## HTML / CSS Ports

Selected components have standalone HTML / CSS versions for non-React sites.
They are not part of the registry or CLI.

```text
src/lib/components/vanilla/<slug>/
  component.html   # copy-paste markup
  component.css    # scoped styles
  component.js     # optional
  demo.html        # preview markup
  demo.css         # preview-only styles
  meta.json        # attributes, CSS variables, preview height
  README.md        # port notes and prop mapping
```

- Set `vanilla: true` on the component in `src/lib/docs/data.ts` to show the
  **React / HTML · CSS** switch on its docs page.
- `src/lib/docs/vanilla.ts` reads the port files and builds the sandboxed
  preview document.
- The docs page opens the HTML / CSS version with `?format=vanilla`.
- `next.config.ts` includes `src/lib/components/vanilla/**/*` in
  `outputFileTracingIncludes` so the ports work in standalone builds.

See `src/lib/components/vanilla/README.md` for the porting conventions and the
list of completed ports.
