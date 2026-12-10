# CornerCutButton — HTML / CSS

A dependency-free HTML + CSS port of the NeonBlade UI `CornerCutButton` React
component. It keeps the same diagonal `clip-path` geometry, variants, sizes,
colors, corner options, hover effects, arrow, glow intensities, and hover
customization.

**No JavaScript is required.** `demo.html` + `demo.css` are the full preview;
the copy-paste component is `component.html` plus `component.css`.

---

## Quick start

```html
<link rel="stylesheet" href="component.css" />

<div
  class="ccb"
  data-color="cyan"
  data-size="md"
  data-variant="solid"
  data-corner="bottom-right"
  data-hover="glow"
>
  <span class="ccb-frame" aria-hidden="true"></span>

  <button type="button" class="ccb-button">
    <span class="ccb-shine-layer" aria-hidden="true"></span>
    <span class="ccb-scan-layer" aria-hidden="true"></span>

    <span class="ccb-content">
      Explore Components
      <span class="ccb-arrow" aria-hidden="true">&#8594;</span>
    </span>
  </button>
</div>
```

Add `data-arrow` to the wrapper to reveal the arrow. Add Orbitron for the exact
label typeface:

```html
<link rel="preconnect" href="https://fonts.googleapis.com" />
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
<link
  href="https://fonts.googleapis.com/css2?family=Orbitron:wght@400..900&family=Rajdhani:wght@300;400;500;600;700&display=swap"
  rel="stylesheet"
/>
```

---

## React prop → HTML/CSS mapping

| React prop      | HTML / CSS equivalent                                                    |
| --------------- | ------------------------------------------------------------------------ |
| `color`         | `data-color="cyan\|pink\|green"` or `style="--ccb-color:#ff6600"`        |
| `size`          | `data-size="xs\|sm\|md\|lg\|xl"`                                         |
| `variant`       | `data-variant="solid\|outline\|ghost"`                                   |
| `corner`        | `data-corner="bottom-right\|bottom-left\|top-right\|top-left\|all"`      |
| `cornerSize`    | `style="--ccb-corner-size:28px"`                                         |
| `hoverEffect`   | `data-hover="glow\|shift\|shine\|pulse\|scan\|flicker\|default\|none"`   |
| `glowIntensity` | `data-glow="low\|medium\|high"`                                          |
| `showArrow`     | `data-arrow` (boolean attribute)                                         |
| `hoverColor`    | `style="--ccb-hover-color:#ff00ff; --ccb-hover-bg:#ff00ff"`              |
| `hoverOutlined` | `data-hover-outlined` (boolean attribute)                                |
| `textColor`     | `style="--ccb-text-color:#fff"`                                          |
| `children`      | Content inside `.ccb-content`                                            |
| `className`     | Add your own class to the `.ccb` wrapper                                 |
| `style`         | Inline `style` on `.ccb` (CSS variables are inherited)                   |

All defaults match the React component: cyan, `md`, solid, bottom-right cut,
`glow` hover, medium glow, 20px cut depth.

---

## CSS variables

| Variable            | Default             | Purpose                          |
| ------------------- | ------------------- | -------------------------------- |
| `--ccb-color`       | `#00f3ff`           | Base accent color                |
| `--ccb-hover-color` | `var(--ccb-color)`  | Hover accent for glow/shift      |
| `--ccb-hover-bg`    | `#ffffff`           | Solid shift background           |
| `--ccb-corner-size` | `20px`              | Diagonal cut depth               |
| `--ccb-glow-size`   | `15px`              | Glow blur / spread               |
| `--ccb-text-color`  | variant-dependent   | Label color override             |

Example — orange button, pink hover, larger cut, shift-to-outline:

```html
<div
  class="ccb"
  data-variant="solid"
  data-hover="shift"
  data-hover-outlined
  style="
    --ccb-color: #ff6600;
    --ccb-hover-color: #ff00ff;
    --ccb-hover-bg: #ff00ff;
    --ccb-corner-size: 28px;
  "
>
  …
</div>
```

> In React, passing `hoverColor` sets both the hover accent and the shift
> background. In HTML/CSS they are separate variables, so set
> `--ccb-hover-color` and `--ccb-hover-bg` together when you want the same
> result.

---

## Hover presets

- **glow** — neon glow plus a white background flash on solid buttons (default)
- **shift** — background color shift (solid → white, outline → filled)
- **shine** — diagonal shine sweep across the button
- **pulse** — continuously pulsing glow while hovered
- **scan** — a scan line travels top → bottom while hovered
- **flicker** — neon flicker while hovered
- **none** — no hover animation

`data-hover-outlined` only has an effect with `data-variant="solid"` and
`data-hover="shift"`, matching React.

---

## Notes

- Keep the three layers aligned: `.ccb-frame`, then the `.ccb-button`. The frame
  paints the 1px ring (including the diagonal edge); the button clips its own
  background and content with the same `clip-path`.
- `.ccb` is `inline-flex` with a 1px padding ring. Place it in a flex/grid
  container or centre it with the usual utilities.
- The shine and scan layers are always present but only animate for
  `data-hover="shine"` / `data-hover="scan"`. They are `aria-hidden="true"`.
- Decorative layers must stay inside the `<button>` so the compound hover
  selectors match.
- `data-glow` only changes the spread radius (`--ccb-glow-size`); it does not
  add glow on its own.
- `prefers-reduced-motion` disables transitions and flicker.
