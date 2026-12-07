import type { PropDefinition } from "../../types";

const props: PropDefinition[] = [
  {
    name: "coreColor",
    type: "string",
    default: '"#fff3cf"',
    description: "Core / bulge colour at the galactic centre (hex, rgb or hsl).",
  },
  {
    name: "armColor",
    type: "string",
    default: '"#7dd3ff"',
    description: "Spiral arm colour toward the galaxy's outer edge.",
  },
  {
    name: "accentColor",
    type: "string",
    default: '"#d59bff"',
    description:
      "Secondary colour sprinkled through the arms for nebula-like star-forming regions.",
  },
  {
    name: "bgColor",
    type: "string",
    default: '"#010106"',
    description: "Scene background colour (hex, rgb or hsl).",
  },
  {
    name: "particleCount",
    type: "number",
    default: "6000",
    description: "Total number of galaxy particles (clamped 500–12000).",
  },
  {
    name: "armCount",
    type: "number",
    default: "4",
    description: "Number of spiral arms (clamped 2–8).",
  },
  {
    name: "spiralTwist",
    type: "number",
    default: "2.6",
    description: "How many turns the spiral winds through from core to edge.",
  },
  {
    name: "galaxyRadius",
    type: "number",
    default: "14",
    description: "Outer radius of the galaxy disk in world units.",
  },
  {
    name: "coreRadius",
    type: "number",
    default: "2.5",
    description: "Radius of the bright central bulge in world units.",
  },
  {
    name: "armSpread",
    type: "number",
    default: "0.4",
    description: "Fuzziness / scatter of particles around the idealized arm curve.",
  },
  {
    name: "diskDepth",
    type: "number",
    default: "0.6",
    description: "Vertical thickness of the disk — 0 is perfectly flat.",
  },
  {
    name: "tilt",
    type: "number",
    default: "35",
    description: "Camera elevation angle in degrees (0 = edge-on, 90 = top-down).",
  },
  {
    name: "cameraDistance",
    type: "number",
    default: "22",
    description: "Camera distance from the galaxy centre in world units.",
  },
  {
    name: "rotationSpeed",
    type: "number",
    default: "1",
    description:
      "Overall rotation speed. The whole galaxy spins as one rigid body, so the spiral arms keep their shape and never wind up over time.",
  },
  {
    name: "twinkle",
    type: "boolean",
    default: "true",
    description: "Twinkle individual stars' brightness over time.",
  },
  {
    name: "twinkleSpeed",
    type: "number",
    default: "1",
    description: "Twinkle animation speed.",
  },
  {
    name: "fieldStars",
    type: "boolean",
    default: "true",
    description: "Render a sparse background starfield for depth.",
  },
  {
    name: "fieldStarCount",
    type: "number",
    default: "900",
    description: "Number of background field stars (clamped 0–3000).",
  },
  {
    name: "showCore",
    type: "boolean",
    default: "true",
    description: "Show the glowing core sprite at the galactic centre.",
  },
  {
    name: "autoRotate",
    type: "boolean",
    default: "true",
    description: "Slowly orbit the camera around the galaxy for a cinematic feel.",
  },
  {
    name: "autoRotateSpeed",
    type: "number",
    default: "0.05",
    description: "Auto-rotate speed.",
  },
  {
    name: "parallax",
    type: "boolean",
    default: "true",
    description: "Subtle pointer-driven camera parallax.",
  },
  {
    name: "parallaxStrength",
    type: "number",
    default: "1",
    description: "Parallax travel in world units.",
  },
  {
    name: "opacity",
    type: "number",
    default: "100",
    description: "Overall scene opacity (0–100).",
  },
  {
    name: "glow",
    type: "number",
    default: "1.4",
    description:
      "Glow intensity for every particle — brightens their color and grows the soft halo sprite size so bright hues read as luminous instead of flat. 0 dims them to tight pinpricks; higher values bloom and wash out.",
  },
  {
    name: "className",
    type: "string",
    default: "undefined",
    description: "Extra class names applied to the wrapper div.",
  },
];

export default props;
