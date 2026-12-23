"use client";

import { useRef } from "react";
import {
  SpotlightCursor,
  type SpotlightCursorProps,
} from "../../../components/ui/cursors/SpotlightCursor";

const GRID_BACKGROUND = {
  backgroundImage:
    "linear-gradient(rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.04) 1px, transparent 1px)",
  backgroundSize: "34px 34px",
  maskImage: "radial-gradient(ellipse at center, black 20%, transparent 85%)",
  WebkitMaskImage:
    "radial-gradient(ellipse at center, black 20%, transparent 85%)",
};

const DEFAULT_CARDS = [
  {
    label: "Color",
    value: "cyan",
    note: "Any CSS color works",
  },
  {
    label: "Radius",
    value: "620px",
    note: "Size of the beam",
  },
  {
    label: "Fade",
    value: "68%",
    note: "Where light reaches zero",
  },
];

type Variant = {
  label: string;
  hint: string;
  hex: string;
  light?: boolean;
  cursor: Omit<SpotlightCursorProps, "containerRef">;
};

const VARIANTS: Variant[] = [
  {
    label: "Pink Wide",
    hint: 'color="pink" · radius={820} · fade={76}',
    hex: "#ff00ff",
    cursor: {
      color: "pink",
      radius: 820,
      intensity: 0.32,
      fade: 76,
      targetGlowSize: 36,
      smoothing: 0.18,
    },
  },
  {
    label: "Green Tight",
    hint: 'color="green" · radius={320} · fade={52}',
    hex: "#39ff14",
    cursor: {
      color: "green",
      radius: 320,
      intensity: 0.34,
      fade: 52,
      targetGlowSize: 16,
      smoothing: 0.05,
    },
  },
  {
    label: "Light Theme",
    hint: 'color="#6d28d9" · blendMode="normal"',
    hex: "#6d28d9",
    light: true,
    cursor: {
      color: "#6d28d9",
      radius: 520,
      intensity: 0.3,
      fade: 70,
      blendMode: "normal",
    },
  },
];

function DefaultStage() {
  const panelRef = useRef<HTMLDivElement>(null);

  return (
    <div
      ref={panelRef}
      className="relative w-full select-none overflow-hidden border border-white/10 bg-[#050505]"
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-70"
        style={GRID_BACKGROUND}
      />

      <div className="relative z-10 flex flex-col items-center gap-8 px-5 py-10 text-center sm:px-8 sm:py-12">
        <div className="max-w-lg space-y-2">
          <p className="font-orbitron text-[10px] uppercase tracking-[0.3em] text-white/40">
            Default spotlight
          </p>
          <h3 className="font-orbitron text-lg font-bold uppercase tracking-wider text-white/90 sm:text-xl">
            Move your cursor across the stage
          </h3>
          <p className="text-xs leading-relaxed text-white/40">
            A soft radial beam follows the pointer. Anything marked{" "}
            <code className="font-mono text-white/60">
              data-spotlight-target
            </code>{" "}
            lights up as the beam reaches it.
          </p>
        </div>

        <div className="grid w-full max-w-2xl grid-cols-1 gap-3 sm:grid-cols-3">
          {DEFAULT_CARDS.map((card) => (
            <div
              key={card.label}
              data-spotlight-target
              className="corner-cut border border-white/10 bg-white/[0.03] p-4 text-left"
            >
              <p className="font-orbitron text-[10px] uppercase tracking-[0.24em] text-white/40">
                {card.label}
              </p>
              <p className="mt-2 font-orbitron text-base font-bold text-[#00f3ff]">
                {card.value}
              </p>
              <p className="mt-1.5 text-[11px] leading-snug text-white/40">
                {card.note}
              </p>
            </div>
          ))}
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            data-spotlight-target
            className="corner-cut cursor-pointer border border-[#00f3ff]/40 bg-[#00f3ff]/10 px-4 py-2 font-orbitron text-[10px] uppercase tracking-[0.2em] text-[#00f3ff]"
          >
            Primary action
          </button>
          <button
            type="button"
            data-spotlight-target
            className="corner-cut cursor-pointer border border-white/15 px-4 py-2 font-orbitron text-[10px] uppercase tracking-[0.2em] text-white/60"
          >
            Secondary action
          </button>
        </div>
      </div>

      <SpotlightCursor containerRef={panelRef} />
    </div>
  );
}

function VariantPanel({ variant }: { variant: Variant }) {
  const panelRef = useRef<HTMLDivElement>(null);
  const light = Boolean(variant.light);

  return (
    <div className="flex flex-col gap-2">
      <div
        ref={panelRef}
        className="relative h-52 select-none overflow-hidden border border-white/10"
        style={{ backgroundColor: light ? "#eef0f4" : "#050505" }}
      >
        {!light && (
          <div
            className="pointer-events-none absolute inset-0 opacity-60"
            style={GRID_BACKGROUND}
          />
        )}

        <div className="relative z-10 flex h-full flex-col items-center justify-center gap-4 p-4 text-center">
          <p
            className={`font-orbitron text-[10px] uppercase tracking-[0.24em] ${
              light ? "text-black/35" : "text-white/35"
            }`}
          >
            {variant.label}
          </p>
          <div
            data-spotlight-target
            className={`corner-cut w-full max-w-[220px] border px-4 py-4 ${
              light
                ? "border-black/10 bg-white/60"
                : "border-white/10 bg-white/[0.03]"
            }`}
          >
            <p
              className="font-orbitron text-sm font-bold"
              style={{ color: variant.hex }}
            >
              Hover this card
            </p>
            <p
              className={`mt-1.5 text-[11px] leading-snug ${
                light ? "text-black/45" : "text-white/40"
              }`}
            >
              Sweep the beam across the panel
            </p>
          </div>
        </div>

        <SpotlightCursor containerRef={panelRef} {...variant.cursor} />
      </div>

      <div className="flex flex-wrap items-baseline justify-between gap-x-2 gap-y-1">
        <span
          className="font-orbitron text-[10px] uppercase tracking-[0.2em]"
          style={{ color: variant.hex }}
        >
          {variant.label}
        </span>
        <span className="font-mono text-[10px] text-white/35">
          {variant.hint}
        </span>
      </div>
    </div>
  );
}

export default function SpotlightCursorDemo() {
  return (
    <div className="flex w-full flex-col gap-10">
      {/* ── Default ── */}
      <div className="space-y-3">
        <p className="text-xs font-orbitron uppercase tracking-widest text-white/65">
          Default — cyan · radius 620 · fade 68%
        </p>
        <DefaultStage />
      </div>

      {/* ── Variants ── */}
      <div className="space-y-3">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <p className="text-xs font-orbitron uppercase tracking-widest text-white/65">
            Color · radius · fade · blend mode
          </p>
          <p className="text-[11px] text-white/30">
            Move the cursor inside each panel.
          </p>
        </div>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {VARIANTS.map((variant) => (
            <VariantPanel key={variant.label} variant={variant} />
          ))}
        </div>
      </div>
    </div>
  );
}
