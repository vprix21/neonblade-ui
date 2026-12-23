import type { PropDefinition } from "../../types";

const props: PropDefinition[] = [
  {
    name: "color",
    type: '"cyan" | "pink" | "green" | string',
    default: '"cyan"',
    description:
      'Spotlight and target-light color. Use a preset name or any CSS color value (e.g. "#ff4400", "rgba(0, 243, 255, 0.6)").',
  },
  {
    name: "radius",
    type: "number",
    default: "620",
    description:
      "Radius of the spotlight circle in pixels, like the 620px in radial-gradient(620px circle at ..., ...). The visible reach is radius * fade / 100.",
  },
  {
    name: "intensity",
    type: "number",
    default: "0.3",
    description:
      "Peak opacity of the spotlight at its center (0–1). This is the alpha of the gradient's starting color.",
  },
  {
    name: "fade",
    type: "number",
    default: "68",
    description:
      "Percentage of radius at which the gradient becomes transparent (1–100), matching `transparent 68%` in a CSS radial-gradient. Targets are lit within this visible reach.",
  },
  {
    name: "blendMode",
    type: '"normal" | "screen" | "plus-lighter" | "lighten" | "color-dodge" | "overlay" | "hard-light" | "soft-light" | "multiply"',
    default: '"screen"',
    description:
      "CSS mix-blend-mode for the whole spotlight layer. screen / plus-lighter brighten dark interfaces; normal works best on light layouts.",
  },
  {
    name: "smoothing",
    type: "number",
    default: "0.12",
    description:
      "Spotlight follow lag (0–0.95). 0 locks the beam to the pointer; higher values let it drift behind. Automatically 0 when prefers-reduced-motion is set.",
  },
  {
    name: "targetSelector",
    type: "string",
    default: '"[data-spotlight-target]"',
    description:
      "CSS selector for the UI components that light up inside the spotlight. Add data-spotlight-target to any card, button, or section, or pass your own selector.",
  },
  {
    name: "targetIntensity",
    type: "number",
    default: "1",
    description:
      "Brightness multiplier for target spotlights and rims (0–1+). Targets still receive CSS variables when set to 0.",
  },
  {
    name: "falloff",
    type: "number",
    default: "1",
    description:
      "How quickly target light falls off with distance: proximity = (1 - distance / visibleReach) ^ falloff. 1 matches the linear spotlight gradient; higher values tighten the hot zone.",
  },
  {
    name: "targetSpotlight",
    type: "boolean",
    default: "true",
    description:
      "Project a color-matched radial spotlight clipped to each target's border radius or clip-path.",
  },
  {
    name: "targetGlow",
    type: "boolean",
    default: "true",
    description:
      "Draw a rim light and soft glow around lit targets.",
  },
  {
    name: "targetGlowSize",
    type: "number",
    default: "28",
    description:
      "Blur / spread in pixels for the target rim light and outer glow.",
  },
  {
    name: "observeTargets",
    type: "boolean",
    default: "true",
    description:
      "Watch the DOM for added or removed targets. When false, targets are refreshed periodically instead.",
  },
  {
    name: "hideNativeCursor",
    type: "boolean",
    default: "false",
    description:
      "Hide the native OS cursor while active (globally, or scoped to containerRef). Off by default so the spotlight behaves like a page light rather than replacing the pointer.",
  },
  {
    name: "disabled",
    type: "boolean",
    default: "false",
    description:
      "Completely disables the spotlight: renders nothing, removes listeners, restores target styles, and leaves the native cursor alone.",
  },
  {
    name: "containerRef",
    type: "React.RefObject<HTMLElement | null>",
    default: "undefined",
    description:
      "Scopes the spotlight to a container: absolute positioning, hidden when the pointer leaves, and targets queried inside it. The container needs position: relative and overflow: hidden, and SpotlightCursor must be rendered inside it.",
  },
  {
    name: "zIndex",
    type: "number",
    default: "99999",
    description: "Stacking order of the spotlight layer.",
  },
  {
    name: "className",
    type: "string",
    default: "undefined",
    description: "Class name applied to the fixed / absolute root layer.",
  },
  {
    name: "style",
    type: "React.CSSProperties",
    default: "undefined",
    description: "Inline styles merged onto the root layer.",
  },
];

export default props;
