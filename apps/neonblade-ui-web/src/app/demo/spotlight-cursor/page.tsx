"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  SpotlightCursor,
  type SpotlightCursorBlendMode,
  type SpotlightCursorProps,
} from "../../../lib/components/ui/cursors/SpotlightCursor";
import { CornerCutButton } from "../../../lib/components/ui/buttons/CornerCutButton";
import { CopyPropsButton } from "../../../components/CopyPropsButton";
import { buildDemoCode } from "../../../lib/demo-code";

/* ── types ──────────────────────────────────────────────────────────────── */
interface Controls {
  label: string;
  color: string;
  radius: number;
  intensity: number;
  fade: number;
  blendMode: SpotlightCursorBlendMode;
  smoothing: number;
  targetIntensity: number;
  falloff: number;
  targetSpotlight: boolean;
  targetGlow: boolean;
  targetGlowSize: number;
  hideNativeCursor: boolean;
  disabled: boolean;
}

/* ── presets ─────────────────────────────────────────────────────────────── */
const PRESETS: Controls[] = [
  {
    label: "CYAN DEFAULT",
    color: "#00f3ff",
    radius: 620,
    intensity: 0.3,
    fade: 68,
    blendMode: "screen",
    smoothing: 0.12,
    targetIntensity: 1,
    falloff: 1,
    targetSpotlight: true,
    targetGlow: true,
    targetGlowSize: 28,
    hideNativeCursor: false,
    disabled: false,
  },
  {
    label: "PINK WASH",
    color: "#ff00ff",
    radius: 820,
    intensity: 0.34,
    fade: 78,
    blendMode: "screen",
    smoothing: 0.2,
    targetIntensity: 1,
    falloff: 0.85,
    targetSpotlight: true,
    targetGlow: true,
    targetGlowSize: 40,
    hideNativeCursor: false,
    disabled: false,
  },
  {
    label: "TOXIC BEAM",
    color: "#39ff14",
    radius: 340,
    intensity: 0.34,
    fade: 52,
    blendMode: "screen",
    smoothing: 0.05,
    targetIntensity: 1.1,
    falloff: 1.4,
    targetSpotlight: true,
    targetGlow: true,
    targetGlowSize: 16,
    hideNativeCursor: false,
    disabled: false,
  },
  {
    label: "SOLAR FLARE",
    color: "#ff8a00",
    radius: 700,
    intensity: 0.36,
    fade: 72,
    blendMode: "plus-lighter",
    smoothing: 0.14,
    targetIntensity: 1,
    falloff: 1,
    targetSpotlight: true,
    targetGlow: true,
    targetGlowSize: 32,
    hideNativeCursor: false,
    disabled: false,
  },
];

const BLEND_OPTIONS: SpotlightCursorBlendMode[] = [
  "screen",
  "plus-lighter",
  "lighten",
  "normal",
  "overlay",
  "soft-light",
  "multiply",
];

const HERO_CARDS = [
  {
    index: "01",
    title: "Precision beam",
    description:
      "A single soft radial gradient tracks the pointer with optional follow smoothing.",
  },
  {
    index: "02",
    title: "Target lighting",
    description:
      "Mark any element with data-spotlight-target and it lights up as the beam reaches it.",
  },
  {
    index: "03",
    title: "Full control",
    description:
      "Tune color, radius, intensity, fade and target glow live from the controls panel.",
  },
];

const CUSTOM_TARGET_CSS = `
  .demo-spotlight-custom {
    transition:
      border-color 160ms ease,
      background-color 160ms ease,
      box-shadow 160ms ease;
  }
  .demo-spotlight-custom[data-spotlight-active] {
    border-color: color-mix(in srgb, var(--spotlight-color) 70%, transparent);
    background-color: color-mix(in srgb, var(--spotlight-color) 5%, transparent);
    background-image: radial-gradient(
      circle var(--spotlight-radius) at var(--spotlight-x, 50%) var(--spotlight-y, 50%),
      color-mix(in srgb, var(--spotlight-color) 34%, transparent),
      transparent 68%
    );
    box-shadow:
      0 0 calc(36px * var(--spotlight-proximity, 0)) color-mix(in srgb, var(--spotlight-color) 24%, transparent),
      inset 0 0 calc(30px * var(--spotlight-proximity, 0)) color-mix(in srgb, var(--spotlight-color) 16%, transparent);
  }
  .demo-spotlight-custom[data-spotlight-active] .demo-spotlight-readout {
    color: var(--spotlight-color);
    opacity: calc(0.5 + var(--spotlight-proximity, 0) * 0.5);
  }
`;

/* ── sub-components ─────────────────────────────────────────────────────── */
function SliderRow({
  label,
  value,
  min,
  max,
  step,
  display,
  accentColor,
  onChange,
}: {
  label: string;
  value: number;
  min: number;
  max: number;
  step: number;
  display?: string;
  accentColor: string;
  onChange: (v: number) => void;
}) {
  return (
    <div className="flex flex-col gap-1">
      <div className="flex justify-between items-center">
        <span className="text-[10px] tracking-widest uppercase text-white/75">
          {label}
        </span>
        <span
          className="text-[10px] font-mono tabular-nums"
          style={{ color: accentColor }}
        >
          {display ?? value}
        </span>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(parseFloat(e.target.value))}
        className="w-full h-1 bg-white/20 rounded-full appearance-none cursor-pointer [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-3 [&::-webkit-slider-thumb]:h-3 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-[var(--thumb-color)] [&::-moz-range-thumb]:w-3 [&::-moz-range-thumb]:h-3 [&::-moz-range-thumb]:border-none [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:bg-[var(--thumb-color)]"
        style={{ "--thumb-color": accentColor } as React.CSSProperties}
      />
    </div>
  );
}

function ColorRow({
  label,
  value,
  onChange,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
}) {
  return (
    <div className="flex items-center justify-between gap-3">
      <span className="text-[10px] tracking-widest uppercase text-white/75">
        {label}
      </span>
      <div className="flex items-center gap-2">
        <span className="text-[10px] font-mono text-white/60">{value}</span>
        <input
          type="color"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="w-7 h-7 rounded cursor-pointer border border-white/10 bg-transparent p-0"
        />
      </div>
    </div>
  );
}

function ToggleRow({
  label,
  value,
  accentColor,
  onChange,
}: {
  label: string;
  value: boolean;
  accentColor: string;
  onChange: (v: boolean) => void;
}) {
  return (
    <div className="flex items-center justify-between">
      <span className="text-[10px] tracking-widest uppercase text-white/75">
        {label}
      </span>
      <button
        onClick={() => onChange(!value)}
        className="px-3 py-0.5 text-[9px] tracking-widest uppercase border transition-colors"
        style={
          value
            ? {
                borderColor: accentColor,
                color: accentColor,
                background: `${accentColor}18`,
              }
            : { borderColor: "#ffffff22", color: "#ffffff44" }
        }
      >
        {value ? "ON" : "OFF"}
      </button>
    </div>
  );
}

function OptionRow<T extends string>({
  label,
  value,
  options,
  accentColor,
  onChange,
}: {
  label: string;
  value: T;
  options: T[];
  accentColor: string;
  onChange: (v: T) => void;
}) {
  return (
    <div className="flex flex-col gap-1">
      <span className="text-[10px] tracking-widest uppercase text-white/75">
        {label}
      </span>
      <div className="flex flex-wrap gap-1">
        {options.map((opt) => (
          <button
            key={opt}
            onClick={() => onChange(opt)}
            className="px-2 py-0.5 text-[9px] tracking-widest uppercase border transition-colors"
            style={
              value === opt
                ? {
                    borderColor: accentColor,
                    color: accentColor,
                    background: `${accentColor}18`,
                  }
                : { borderColor: "#ffffff22", color: "#ffffff44" }
            }
          >
            {opt}
          </button>
        ))}
      </div>
    </div>
  );
}

function CustomTargetSection({ accent }: { accent: string }) {
  const panelRef = useRef<HTMLDivElement>(null);

  return (
    <section className="relative z-10 mx-auto w-full max-w-4xl px-6 pb-24">
      <div className="mb-4 flex flex-wrap items-baseline justify-between gap-2">
        <h2 className="font-orbitron text-sm uppercase tracking-widest text-white/70">
          Custom target CSS
        </h2>
        <p className="text-[11px] text-white/35">
          Built-in lighting off · CSS variables only
        </p>
      </div>

      <div
        ref={panelRef}
        className="relative select-none overflow-hidden border border-white/10 bg-[#050505]"
      >
        <style>{CUSTOM_TARGET_CSS}</style>
        <div
          className="pointer-events-none absolute inset-0 opacity-40"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.04) 1px, transparent 1px)",
            backgroundSize: "28px 28px",
          }}
        />
        <div className="relative z-10 flex flex-col gap-6 p-6 sm:flex-row sm:items-center sm:gap-10 sm:p-8">
          <div
            data-spotlight-target
            className="demo-spotlight-custom corner-cut w-full border border-white/10 bg-white/[0.02] p-5 sm:max-w-xs"
          >
            <p className="font-orbitron text-[10px] uppercase tracking-[0.24em] text-white/40">
              Custom target
            </p>
            <p className="demo-spotlight-readout mt-2 font-orbitron text-xl font-bold tracking-tight text-white/70">
              var(--spotlight-proximity)
            </p>
            <p className="mt-2.5 text-xs leading-relaxed text-white/45">
              This card is lit entirely by its own CSS. Pass{" "}
              <code className="font-mono text-white/60">
                targetSpotlight=&#123;false&#125;
              </code>{" "}
              and{" "}
              <code className="font-mono text-white/60">
                targetGlow=&#123;false&#125;
              </code>{" "}
              to paint targets yourself.
            </p>
          </div>

          <div className="min-w-0 flex-1 space-y-3">
            <p className="font-orbitron text-[10px] uppercase tracking-[0.24em] text-white/40">
              Available on [data-spotlight-active]
            </p>
            <div className="flex flex-wrap gap-1.5">
              {[
                "--spotlight-x",
                "--spotlight-y",
                "--spotlight-radius",
                "--spotlight-color",
                "--spotlight-proximity",
              ].map((variable) => (
                <code
                  key={variable}
                  className="border border-white/10 bg-white/[0.03] px-2 py-1 font-mono text-[10px] text-white/55"
                >
                  {variable}
                </code>
              ))}
            </div>
            <p className="max-w-md text-xs leading-relaxed text-white/35">
              The variables follow the live color from the controls panel. The
              card above paints its own radial gradient, border and glow from
              them while the beam is nearby.
            </p>
          </div>
        </div>

        <SpotlightCursor
          containerRef={panelRef}
          color={accent}
          radius={520}
          intensity={0.3}
          fade={68}
          targetSpotlight={false}
          targetGlow={false}
          zIndex={20}
        />
      </div>
    </section>
  );
}

/* ── page ───────────────────────────────────────────────────────────────── */
export default function SpotlightCursorDemo() {
  const stageRef = useRef<HTMLElement>(null);
  const [ctrl, setCtrl] = useState<Controls>(PRESETS[0]);
  const [panelOpen, setPanelOpen] = useState(true);

  const set = <K extends keyof Controls>(key: K, val: Controls[K]) =>
    setCtrl((c) => ({ ...c, [key]: val }));

  // Start with the controls panel collapsed on small screens so the stage is
  // unobstructed when the page first loads.
  useEffect(() => {
    const id = requestAnimationFrame(() => {
      if (window.innerWidth < 1280) setPanelOpen(false);
    });
    return () => cancelAnimationFrame(id);
  }, []);

  const accent = ctrl.color;

  const cursorProps: Omit<SpotlightCursorProps, "containerRef"> = {
    color: ctrl.color,
    radius: ctrl.radius,
    intensity: ctrl.intensity,
    fade: ctrl.fade,
    blendMode: ctrl.blendMode,
    smoothing: ctrl.smoothing,
    targetIntensity: ctrl.targetIntensity,
    falloff: ctrl.falloff,
    targetSpotlight: ctrl.targetSpotlight,
    targetGlow: ctrl.targetGlow,
    targetGlowSize: ctrl.targetGlowSize,
    hideNativeCursor: ctrl.hideNativeCursor,
    disabled: ctrl.disabled,
    zIndex: 20,
  };

  const code = buildDemoCode("SpotlightCursor", {
    color: ctrl.color,
    radius: ctrl.radius,
    intensity: ctrl.intensity,
    fade: ctrl.fade,
    blendMode: ctrl.blendMode,
    smoothing: ctrl.smoothing,
    targetIntensity: ctrl.targetIntensity,
    falloff: ctrl.falloff,
    targetSpotlight: ctrl.targetSpotlight,
    targetGlow: ctrl.targetGlow,
    targetGlowSize: ctrl.targetGlowSize,
    hideNativeCursor: ctrl.hideNativeCursor,
    disabled: ctrl.disabled,
  });

  return (
    <div className="min-h-screen bg-[#050505] text-white font-orbitron overflow-x-hidden">
      {/* ── Hero / live preview ─────────────────────────────────────────── */}
      <section
        ref={stageRef}
        className="relative flex flex-col items-center justify-center min-h-screen px-6 pb-28 pt-36 lg:py-28 gap-8 overflow-hidden select-none"
      >
        <div
          className="pointer-events-none absolute inset-0 opacity-40"
          style={{
            background:
              "radial-gradient(circle at center, rgba(255,255,255,0.05), transparent 60%)",
          }}
        />

        {/* back button */}
        <div className="absolute top-[100px] left-6 z-50">
          <Link href="/components/cursors/spotlight-cursor">
            <CornerCutButton
              size="xs"
              variant="outline"
              color={accent}
              corner="bottom-left"
              cornerSize={10}
              hoverEffect="shift"
              glowIntensity="low"
            >
              ← Back
            </CornerCutButton>
          </Link>
        </div>

        {/* interactive stage */}
        <div className="relative z-10 flex w-full max-w-3xl 2xl:max-w-4xl flex-col items-center gap-8 text-center">
          <div className="space-y-4">
            <p className="text-[10px] tracking-[0.4em] uppercase text-white/45">
              Pointer-driven radial light
            </p>
            <h1
              className="font-black uppercase leading-none tracking-tight"
              style={{
                fontSize: "clamp(2.4rem, 8vw, 6rem)",
                color: "#ffffff",
                textShadow: `0 0 22px ${accent}cc, 0 0 60px ${accent}55`,
              }}
            >
              SPOTLIGHT
              <br />
              CURSOR
            </h1>
            <p className="mx-auto max-w-xl text-sm leading-relaxed text-white/50">
              Move your cursor across the stage. The beam follows the pointer
              and lights up any element marked{" "}
              <code className="font-mono text-white/75">
                data-spotlight-target
              </code>
              .
            </p>
          </div>

          <div className="grid w-full grid-cols-1 gap-4 sm:grid-cols-3">
            {HERO_CARDS.map((card) => (
              <article
                key={card.index}
                data-spotlight-target
                className="corner-cut border border-white/10 bg-white/[0.03] p-5 text-left"
              >
                <span
                  className="font-orbitron text-[10px] uppercase tracking-[0.24em]"
                  style={{ color: accent }}
                >
                  {card.index}
                </span>
                <h2 className="mt-3 font-orbitron text-sm font-semibold uppercase tracking-wider text-white/90">
                  {card.title}
                </h2>
                <p className="mt-2 text-xs leading-relaxed text-white/45">
                  {card.description}
                </p>
              </article>
            ))}
          </div>

          <p className="text-[10px] uppercase tracking-[0.3em] text-white/30">
            Tune every prop in the live controls →
          </p>
        </div>

        <SpotlightCursor containerRef={stageRef} {...cursorProps} />

        {/* ── Live Controls Panel ─────────────────────────────────────────── */}
        <div
          className="absolute top-[100px] right-6 z-50 w-64 max-w-[calc(100vw-3rem)] transition-all duration-300"
          style={{
            transform: panelOpen
              ? "translateX(0)"
              : "translateX(calc(100% + 1.5rem))",
          }}
        >
          {/* toggle tab */}
          <button
            onClick={() => setPanelOpen((v) => !v)}
            className="absolute -left-10 top-0 flex items-center justify-center w-9 h-9 border text-base transition-colors"
            style={{
              borderColor: `${accent}44`,
              color: accent,
              background: "#050505cc",
            }}
            title={panelOpen ? "Hide controls" : "Show controls"}
          >
            {panelOpen ? "›" : "‹"}
          </button>

          {/* panel body */}
          <div
            className="flex flex-col gap-4 p-4 backdrop-blur-md max-h-[calc(100vh-140px)] overflow-y-auto"
            style={{
              background: "rgba(5,5,5,0.88)",
              border: `1px solid ${accent}33`,
              boxShadow: `0 0 24px ${accent}18`,
            }}
          >
            {/* header */}
            <div
              className="flex items-center justify-between gap-2 flex-wrap border-b pb-2"
              style={{ borderColor: `${accent}22` }}
            >
              <span
                className="text-[10px] tracking-widest uppercase"
                style={{ color: accent }}
              >
                Live Controls
              </span>
              <CopyPropsButton code={code} color={accent} />
            </div>

            {/* presets */}
            <div className="flex flex-wrap gap-1">
              {PRESETS.map((p) => (
                <button
                  key={p.label}
                  onClick={() => setCtrl(p)}
                  className="px-2 py-0.5 text-[9px] tracking-widest uppercase border transition-colors"
                  style={
                    ctrl.label === p.label
                      ? {
                          borderColor: accent,
                          color: accent,
                          background: `${accent}18`,
                        }
                      : { borderColor: "#ffffff22", color: "#ffffff44" }
                  }
                >
                  {p.label}
                </button>
              ))}
            </div>

            {/* color */}
            <ColorRow
              label="Color"
              value={ctrl.color}
              onChange={(v) => set("color", v)}
            />

            {/* blend mode */}
            <OptionRow
              label="Blend Mode"
              value={ctrl.blendMode}
              options={BLEND_OPTIONS}
              accentColor={accent}
              onChange={(v) => set("blendMode", v)}
            />

            {/* sliders */}
            <SliderRow
              label="Radius"
              value={ctrl.radius}
              min={160}
              max={1200}
              step={20}
              display={`${ctrl.radius}px`}
              accentColor={accent}
              onChange={(v) => set("radius", v)}
            />
            <SliderRow
              label="Intensity"
              value={ctrl.intensity}
              min={0.05}
              max={0.8}
              step={0.01}
              display={`${Math.round(ctrl.intensity * 100)}%`}
              accentColor={accent}
              onChange={(v) => set("intensity", v)}
            />
            <SliderRow
              label="Fade"
              value={ctrl.fade}
              min={30}
              max={100}
              step={1}
              display={`${ctrl.fade}%`}
              accentColor={accent}
              onChange={(v) => set("fade", v)}
            />
            <SliderRow
              label="Smoothing"
              value={ctrl.smoothing}
              min={0}
              max={0.9}
              step={0.01}
              display={ctrl.smoothing.toFixed(2)}
              accentColor={accent}
              onChange={(v) => set("smoothing", v)}
            />
            <SliderRow
              label="Target Intensity"
              value={ctrl.targetIntensity}
              min={0}
              max={2}
              step={0.05}
              display={ctrl.targetIntensity.toFixed(2)}
              accentColor={accent}
              onChange={(v) => set("targetIntensity", v)}
            />
            <SliderRow
              label="Falloff"
              value={ctrl.falloff}
              min={0.2}
              max={3}
              step={0.1}
              display={ctrl.falloff.toFixed(1)}
              accentColor={accent}
              onChange={(v) => set("falloff", v)}
            />

            {/* target toggles */}
            <ToggleRow
              label="Target Spotlight"
              value={ctrl.targetSpotlight}
              accentColor={accent}
              onChange={(v) => set("targetSpotlight", v)}
            />
            <ToggleRow
              label="Target Glow"
              value={ctrl.targetGlow}
              accentColor={accent}
              onChange={(v) => set("targetGlow", v)}
            />
            {ctrl.targetGlow && (
              <SliderRow
                label="Target Glow Size"
                value={ctrl.targetGlowSize}
                min={0}
                max={80}
                step={2}
                display={`${ctrl.targetGlowSize}px`}
                accentColor={accent}
                onChange={(v) => set("targetGlowSize", v)}
              />
            )}

            {/* misc toggles */}
            <ToggleRow
              label="Hide Native Cursor"
              value={ctrl.hideNativeCursor}
              accentColor={accent}
              onChange={(v) => set("hideNativeCursor", v)}
            />
            <ToggleRow
              label="Disabled"
              value={ctrl.disabled}
              accentColor={accent}
              onChange={(v) => set("disabled", v)}
            />
          </div>
        </div>
      </section>

      <CustomTargetSection accent={accent} />
    </div>
  );
}
