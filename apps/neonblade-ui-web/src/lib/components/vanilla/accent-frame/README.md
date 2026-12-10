# AccentFrame — HTML / CSS

A dependency-free HTML + CSS port of the NeonBlade UI `AccentFrame` React
component. It keeps the same bracket geometry, duo/quad modes, color presets,
dual-color corners, hover effects, always-on animation, background variants, and
corner-style options.

**No JavaScript is required.** `demo.html` + `demo.css` are the full preview;
the copy-paste component is `component.html` plus `component.css`.

---

## Quick start

```html
<link rel="stylesheet" href="component.css" />

<div class="af" data-color="cyan" data-mode="duo" data-hover="expand">
  <span class="af-corner af-corner-h af-tl" aria-hidden="true"></span>
  <span class="af-corner af-corner-v af-tl" aria-hidden="true"></span>
  <span class="af-corner af-corner-b af-corner-h af-br" aria-hidden="true"></span>
  <span class="af-corner af-corner-b af-corner-v af-br" aria-hidden="true"></span>

  <div class="af-content">Hover to expand</div>
</div>
```

For `data-mode="quad"`, add the top-right and bottom-left brackets too:

```html
<span class="af-corner af-corner-b af-corner-h af-tr" aria-hidden="true"></span>
<span class="af-corner af-corner-b af-corner-v af-tr" aria-hidden="true"></span>
<span class="af-corner af-corner-h af-bl" aria-hidden="true"></span>
<span class="af-corner af-corner-v af-bl" aria-hidden="true"></span>
```

Add Orbitron for the exact label typeface:

```html
<link rel="preconnect" href="https://fonts.googleapis.com" />
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
<link
  href="https://fonts.googleapis.com/css2?family=Orbitron:wght@400..900&family=Rajdhani:wght@300;400;500;600;700&display=swap"
  rel="stylesheet"
/>
```

The frame itself does not style its text — matching React, where the demo passes
Typography classes through `className`. Style `.af-content` however you like.

---

## React prop → HTML/CSS mapping

| React prop        | HTML / CSS equivalent                                                  |
| ----------------- | ---------------------------------------------------------------------- |
| `color`           | `data-color="cyan\|pink\|green"` or `style="--af-color-a:#ff6600"`     |
| `colorB`          | `data-color-b="cyan\|pink\|green"` or `style="--af-color-b:#00f3ff"`   |
| `mode`            | `data-mode="duo\|quad"`                                                |
| `hoverEffect`     | `data-hover="expand\|glow\|pulse\|flicker\|trace\|none"`               |
| `glowIntensity`   | `data-glow="low\|medium\|high"`                                        |
| `animated`        | `data-animated` (boolean attribute)                                    |
| `bgVariant`       | `data-bg="none\|subtle\|solid"`                                        |
| `cornerStyle`     | `data-corner-style="square\|rounded"`                                  |
| `cornerLength`    | `style="--af-corner-length:24px"`                                      |
| `cornerThickness` | `style="--af-thickness:3px"`                                           |
| `hoverLength`     | `style="--af-hover-length:48px"`                                       |
| `transitionDuration` | `style="--af-duration:500ms"`                                       |
| `text` / `children` | Content inside `.af-content`                                         |
| `className`       | Add your own class to the `.af` wrapper                                |
| `style`           | Inline `style` on `.af` (CSS variables are inherited)                  |

All defaults match the React component: cyan, duo mode, `expand` hover, medium
glow, square tips, 16px arms, 2px stroke, 300ms transitions.

---

## CSS variables

| Variable             | Default              | Purpose                      |
| -------------------- | -------------------- | ---------------------------- |
| `--af-color-a`       | `#00f3ff`            | Primary accent color         |
| `--af-color-b`       | `var(--af-color-a)`  | Secondary accent color       |
| `--af-corner-length` | `16px`               | Base arm length              |
| `--af-hover-length`  | `32px`               | Expanded arm length          |
| `--af-thickness`     | `2px`                | Stroke thickness             |
| `--af-duration`      | `300ms`              | Transition / animation time  |
| `--af-glow-size`     | `10px`               | Glow blur for glow/pulse     |

Example — arbitrary dual colors, thick rounded brackets, continuous glow:

```html
<div
  class="af"
  data-mode="quad"
  data-hover="glow"
  data-animated
  data-corner-style="rounded"
  style="
    --af-color-a: #ff6600;
    --af-color-b: #00f3ff;
    --af-thickness: 3px;
    --af-corner-length: 24px;
    --af-hover-length: 48px;
  "
>
  …
</div>
```

---

## Hover presets

- **expand** — arms grow to `--af-hover-length` on hover (default)
- **glow** — neon box-shadow on all brackets
- **pulse** — continuously pulsing glow while hovered
- **flicker** — neon flicker while hovered
- **trace** — highlight chases along each arm
- **none** — static brackets

Add `data-animated` to run the effect without hovering (glow, pulse, flicker, and
trace support this; expand remains hover-only, matching React).

---

## Notes

- The corner brackets must be direct children of `.af`. Keep the arm classes:
  `af-corner-h` for horizontal arms, `af-corner-v` for vertical arms.
- `af-tl`, `af-br`, `af-tr`, `af-bl` control position. In duo mode the CSS hides
  `af-tr` and `af-bl`, so you can safely leave them in the markup.
- The bottom-right and top-right brackets carry `af-corner-b` to use the
  secondary color; top-left and bottom-left use the primary color.
- Brackets are offset by half their stroke thickness so their outer edges align
  with the wrapper, matching the React inline margins.
- Decorative brackets are `aria-hidden="true"`. Keep real content inside
  `.af-content` for assistive technology.
- `prefers-reduced-motion` disables the bracket animations and expansion.
