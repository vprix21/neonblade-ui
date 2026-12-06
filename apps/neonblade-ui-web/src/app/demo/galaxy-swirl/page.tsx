"use client";

import React, { useState } from "react";
import Link from "next/link";
import { GalaxySwirl } from "../../../lib/components/ui/backgrounds/GalaxySwirl";
import { CornerCutButton } from "../../../lib/components/ui/buttons/CornerCutButton";
import { CopyPropsButton } from "../../../components/CopyPropsButton";
import { buildDemoCode } from "../../../lib/demo-code";

/* ── types ──────────────────────────────────────────────────────────────── */
interface Controls {
  label: string;
  coreColor: string;
  armColor: string;
  accentColor: string;
  bgColor: string;
  particleCount: number;
  armCount: number;
  spiralTwist: number;
  galaxyRadius: number;
  coreRadius: number;
  armSpread: number;
  diskDepth: number;
  tilt: number;
  cameraDistance: number;
  rotationSpeed: number;
  twinkle: boolean;
  twinkleSpeed: number;
  fieldStars: boolean;
  fieldStarCount: number;
  showCore: boolean;
  autoRotate: boolean;
  autoRotateSpeed: number;
  parallax: boolean;
  parallaxStrength: number;
  opacity: number;
  glow: number;
}

/* ── presets ─────────────────────────────────────────────────────────────── */
const PRESETS: Controls[] = [
  {
    label: "MILKY CYAN",
    coreColor: "#fff3cf",
    armColor: "#7dd3ff",
    accentColor: "#d59bff",
    bgColor: "#010106",
    particleCount: 6000,
    armCount: 4,
    spiralTwist: 2.6,
    galaxyRadius: 14,
    coreRadius: 2.5,
    armSpread: 0.4,
    diskDepth: 0.6,
    tilt: 35,
    cameraDistance: 22,
    rotationSpeed: 1,
    twinkle: true,
    twinkleSpeed: 1,
    fieldStars: true,
    fieldStarCount: 900,
    showCore: true,
    autoRotate: true,
    autoRotateSpeed: 0.05,
    parallax: true,
    parallaxStrength: 1,
    opacity: 100,
    glow: 1.4,
  },
  {
    label: "MAGENTA NOVA",
    coreColor: "#fff0ff",
    armColor: "#ff6ad5",
    accentColor: "#7a5cff",
    bgColor: "#07020a",
    particleCount: 7000,
    armCount: 3,
    spiralTwist: 3.2,
    galaxyRadius: 15,
    coreRadius: 2.2,
    armSpread: 0.5,
    diskDepth: 0.5,
    tilt: 42,
    cameraDistance: 24,
    rotationSpeed: 1.3,
    twinkle: true,
    twinkleSpeed: 1.4,
    fieldStars: true,
    fieldStarCount: 1100,
    showCore: true,
    autoRotate: true,
    autoRotateSpeed: 0.08,
    parallax: true,
    parallaxStrength: 1.2,
    opacity: 100,
    glow: 1.8,
  },
  {
    label: "TOXIC SPIRAL",
    coreColor: "#eaffc2",
    armColor: "#39ff14",
    accentColor: "#00ffaa",
    bgColor: "#020a04",
    particleCount: 6500,
    armCount: 5,
    spiralTwist: 2.2,
    galaxyRadius: 13,
    coreRadius: 2,
    armSpread: 0.3,
    diskDepth: 0.4,
    tilt: 30,
    cameraDistance: 20,
    rotationSpeed: 1.2,
    twinkle: true,
    twinkleSpeed: 0.8,
    fieldStars: true,
    fieldStarCount: 700,
    showCore: true,
    autoRotate: true,
    autoRotateSpeed: 0.06,
    parallax: true,
    parallaxStrength: 1,
    opacity: 100,
    glow: 1.6,
  },
  {
    label: "DEEP FIELD",
    coreColor: "#ffe9d6",
    armColor: "#5c8bff",
    accentColor: "#ff9bd2",
    bgColor: "#000004",
    particleCount: 9000,
    armCount: 4,
    spiralTwist: 2.8,
    galaxyRadius: 17,
    coreRadius: 3,
    armSpread: 0.45,
    diskDepth: 0.7,
    tilt: 55,
    cameraDistance: 28,
    rotationSpeed: 0.7,
    twinkle: true,
    twinkleSpeed: 0.9,
    fieldStars: true,
    fieldStarCount: 2200,
    showCore: true,
    autoRotate: true,
    autoRotateSpeed: 0.03,
    parallax: true,
    parallaxStrength: 1.6,
    opacity: 100,
    glow: 1.2,
  },
  {
    label: "STILL CORE",
    coreColor: "#fff3cf",
    armColor: "#7dd3ff",
    accentColor: "#d59bff",
    bgColor: "#010106",
    particleCount: 5000,
    armCount: 4,
    spiralTwist: 2.6,
    galaxyRadius: 14,
    coreRadius: 2.5,
    armSpread: 0.4,
    diskDepth: 0.6,
    tilt: 35,
    cameraDistance: 22,
    rotationSpeed: 0,
    twinkle: false,
    twinkleSpeed: 1,
    fieldStars: false,
    fieldStarCount: 900,
    showCore: true,
    autoRotate: false,
    autoRotateSpeed: 0.05,
    parallax: true,
    parallaxStrength: 1,
    opacity: 100,
    glow: 2.2,
  },
];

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

/* ── page ───────────────────────────────────────────────────────────────── */
export default function GalaxySwirlDemo() {
  const [ctrl, setCtrl] = useState<Controls>(PRESETS[0]);
  const [panelOpen, setPanelOpen] = useState(true);

  const set = <K extends keyof Controls>(key: K, val: Controls[K]) =>
    setCtrl((c) => ({ ...c, [key]: val }));

  const accent = ctrl.armColor;

  const code = buildDemoCode("GalaxySwirl", {
    coreColor: ctrl.coreColor,
    armColor: ctrl.armColor,
    accentColor: ctrl.accentColor,
    bgColor: ctrl.bgColor,
    particleCount: ctrl.particleCount,
    armCount: ctrl.armCount,
    spiralTwist: ctrl.spiralTwist,
    galaxyRadius: ctrl.galaxyRadius,
    coreRadius: ctrl.coreRadius,
    armSpread: ctrl.armSpread,
    diskDepth: ctrl.diskDepth,
    tilt: ctrl.tilt,
    cameraDistance: ctrl.cameraDistance,
    rotationSpeed: ctrl.rotationSpeed,
    twinkle: ctrl.twinkle,
    twinkleSpeed: ctrl.twinkleSpeed,
    fieldStars: ctrl.fieldStars,
    fieldStarCount: ctrl.fieldStarCount,
    showCore: ctrl.showCore,
    autoRotate: ctrl.autoRotate,
    autoRotateSpeed: ctrl.autoRotateSpeed,
    parallax: ctrl.parallax,
    parallaxStrength: ctrl.parallaxStrength,
    opacity: ctrl.opacity,
    glow: ctrl.glow,
  });

  return (
    <div className="min-h-screen bg-[#010106] text-white font-orbitron overflow-x-hidden">
      {/* ── Hero / live preview ─────────────────────────────────────────── */}
      <section className="relative flex flex-col items-center justify-center min-h-screen px-6 gap-8 overflow-hidden select-none">
        <GalaxySwirl
          coreColor={ctrl.coreColor}
          armColor={ctrl.armColor}
          accentColor={ctrl.accentColor}
          bgColor={ctrl.bgColor}
          particleCount={ctrl.particleCount}
          armCount={ctrl.armCount}
          spiralTwist={ctrl.spiralTwist}
          galaxyRadius={ctrl.galaxyRadius}
          coreRadius={ctrl.coreRadius}
          armSpread={ctrl.armSpread}
          diskDepth={ctrl.diskDepth}
          tilt={ctrl.tilt}
          cameraDistance={ctrl.cameraDistance}
          rotationSpeed={ctrl.rotationSpeed}
          twinkle={ctrl.twinkle}
          twinkleSpeed={ctrl.twinkleSpeed}
          fieldStars={ctrl.fieldStars}
          fieldStarCount={ctrl.fieldStarCount}
          showCore={ctrl.showCore}
          autoRotate={ctrl.autoRotate}
          autoRotateSpeed={ctrl.autoRotateSpeed}
          parallax={ctrl.parallax}
          parallaxStrength={ctrl.parallaxStrength}
          opacity={ctrl.opacity}
          glow={ctrl.glow}
        />

        {/* back button */}
        <div className="absolute top-[100px] left-6 z-20">
          <Link href="/components/backgrounds/galaxy-swirl">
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

        {/* heading */}
        <div className="relative z-10 flex flex-col items-center gap-6 text-center pointer-events-none">
          <h1
            className="font-black uppercase leading-none tracking-tight"
            style={{
              fontSize: "clamp(2.5rem, 9vw, 7.5rem)",
              color: "#ffffff",
              textShadow: `0 0 20px ${accent}cc, 0 0 50px ${ctrl.accentColor}88, 0 0 90px ${ctrl.coreColor}44`,
            }}
          >
            GALAXY
            <br />
            SWIRL
          </h1>
          <p className="text-[10px] tracking-[0.4em] uppercase text-white/50">
            Particles · spiral arms · drifting through deep space
          </p>
        </div>

        {/* ── Live Controls Panel ─────────────────────────────────────────── */}
        <div
          className="absolute top-[100px] right-6 z-20 w-64 transition-all duration-300"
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
              background: "#010106cc",
            }}
            title={panelOpen ? "Hide controls" : "Show controls"}
          >
            {panelOpen ? "›" : "‹"}
          </button>

          {/* panel body */}
          <div
            className="flex flex-col gap-4 p-4 backdrop-blur-md max-h-[80vh] overflow-y-auto"
            style={{
              background: "rgba(1,1,6,0.88)",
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

            {/* colors */}
            <ColorRow
              label="Core Color"
              value={ctrl.coreColor}
              onChange={(v) => set("coreColor", v)}
            />
            <ColorRow
              label="Arm Color"
              value={ctrl.armColor}
              onChange={(v) => set("armColor", v)}
            />
            <ColorRow
              label="Accent Color"
              value={ctrl.accentColor}
              onChange={(v) => set("accentColor", v)}
            />
            <ColorRow
              label="Bg Color"
              value={ctrl.bgColor}
              onChange={(v) => set("bgColor", v)}
            />

            {/* toggles */}
            <ToggleRow
              label="Twinkle"
              value={ctrl.twinkle}
              accentColor={accent}
              onChange={(v) => set("twinkle", v)}
            />
            <ToggleRow
              label="Field Stars"
              value={ctrl.fieldStars}
              accentColor={accent}
              onChange={(v) => set("fieldStars", v)}
            />
            <ToggleRow
              label="Show Core"
              value={ctrl.showCore}
              accentColor={accent}
              onChange={(v) => set("showCore", v)}
            />
            <ToggleRow
              label="Auto Rotate"
              value={ctrl.autoRotate}
              accentColor={accent}
              onChange={(v) => set("autoRotate", v)}
            />
            <ToggleRow
              label="Parallax"
              value={ctrl.parallax}
              accentColor={accent}
              onChange={(v) => set("parallax", v)}
            />

            {/* sliders */}
            <SliderRow
              label="Particle Count"
              value={ctrl.particleCount}
              min={500}
              max={12000}
              step={100}
              display={String(ctrl.particleCount)}
              accentColor={accent}
              onChange={(v) => set("particleCount", v)}
            />
            <SliderRow
              label="Arm Count"
              value={ctrl.armCount}
              min={2}
              max={8}
              step={1}
              display={String(ctrl.armCount)}
              accentColor={accent}
              onChange={(v) => set("armCount", v)}
            />
            <SliderRow
              label="Spiral Twist"
              value={ctrl.spiralTwist}
              min={0.5}
              max={5}
              step={0.1}
              display={ctrl.spiralTwist.toFixed(1)}
              accentColor={accent}
              onChange={(v) => set("spiralTwist", v)}
            />
            <SliderRow
              label="Galaxy Radius"
              value={ctrl.galaxyRadius}
              min={6}
              max={26}
              step={1}
              display={String(ctrl.galaxyRadius)}
              accentColor={accent}
              onChange={(v) => set("galaxyRadius", v)}
            />
            <SliderRow
              label="Core Radius"
              value={ctrl.coreRadius}
              min={0.5}
              max={6}
              step={0.1}
              display={ctrl.coreRadius.toFixed(1)}
              accentColor={accent}
              onChange={(v) => set("coreRadius", v)}
            />
            <SliderRow
              label="Arm Spread"
              value={ctrl.armSpread}
              min={0}
              max={1.5}
              step={0.05}
              display={ctrl.armSpread.toFixed(2)}
              accentColor={accent}
              onChange={(v) => set("armSpread", v)}
            />
            <SliderRow
              label="Disk Depth"
              value={ctrl.diskDepth}
              min={0}
              max={2}
              step={0.05}
              display={ctrl.diskDepth.toFixed(2)}
              accentColor={accent}
              onChange={(v) => set("diskDepth", v)}
            />
            <SliderRow
              label="Tilt"
              value={ctrl.tilt}
              min={0}
              max={85}
              step={1}
              display={`${ctrl.tilt}°`}
              accentColor={accent}
              onChange={(v) => set("tilt", v)}
            />
            <SliderRow
              label="Camera Distance"
              value={ctrl.cameraDistance}
              min={10}
              max={40}
              step={0.5}
              display={ctrl.cameraDistance.toFixed(1)}
              accentColor={accent}
              onChange={(v) => set("cameraDistance", v)}
            />
            <SliderRow
              label="Rotation Speed"
              value={ctrl.rotationSpeed}
              min={0}
              max={3}
              step={0.05}
              display={ctrl.rotationSpeed.toFixed(2)}
              accentColor={accent}
              onChange={(v) => set("rotationSpeed", v)}
            />
            {ctrl.twinkle && (
              <SliderRow
                label="Twinkle Speed"
                value={ctrl.twinkleSpeed}
                min={0}
                max={3}
                step={0.05}
                display={ctrl.twinkleSpeed.toFixed(2)}
                accentColor={accent}
                onChange={(v) => set("twinkleSpeed", v)}
              />
            )}
            {ctrl.fieldStars && (
              <SliderRow
                label="Field Star Count"
                value={ctrl.fieldStarCount}
                min={0}
                max={3000}
                step={50}
                display={String(ctrl.fieldStarCount)}
                accentColor={accent}
                onChange={(v) => set("fieldStarCount", v)}
              />
            )}
            {ctrl.autoRotate && (
              <SliderRow
                label="Auto Rotate Speed"
                value={ctrl.autoRotateSpeed}
                min={0}
                max={0.3}
                step={0.01}
                display={ctrl.autoRotateSpeed.toFixed(2)}
                accentColor={accent}
                onChange={(v) => set("autoRotateSpeed", v)}
              />
            )}
            {ctrl.parallax && (
              <SliderRow
                label="Parallax Strength"
                value={ctrl.parallaxStrength}
                min={0}
                max={4}
                step={0.1}
                display={ctrl.parallaxStrength.toFixed(1)}
                accentColor={accent}
                onChange={(v) => set("parallaxStrength", v)}
              />
            )}
            <SliderRow
              label="Opacity"
              value={ctrl.opacity}
              min={5}
              max={100}
              step={1}
              display={`${ctrl.opacity}%`}
              accentColor={accent}
              onChange={(v) => set("opacity", v)}
            />
            <SliderRow
              label="Glow"
              value={ctrl.glow}
              min={0}
              max={3}
              step={0.1}
              display={ctrl.glow.toFixed(1)}
              accentColor={accent}
              onChange={(v) => set("glow", v)}
            />
          </div>
        </div>
      </section>
    </div>
  );
}
