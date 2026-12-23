import type { PropDefinition } from "./types";
import neonLineChartProps from "./components/neon-line-chart/props";
import neonBarChartProps from "./components/neon-bar-chart/props";
import neonDonutChartProps from "./components/neon-donut-chart/props";
import neonSparklineProps from "./components/neon-sparkline/props";
import statCardProps from "./components/stat-card/props";
import datalinesProps from "./components/datalines-with-grid/props";
import asciiRainProps from "./components/ascii-rain/props";
import borderBeamProps from "./components/border-beam-corner-cut-card/props";
import accentFrameProps from "./components/accent-frame/props";
import glitchTextProps from "./components/glitch-text/props";
import cornerCutButtonProps from "./components/corner-cut-button/props";
import lightningButtonProps from "./components/lightning-button/props";
import neonGlowProps from "./components/neon-glow-corner-cut-card/props";
import badgeProps from "./components/badge/props";
import navbarProps from "./components/navbar/props";
import pullNavProps from "./components/pull-nav/props";
import footerProps from "./components/footer/props";
import timelineProps from "./components/timeline/props";
import neonGlowTextProps from "./components/neon-glow/props";
import glyphCityProps from "./components/glyph-city/props";
import cyberCircuitProps from "./components/cyber-circuit/props";
import neonInputProps from "./components/neon-input/props";
import hexagonsProps from "./components/hexagons/props";
import cardSliderProps from "./components/card-slider/props";
import notchCardProps from "./components/notch-card/props";
import crosshairProps from "./components/crosshair/props";
import outlineTextProps from "./components/outline-text/props";
import pluviophileProps from "./components/pluviophile/props";
import holographicTerrainProps from "./components/holographic-terrain/props";
import neonTideProps from "./components/neon-tide/props";
import neonModalProps from "./components/modal/props";
import neonTableProps from "./components/neon-table/props";
import progressBarProps from "./components/progress-bar/props";
import arrowLoaderProps from "./components/arrow-loader/props";
import circularProgressProps from "./components/circular-progress/props";
import neonToggleProps from "./components/neon-toggle/props";
import neonCheckboxProps from "./components/neon-checkbox/props";
import neonSelectProps from "./components/neon-select/props";
import foxCursor from "./components/fox-cursor/props";
import spotlightCursorProps from "./components/spotlight-cursor/props";
import rainLoaderProps from "./components/rain-loader/props";
import turbineLoaderProps from "./components/turbine-loader/props";
import gridFloorProps from "./components/grid-floor/props";
import gridSceneProps from "./components/grid-scene/props";
import voidVortexProps from "./components/void-vortex/props";
import neonCascadeProps from "./components/neon-cascade/props";
import galaxySwirlProps from "./components/galaxy-swirl/props";
const propsMap: Record<string, PropDefinition[]> = {
  "datalines-with-grid": datalinesProps,
  "ascii-rain": asciiRainProps,
  "border-beam-corner-cut-card": borderBeamProps,
  "accent-frame": accentFrameProps,
  "glitch-text": glitchTextProps,
  "corner-cut-button": cornerCutButtonProps,
  "lightning-button": lightningButtonProps,
  "neon-glow-corner-cut-card": neonGlowProps,
  badge: badgeProps,
  navbar: navbarProps,
  "pull-nav": pullNavProps,
  footer: footerProps,
  timeline: timelineProps,
  "neon-glow": neonGlowTextProps,
  "glyph-city": glyphCityProps,
  "cyber-circuit": cyberCircuitProps,
  "neon-input": neonInputProps,
  hexagons: hexagonsProps,
  "card-slider": cardSliderProps,
  "notch-card": notchCardProps,
  crosshair: crosshairProps,
  "outline-text": outlineTextProps,
  pluviophile: pluviophileProps,
  "holographic-terrain": holographicTerrainProps,
  "neon-tide": neonTideProps,
  "neon-modal": neonModalProps,
  "neon-line-chart": neonLineChartProps,
  "neon-bar-chart": neonBarChartProps,
  "neon-donut-chart": neonDonutChartProps,
  "neon-sparkline": neonSparklineProps,
  "stat-card": statCardProps,
  "neon-table": neonTableProps,
  "progress-bar": progressBarProps,
  "arrow-loader": arrowLoaderProps,
  "circular-progress": circularProgressProps,
  "neon-toggle": neonToggleProps,
  "neon-checkbox": neonCheckboxProps,
  "neon-select": neonSelectProps,
  "fox-cursor": foxCursor,
  "spotlight-cursor": spotlightCursorProps,
  "rain-loader": rainLoaderProps,
  "turbine-loader": turbineLoaderProps,
  "grid-floor": gridFloorProps,
  "grid-scene": gridSceneProps,
  "void-vortex": voidVortexProps,
  "neon-cascade": neonCascadeProps,
  "galaxy-swirl": galaxySwirlProps,
};

export default propsMap;
