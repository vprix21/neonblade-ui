export interface ComponentData {
  name: string;
  slug: string;
  description: string;
  is_new?: boolean;
  is_updated?: boolean;
  demo?: string;
  /** Set when a standalone HTML / CSS port exists under components/vanilla. */
  vanilla?: boolean;
}

export interface CategoryData {
  name: string;
  slug: string;
  components: ComponentData[];
}

export const categories: CategoryData[] = [
  {
    name: "Backgrounds",
    slug: "backgrounds",
    components: [
      {
        name: "Datalines With Grid",
        slug: "datalines-with-grid",
        description: "A grid with random data line tracers.",
        is_updated: false,
      },
      {
        name: "Ascii Rain",
        slug: "ascii-rain",
        description: "A futuristic falling ASCII matrix effect.",
      },
      {
        name: "Glyph City",
        slug: "glyph-city",
        description:
          "Animated glyph cityscape with neon buildings, antennas, blinking peak lights, and flying vehicles.",
        is_new: false,
      },
      {
        name: "Cyber Circuit",
        slug: "cyber-circuit",
        description:
          "Static SVG circuit traces entering from the corners with glowing terminal nodes. Configurable colors, line weight, dot style, and glow intensity.",
        is_new: false,
      },
      {
        name: "Hexagons",
        slug: "hexagons",
        description:
          "Flat-top hexagon grid with customizable fill, border colors, hover highlight, ambient glow, and animated beam lines flowing along hex edges.",
        is_new: false,
        is_updated: false,
      },
      {
        name: "Pluviophile",
        slug: "pluviophile",
        description:
          "Natural rain background with canvas-rendered falling streaks. Configurable angle, speed, color, density, and drop size.",
        is_new: false,
      },

      {
        name: "Holographic Terrain",
        slug: "holographic-terrain",
        description:
          "Three.js wireframe terrain animated with layered sine waves and a cursor-reactive Gaussian bump. Mouse hover deforms the mesh in real time.",
        is_new: false,
        demo: "/demo/holographic-terrain",
      },
      {
        name: "Neon Tide",
        slug: "neon-tide",
        description:
          "Cinematic 3D wave surface flowing diagonally between screen corners with real depth. Single or dual-color gradients, glow/gloss lighting, and cursor-reactive ripples.",
        is_new: false,
        demo: "/demo/neon-tide",
      },
      {
        name: "Neon Cascade",
        slug: "neon-cascade",
        description:
          "Three.js field of vertical light lines that bend forward into the camera as they fall. Flowing or static, with a quarter-arc bend, tip colour, sway, glow, and pointer parallax.",
        is_new: false,
        demo: "/demo/neon-cascade",
      },
      {
        name: "Galaxy Swirl",
        slug: "galaxy-swirl",
        description:
          "Three.js particle galaxy with spiralling arms, a bright core bulge, rigid-body rotation that keeps its shape, twinkling stars, glow intensity control, an optional background starfield, and a cinematic tilted camera orbit.",
        is_new: false,
        is_updated: false,
        demo: "/demo/galaxy-swirl",
      },
      {
        name: "Void Vortex",
        slug: "void-vortex",
        description:
          "Three.js accretion-disk particle vortex with Keplerian rotation, an inward spiral, a glowing singularity core, and a cursor-reactive gravity well.",
        is_new: false,
        demo: "/demo/void-vortex",
      },
      {
        name: "Grid Floor",
        slug: "grid-floor",
        description:
          "Canvas-based perspective synthwave grid with scrolling horizontal lines, neon glow, and configurable horizon.",
        is_new: false,
        is_updated: false,
        demo: "/demo/grid-floor",
      },
      {
        name: "Grid Scene",
        slug: "grid-scene",
        description:
          "Canvas-based perspective grid with both a floor and a mirrored ceiling meeting at a shared glowing horizon — classic synthwave room effect.",
        is_new: false,
        demo: "/demo/grid-scene",
      },
    ],
  },
  {
    name: "Cards",
    slug: "cards",
    components: [
      {
        name: "Border Beam Corner Cut",
        slug: "border-beam-corner-cut-card",
        description: "A corner cut card with a spinning border beam.",
      },
      {
        name: "Notch Card",
        slug: "notch-card",
        description:
          "Futuristic card with rectangular notch indentations on any sides, beam border, gradient border, and hover effects.",
        is_new: false,
      },
      {
        name: "Neon Glow Corner Cut Card",
        slug: "neon-glow-corner-cut-card",
        description:
          "A corner cut card with a neon gradient glow backdrop, icon box, and fully customizable colors, sizes and hover effects.",
        vanilla: true,
      },
    ],
  },
  {
    name: "Elements",
    slug: "elements",
    components: [
      {
        name: "Accent Frame",
        slug: "accent-frame",
        description: "A dynamic frame with animated corner accents.",
        vanilla: true,
      },
      {
        name: "Badge",
        slug: "badge",
        description:
          "Futuristic label badge with pill, rectangle, and corner-cut shapes, dot indicators, and glow.",
      },
      {
        name: "Timeline",
        slug: "timeline",
        description:
          "Futuristic neon timeline with multiple variants, dot shapes, line styles, alignment modes, and staggered animate-in.",
      },
      {
        name: "Neon Modal",
        slug: "neon-modal",
        description:
          "Cyberpunk-styled modal dialog with corner cuts, neon glow, comet border beam, animated entry/exit, scrollable body, header/footer slots, and full color customization.",
        is_new: false,
      },
    ],
  },
  {
    name: "Progress",
    slug: "progress",
    components: [
      {
        name: "Progress Bar",
        slug: "progress-bar",
        description:
          "Horizontal neon progress bar with solid, segmented, striped, and pulse variants. Supports size presets, glow, percentage label, and smooth fill transition.",
        is_new: false,
      },
      {
        name: "Circular Progress",
        slug: "circular-progress",
        description:
          "SVG arc-based radial progress ring with neon glow filter, animated fill transition, tick mark at origin, center value display, and sub-label. Zero dependencies beyond React.",
        is_new: false,
      },
      {
        name: "Arrow Loader",
        slug: "arrow-loader",
        description:
          "Full-width indeterminate loader with flowing SVG chevron arrows. Fully customizable arrow size, gap, thickness, speed, and color.",
        is_new: false,
      },
      {
        name: "Rain Loader",
        slug: "rain-loader",
        description:
          "Four bars drop in one by one with staggered delay, hold together at the base, then fall away in sequence — a smooth, satisfying loop. Ideal for card, image, and section skeleton loaders.",
        is_new: false,
      },
      {
        name: "Turbine Loader",
        slug: "turbine-loader",
        description:
          "A mechanical turbine-style spinner with one or more concentric rings, counter-rotating blades, and full control over color, size, blade count, speed, glow, and proportions.",
        is_new: false,
      },
    ],
  },
  {
    name: "Text",
    slug: "text",
    components: [
      {
        name: "Glitch Text",
        slug: "glitch-text",
        description: "Animated RGB split, CSS-only glitch effect.",
      },
      {
        name: "Neon Glow",
        slug: "neon-glow",
        description:
          "Highly customizable neon glow text with single color, multi-color gradients (linear, radial, conic), and animated effects.",
        is_new: false,
      },
      {
        name: "Outline Text",
        slug: "outline-text",
        description:
          "Outline-only text with customizable stroke color, fill, stroke width, per-letter proximity hover effect, color transitions, and neon glow.",
        is_new: false,
      },
    ],
  },
  {
    name: "Buttons",
    slug: "buttons",
    components: [
      {
        name: "Corner Cut Button",
        slug: "corner-cut-button",
        description:
          "A button with a diagonal corner cut, multiple variants, colors, sizes and hover effects.",
        is_updated: false,
        vanilla: true,
      },
      {
        name: "Lightning Button",
        slug: "lightning-button",
        description:
          "A button that spawns crackling lightning tendrils connecting its border to the cursor whenever it's within range. Fully customizable colors, bolt count, jitter, and glow.",
        is_new: false,
        demo: "/demo/lightning-button",
      },
    ],
  },

  {
    name: "Navbars",
    slug: "navbars",
    components: [
      {
        name: "NavBar",
        slug: "navbar",
        description:
          "All-in-one navbar: standard or dock variant, submenus, profile menu, transparent/glass/solid, fixed/floating/sticky positioning.",
      },
      {
        name: "Pull Nav",
        slug: "pull-nav",
        description:
          "A center-top tab that pulls down to reveal a stacked menu. Corner-cut puller with an optional centered brand (logo/site name) above a neon dash handle, divider-separated items, hover/click triggers, and configurable colors, shape and motion.",
        is_new: false,
        demo: "/demo/pull-nav",
      },
    ],
  },
  {
    name: "Footers",
    slug: "footers",
    components: [
      {
        name: "Footer",
        slug: "footer",
        description:
          "Fully customizable footer: minimal, columns, centered, and mega variants with link groups, social links, newsletter, and accent color system.",
      },
    ],
  },

  {
    name: "Inputs",
    slug: "inputs",
    components: [
      {
        name: "Neon Input",
        slug: "neon-input",
        description:
          "A fully-featured text input with the iconic NeonBlade corner-cut shape, neon focus glow, full color customization, label, hint, error state, prefix/suffix slots, border styles, background opacity, and all standard HTML input types.",
        is_new: false,
      },
      {
        name: "Neon Toggle",
        slug: "neon-toggle",
        description:
          "An accessible switch/toggle with a neon-glowing track, animated thumb slide, spark particle burst on activation, size presets, and full color control. Supports controlled and uncontrolled modes.",
        is_new: false,
      },
      {
        name: "Neon Checkbox",
        slug: "neon-checkbox",
        description:
          "Corner-cut cyberpunk checkbox with neon glow on check, animated SVG checkmark, indeterminate state (dash), size presets, and accessible aria-checked semantics.",
        is_new: false,
      },
      {
        name: "Neon Select",
        slug: "neon-select",
        description:
          "Fully accessible custom dropdown with keyboard navigation (arrows/enter/esc), controlled and uncontrolled modes, neon glow trigger, animated clip-path listbox panel, and disabled option support.",
        is_new: false,
      },
    ],
  },
  {
    name: "Sliders",
    slug: "sliders",
    components: [
      {
        name: "Card Slider",
        slug: "card-slider",
        description:
          "A generic card / image / video slider with touch swipe, arrow navigation, progress indicator (bar, dots, or counter), responsive visible count, auto-play, and full color customization.",
        is_new: false,
      },
    ],
  },

  {
    name: "Cursors",
    slug: "cursors",
    components: [
      {
        name: "Crosshair",
        slug: "crosshair",
        description:
          "Animated crosshair cursor with two counter-rotating partial rings and a center crosshair. Fully customizable colors, sizes, ring thickness, arc gap, speed, and glow.",
        is_new: false,
      },
      {
        name: "Fox Cursor",
        slug: "fox-cursor",
        description:
          "Geometric fox face cursor. Customizable color, size, stroke width, glow, and fill opacity.",
        is_new: false,
      },
      {
        name: "Spotlight Cursor",
        slug: "spotlight-cursor",
        description:
          "Pointer-driven spotlight — a large radial-gradient circle that follows the cursor and illuminates UI components as the beam reaches them. Customize color, radius, intensity, fade, blend mode, follow smoothing, and target lighting.",
        is_new: true,
        demo: "/demo/spotlight-cursor",
      },
    ],
  },
  {
    name: "Tables",
    slug: "tables",
    components: [
      {
        name: "Neon Table",
        slug: "neon-table",
        description:
          "Sortable, paginated data table with neon scan-line row hover, corner accent marks, animated sort indicators, custom cell renderers, striped rows, and cyberpunk pagination controls.",
        is_new: false,
      },
    ],
  },

  {
    name: "Charts",
    slug: "charts",
    components: [
      {
        name: "Neon Line Chart",
        slug: "neon-line-chart",
        description:
          "Recharts-powered line/area chart with neon glow strokes, gradient area fills, multi-series support, and a corner-cut tooltip.",
        is_new: false,
      },
      {
        name: "Neon Bar Chart",
        slug: "neon-bar-chart",
        description:
          "Recharts-powered bar chart with top-rounded neon bars, custom glow drop-shadow, multi-color mode, multi-series support, and horizontal layout.",
        is_new: false,
      },
      {
        name: "Neon Donut Chart",
        slug: "neon-donut-chart",
        description:
          "Recharts-powered donut/ring chart with per-segment neon glow, interactive center label, hover dimming, auto color palette, and a custom legend.",
        is_new: false,
      },
      {
        name: "Neon Sparkline",
        slug: "neon-sparkline",
        description:
          "Inline mini sparkline for embedding in KPI cards and stat widgets. Neon glow stroke, gradient fill, and a minimal tooltip.",
        is_new: false,
      },
      {
        name: "Stat Card",
        slug: "stat-card",
        description:
          "Dashboard KPI metric card with neon corner accents, scan-line hover, large value display, trend arrow with color coding, and an embedded NeonSparkline.",
        is_new: false,
      },
    ],
  },
];
