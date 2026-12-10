# NeonGlowCornerCutCard — HTML / CSS

A dependency-free HTML + CSS port of the NeonBlade UI
`NeonGlowCornerCutCard` React component. It keeps the same three-layer DOM
structure, corner-cut `clip-path` geometry, gradient glow, icon/title hover
effects, size presets, and color variables.

**No JavaScript is required.** `demo.html` + `demo.css` are the full preview;
the copy-paste component is `component.html` plus `component.css`.

---

## Quick start

```html
<link rel="stylesheet" href="component.css" />

<article
  class="ngcc"
  data-size="md"
  data-corner="bottom-right"
  data-hover="gradient"
  data-glow="medium"
  data-color-a="cyan"
  data-color-b="pink"
>
  <div class="ngcc-glow" aria-hidden="true"></div>
  <div class="ngcc-border-frame" aria-hidden="true"></div>

  <div class="ngcc-card">
    <div class="ngcc-icon-box" aria-hidden="true">
      <span class="ngcc-icon">
        <!-- any 24x24 SVG works -->
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <polyline points="4 17 10 11 4 5" />
          <line x1="12" y1="19" x2="20" y2="19" />
        </svg>
      </span>
    </div>

    <h3 class="ngcc-title">CLI Installation</h3>
    <p class="ngcc-description">
      Install components directly into your project via CLI without bloated
      dependencies.
    </p>

    <!-- Optional children slot: anything you want, after the description -->
  </div>
</article>
```

Add Orbitron for the exact heading typeface:

```html
<link rel="preconnect" href="https://fonts.googleapis.com" />
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
<link
  href="https://fonts.googleapis.com/css2?family=Orbitron:wght@400..900&family=Rajdhani:wght@300;400;500;600;700&display=swap"
  rel="stylesheet"
/>
```

If Orbitron is not loaded, the component falls back to Rajdhani/system fonts.
Body copy intentionally inherits the page font, matching the React version.

---

## React prop → HTML/CSS mapping

| React prop        | HTML / CSS equivalent                                                        |
| ----------------- | ---------------------------------------------------------------------------- |
| `colorA`          | `data-color-a="cyan\|pink\|green"` or `style="--ngcc-color-a:#ff6600"`       |
| `colorB`          | `data-color-b="cyan\|pink\|green"` or `style="--ngcc-color-b:#ffe000"`       |
| `size`            | `data-size="sm\|md\|lg\|xl"`                                                 |
| `corner`          | `data-corner="bottom-right\|bottom-left\|top-right\|top-left\|all"`          |
| `cornerSize`      | `style="--ngcc-corner-size:32px"`                                            |
| `hoverEffect`     | `data-hover="gradient\|solid\|glow-only\|pulse\|trace\|none"`                |
| `glowIntensity`   | `data-glow="low\|medium\|high"`                                              |
| `bgColor`         | `style="--ngcc-bg:#111111"`                                                  |
| `icon`            | Put an SVG inside `.ngcc-icon-box > .ngcc-icon`                              |
| `title`           | `<h3 class="ngcc-title">…</h3>`                                              |
| `description`     | `<p class="ngcc-description">…</p>`                                          |
| `children`        | Any HTML after `.ngcc-description` inside `.ngcc-card`                       |
| `className`       | Add your own class to the `.ngcc` wrapper                                    |
| `style`           | Inline `style` on the `.ngcc` wrapper (CSS variables are inherited)          |

All defaults match the React component: cyan/pink, `md`, bottom-right cut,
`20px` cut depth, `gradient` hover, `medium` glow, `#0a0a0a` card background.

---

## CSS variables

Set these on `.ngcc` (or any ancestor) to customize:

| Variable             | Default                         | Purpose                     |
| -------------------- | ------------------------------- | --------------------------- |
| `--ngcc-color-a`     | `#00f3ff`                       | Accent / glow-start color   |
| `--ngcc-color-b`     | `#ff00ff`                       | Gradient-end color          |
| `--ngcc-corner-size` | `20px`                          | Diagonal cut depth          |
| `--ngcc-glow-size`   | `15px`                          | Glow spread radius          |
| `--ngcc-glow-blur`   | `7px`                           | Backdrop blur radius        |
| `--ngcc-bg`          | `#0a0a0a`                       | Inner card background       |
| `--ngcc-font-heading`| `"Orbitron", "Rajdhani", …`     | Heading font                |
| `--ngcc-clip`        | derived from `data-corner`      | Full `clip-path` override   |

Example — custom colors, larger cut, custom card background:

```html
<article
  class="ngcc"
  data-size="lg"
  data-hover="glow-only"
  style="
    --ngcc-color-a: #ff6600;
    --ngcc-color-b: #ffe000;
    --ngcc-corner-size: 32px;
    --ngcc-bg: #111111;
  "
>
  …
</article>
```

---

## Hover presets

- **gradient** — dual-color gradient backdrop (default)
- **solid** — single `--ngcc-color-a` backdrop
- **glow-only** — box-shadow glow on the card, no backdrop layer
- **pulse** — continuously pulsing box-shadow while hovered
- **trace** — gradient backdrop with animated hue rotation
- **none** — no glow; icon/title hover transitions remain active

The icon box border, icon color, and title text-shadow hover transitions are
active for every preset, including `none`, matching the React component's CSS.

---

## Notes

- The React CSS targets `.ngcc-wrapper:hover` for the icon-box, icon-color, and
  title text-shadow transitions, but the current React wrapper does not carry
  an `ngcc-wrapper` class. The standalone port attaches those rules to `.ngcc`
  so the intended hover behaviour actually works. This is the one intentional
  behavioural difference.
- The three layers must stay in this order: `.ngcc-glow`,
  `.ngcc-border-frame`, then `.ngcc-card`. The glow sits behind the card, the
  border frame paints the 1px ring (including the diagonal edge), and the card
  clips its content.
- The wrapper must be the element with the `data-*` attributes. The component
  uses those attributes to drive its CSS variables and variant rules.
- `.ngcc` uses `height: 100%` to match the React `h-full`. Place it in a grid
  or flex cell if you want equal-height cards.
- Decorative layers are `aria-hidden="true"`. Add a meaningful heading and
  description, or an `aria-label` if the card has no visible heading.
