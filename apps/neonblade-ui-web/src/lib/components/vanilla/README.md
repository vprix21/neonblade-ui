# NeonBlade UI — HTML / CSS ports

Standalone versions of NeonBlade UI components for plain HTML/CSS/JS sites.
These ports use the same visual language as the React library — same neon
palette, corner cuts, Orbitron/Rajdhani typography, and hover behaviour — but
they do not require React, Tailwind, or a build step.

## Completed ports

| Component                   | Files                        | Runtime |
| --------------------------- | ---------------------------- | ------- |
| `neon-glow-corner-cut-card` | `neon-glow-corner-cut-card/` | None    |
| `accent-frame`              | `accent-frame/`              | None    |
| `corner-cut-button`         | `corner-cut-button/`         | None    |

Each port lives in its own folder with:

- `component.html` — minimal copy-paste markup (Usage + HTML source)
- `component.css` — scoped component styles
- `component.js` — optional; omit it when the port is CSS-only
- `demo.html` — multi-example preview markup
- `demo.css` — preview-only layout/demo styles
- `meta.json` — attributes, CSS variables, and preview settings
- `README.md` — port notes and prop → attribute mapping

## Website integration

1. Add a port under `src/lib/components/vanilla/<slug>/`.
2. Set `vanilla: true` on the matching entry in `src/lib/docs/data.ts`.
3. The docs page at `/components/<category>/<slug>?format=vanilla` will:
   - render `demo.html` + `demo.css` in a sandboxed auto-resizing iframe,
   - show `component.html` in Usage,
   - show `component.html`, `component.css`, and optional `component.js` in
     Source Code,
   - build the Attributes and CSS Variables tables from `meta.json`.
4. The component listing shows an `HTML / CSS` badge for flagged components.

No registry or CLI changes are needed. `getVanillaFiles()` returns `null`
when a port is missing, and the format switch only appears when the files
exist.

## Which components port cleanly?

### Tier 1 — HTML + CSS only

These are visual primitives whose state is driven by hover, focus, CSS custom
properties, native form controls, or inline values. No JS is needed.

`neon-glow-corner-cut-card`, `border-beam-corner-cut-card`, `notch-card`,
`stat-card`, `badge`, `accent-frame`, `corner-cut-button`, `neon-glow`,
`glitch-text`, `outline-text`, `blur-text`, `progress-bar`,
`circular-progress`, `timeline`, `footer`, `rain-loader`, `arrow-loader`,
`turbine-loader`, `cyber-circuit`, `crosshair`, `neon-checkbox`,
`neon-toggle`, `neon-input`.

Notes:

- `neon-checkbox`, `neon-toggle`, and `neon-input` can use native form
  controls plus CSS, so they are fully usable without a framework.
- `circular-progress`, `cyber-circuit`, and chart-like components can be done
  with SVG and CSS custom properties.
- `glitch-text` and `blur-text` are CSS/keyframe driven.
- `neon-table` can be a pure HTML/CSS table when it is static. Sorting,
  filtering, and pagination move it to Tier 2.

### Tier 2 — HTML + CSS + a small amount of JS

These need DOM state: open/close state, active item tracking, drag/scroll
position, pointer tracking, or value syncing.

`navbar`, `neon-modal`, `neon-select`, `neon-table`, `card-slider`,
`pull-nav`, `fox-cursor`, `neon-bar-chart`, `neon-line-chart`,
`neon-sparkline`, `neon-donut-chart`, `lightning-button`.

Notes:

- `neon-modal` maps naturally to the native `<dialog>` element.
- `navbar` needs a mobile menu toggle and optional scroll state.
- `neon-select` can use a native `<select>` for a simpler build, but the exact
  custom dropdown needs open/close and keyboard state.
- Charts can be rendered as static SVG (data baked in) or driven by a tiny JS
  data array. Use a chart library only if you need interactivity.
- `card-slider` needs index/drag state; `pull-nav` needs pointer tracking.

### Tier 3 — Vanilla JS canvas/WebGL ports

These are possible, but they are rendering projects rather than CSS ports. The
React wrapper becomes a `<canvas>` and the component logic is translated to
plain JS, usually with Three.js for the 3D scenes.

`ascii-rain`, `datalines-with-grid`, `galaxy-swirl`, `glyph-city`,
`grid-floor`, `grid-scene`, `hexagons`, `holographic-terrain`, `neon-cascade`,
`neon-tide`, `pluviophile`, `void-vortex`.

These are still framework-agnostic in principle — the React code is mostly
already canvas logic — but they should be ported one at a time with visual
regression checks.

## Porting conventions

1. Keep the React component's DOM order and class names where practical.
   Existing classes such as `ngcc-glow` or `ngcc-card` stay recognizable.
2. Replace Tailwind utilities with scoped CSS. Do not introduce global styles.
3. Expose React props as `data-*` attributes and/or CSS custom properties.
4. Use CSS-only hover/focus states where possible; only add JS for state that
   CSS cannot express.
5. Keep the near-black (`#050505`) background in demos and the neon palette:
   cyan `#00f3ff`, pink `#ff00ff`, green `#39ff14`.
6. Include Orbitron and Rajdhani links in demos; the CSS should fall back
   gracefully if they are not loaded.
7. Verify at desktop and mobile widths, with keyboard focus and
   `prefers-reduced-motion` where animations run continuously.
