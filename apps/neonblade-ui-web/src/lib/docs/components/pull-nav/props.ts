import type { PropDefinition } from "../../types";

const props: PropDefinition[] = [
  {
    name: "items",
    type: "PullNavItem[]",
    default: "[]",
    description:
      "Menu entries stacked top to bottom. Each item supports label, href, icon, badge, active and onClick.",
  },
  {
    name: "color",
    type: '"cyan" | "pink" | "green" | string',
    default: '"cyan"',
    description:
      "Accent used for the puller outline, dash handle, dividers, icon glow and hover states. Preset name or any CSS color.",
  },
  {
    name: "bgColor",
    type: "string",
    default: '"rgba(5, 7, 14, 0.92)"',
    description:
      "Background of the puller tab and menu sheet. Ignored when transparent is set.",
  },
  {
    name: "transparent",
    type: "boolean",
    default: "false",
    description:
      "Render the puller and menu with a transparent background so page content shows through. Borders, glow and the menu backdrop blur remain. Overrides bgColor.",
  },
  {
    name: "textColor",
    type: "string",
    default: '"#dfefff"',
    description: "Menu item text color.",
  },
  {
    name: "iconColor",
    type: "string",
    default: "accent color",
    description:
      "Default color for menu item icons, including their glow. Individual items can override it with iconColor.",
  },
  {
    name: "borderColor",
    type: "string",
    default: "accent @ 32%",
    description:
      "Border color for the panel sides and the divider between menu items.",
  },
  {
    name: "glowIntensity",
    type: '"none" | "low" | "medium" | "high"',
    default: '"medium"',
    description:
      "Neon glow strength on the puller outline and the dropdown edges.",
  },
  {
    name: "width",
    type: "number",
    default: "360",
    description:
      "Maximum width of the puller and dropdown in px. On narrow screens it shrinks automatically to fit the viewport with a small gutter.",
  },
  {
    name: "brand",
    type: "ReactNode",
    description:
      "Optional brand content (logo + site name) shown on the puller above the dash handle. Replaces the siteName/logo shortcut when provided.",
  },
  {
    name: "siteName",
    type: "string",
    description:
      "Convenience site name rendered on the puller above the dash. Optional — omit it to show only `logo`, e.g. when the logo image already contains the wordmark. Ignored when `brand` is provided.",
  },
  {
    name: "logo",
    type: "ReactNode",
    description:
      "Convenience logo or mark rendered before `siteName`. Can be a single combined image that already includes the site name; omit `siteName` and only the logo is shown. Ignored when `brand` is provided.",
  },
  {
    name: "brandHeight",
    type: "number",
    default: "26",
    description:
      "Height reserved for the brand row content in px. The puller grows by this amount plus brandPaddingTop so the brand sits above the dash.",
  },
  {
    name: "brandPaddingTop",
    type: "number",
    default: "10",
    description:
      "Breathing room in px above the brand row, between the screen edge and the site name/logo. Increases the puller height accordingly.",
  },
  {
    name: "pullerHeight",
    type: "number",
    default: "46",
    description:
      "Height of the puller tab in px, excluding the optional brand row — the part hanging from the screen edge when closed.",
  },
  {
    name: "itemHeight",
    type: "number",
    default: "54",
    description: "Height of each menu row in px.",
  },
  {
    name: "cornerSize",
    type: "number",
    default: "18",
    description:
      "Size of the puller's diagonal corner cuts. Closed, the tab tapers from the top edge (clamped to half the puller width); open, the cuts form the panel's bottom corners (clamped to the puller tab's height). Set 0 for a flat tab.",
  },
  {
    name: "dashColor",
    type: "string",
    default: "accent color",
    description: "Color of the decorative dash handle.",
  },
  {
    name: "dashWidth",
    type: "number",
    default: "52",
    description:
      "Width of the dash handle in px. It stretches 40% on hover/open.",
  },
  {
    name: "showDash",
    type: "boolean",
    default: "true",
    description: "Show the decorative dash handle.",
  },
  {
    name: "dashPulse",
    type: "boolean",
    default: "true",
    description:
      "Pulse the dash while the menu is closed to signal that it can be pulled.",
  },
  {
    name: "animation",
    type: '"smooth" | "spring" | "snap"',
    default: '"smooth"',
    description:
      "Motion style for the pull-down: soft deceleration, slight overshoot, or a fast mechanical snap.",
  },
  {
    name: "duration",
    type: "number",
    default: "420",
    description: "Open transition duration in ms.",
  },
  {
    name: "closeDuration",
    type: "number",
    default: "300",
    description: "Close transition duration in ms.",
  },
  {
    name: "trigger",
    type: '"hover" | "click"',
    default: '"hover"',
    description:
      "Open on pointer hover or on click/tap. Clicking the puller always toggles, so touch devices work in either mode.",
  },
  {
    name: "position",
    type: '"fixed" | "absolute"',
    default: '"fixed"',
    description:
      'Attach to the viewport, or to a positioned parent when embedding the nav (e.g. `position="absolute"` inside a `relative` container).',
  },
  {
    name: "defaultOpen",
    type: "boolean",
    default: "false",
    description: "Render already open on first paint.",
  },
  {
    name: "zIndex",
    type: "number",
    default: "60",
    description: "Stacking order of the whole puller.",
  },
  {
    name: "onOpenChange",
    type: "(open: boolean) => void",
    description: "Fires whenever the menu opens or closes.",
  },
  {
    name: "onItemClick",
    type: "(item: PullNavItem, index: number) => void",
    description: "Fires when a menu item is activated, before the menu closes.",
  },
  {
    name: "ariaLabel",
    type: "string",
    default: '"Pull navigation"',
    description: "Accessible label for the navigation landmark.",
  },
  {
    name: "className",
    type: "string",
    description: "Extra classes applied to the root element.",
  },
];

export default props;
