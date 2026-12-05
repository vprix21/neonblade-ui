"use client";

import React, { useState } from "react";
import Link from "next/link";
import { FileText, Home, Layers, Mail, Sparkles, Zap } from "lucide-react";
import {
  PullNav,
  type PullNavAnimation,
  type PullNavGlow,
  type PullNavItem,
  type PullNavTrigger,
} from "../../../lib/components/ui/navbars/PullNav";
import { CornerCutButton } from "../../../lib/components/ui/buttons/CornerCutButton";
import { CopyPropsButton } from "../../../components/CopyPropsButton";

/* ── types ──────────────────────────────────────────────────────────────── */
interface Controls {
  label: string;
  color: string;
  bgColor: string;
  transparent: boolean;
  textColor: string;
  iconColor: string;
  glowIntensity: PullNavGlow;
  width: number;
  pullerHeight: number;
  brandHeight: number;
  brandPaddingTop: number;
  itemHeight: number;
  cornerSize: number;
  dashWidth: number;
  showDash: boolean;
  dashPulse: boolean;
  animation: PullNavAnimation;
  duration: number;
  closeDuration: number;
  trigger: PullNavTrigger;
  showBrand: boolean;
  showLogo: boolean;
  showName: boolean;
  siteName: string;
}

/* ── presets ─────────────────────────────────────────────────────────────── */
const PRESETS: Controls[] = [
  {
    label: "CYAN COMMAND",
    color: "#00f3ff",
    bgColor: "#05070e",
    transparent: false,
    textColor: "#dfefff",
    iconColor: "#00f3ff",
    glowIntensity: "medium",
    width: 360,
    pullerHeight: 20,
    brandHeight: 26,
    brandPaddingTop: 10,
    itemHeight: 54,
    cornerSize: 30,
    dashWidth: 52,
    showDash: true,
    dashPulse: true,
    animation: "smooth",
    duration: 420,
    closeDuration: 300,
    trigger: "hover",
    showBrand: true,
    showLogo: true,
    showName: true,
    siteName: "NeonBlade",
  },
  {
    label: "PINK SIGNAL",
    color: "#ff00ff",
    bgColor: "#100414",
    transparent: false,
    textColor: "#ffe6ff",
    iconColor: "#ff00ff",
    glowIntensity: "high",
    width: 380,
    pullerHeight: 20,
    brandHeight: 28,
    brandPaddingTop: 12,
    itemHeight: 56,
    cornerSize: 30,
    dashWidth: 64,
    showDash: true,
    dashPulse: true,
    animation: "spring",
    duration: 560,
    closeDuration: 280,
    trigger: "click",
    showBrand: true,
    showLogo: true,
    showName: true,
    siteName: "NeonBlade",
  },
  {
    label: "TOXIC MINI",
    color: "#39ff14",
    bgColor: "#030a08",
    transparent: false,
    textColor: "#e6ffe0",
    iconColor: "#39ff14",
    glowIntensity: "high",
    width: 280,
    pullerHeight: 20,
    brandHeight: 22,
    brandPaddingTop: 8,
    itemHeight: 44,
    cornerSize: 30,
    dashWidth: 34,
    showDash: true,
    dashPulse: false,
    animation: "snap",
    duration: 240,
    closeDuration: 200,
    trigger: "click",
    showBrand: true,
    showLogo: false,
    showName: true,
    siteName: "NB",
  },
  {
    label: "VOID LABS",
    color: "#bf00ff",
    bgColor: "#080310",
    transparent: false,
    textColor: "#f0e6ff",
    iconColor: "#bf00ff",
    glowIntensity: "low",
    width: 420,
    pullerHeight: 20,
    brandHeight: 30,
    brandPaddingTop: 14,
    itemHeight: 58,
    cornerSize: 30,
    dashWidth: 72,
    showDash: true,
    dashPulse: true,
    animation: "smooth",
    duration: 480,
    closeDuration: 320,
    trigger: "hover",
    showBrand: true,
    showLogo: true,
    showName: true,
    siteName: "Void Labs",
  },
  {
    label: "GLASS GHOST",
    color: "#00f3ff",
    bgColor: "#05070e",
    transparent: true,
    textColor: "#e8fbff",
    iconColor: "#00f3ff",
    glowIntensity: "high",
    width: 360,
    pullerHeight: 20,
    brandHeight: 26,
    brandPaddingTop: 10,
    itemHeight: 52,
    cornerSize: 30,
    dashWidth: 56,
    showDash: true,
    dashPulse: true,
    animation: "smooth",
    duration: 420,
    closeDuration: 300,
    trigger: "hover",
    showBrand: true,
    showLogo: true,
    showName: true,
    siteName: "NeonBlade",
  },
];

const GLOW_OPTIONS: PullNavGlow[] = ["none", "low", "medium", "high"];
const ANIMATION_OPTIONS: PullNavAnimation[] = ["smooth", "spring", "snap"];
const TRIGGER_OPTIONS: PullNavTrigger[] = ["hover", "click"];

const NAV_ITEMS: PullNavItem[] = [
  { label: "Home", href: "#home", icon: <Home size={14} /> },
  {
    label: "Components",
    href: "#components",
    icon: <Layers size={14} />,
    badge: "24",
  },
  { label: "Docs", href: "#docs", icon: <FileText size={14} /> },
  {
    label: "Pricing",
    href: "#pricing",
    icon: <Sparkles size={14} />,
    badge: "NEW",
  },
  { label: "Contact", href: "#contact", icon: <Mail size={14} /> },
];

/* ── helpers ─────────────────────────────────────────────────────────────── */
function buildPullNavCode(ctrl: Controls, activeIndex: number) {
  const props: Array<string | null> = [
    `      color=${JSON.stringify(ctrl.color)}`,
    ctrl.transparent
      ? `      transparent`
      : `      bgColor=${JSON.stringify(ctrl.bgColor)}`,
    `      textColor=${JSON.stringify(ctrl.textColor)}`,
    `      iconColor=${JSON.stringify(ctrl.iconColor)}`,
    `      glowIntensity=${JSON.stringify(ctrl.glowIntensity)}`,
    `      width={${ctrl.width}}`,
    `      pullerHeight={${ctrl.pullerHeight}}`,
    ctrl.showBrand && ctrl.showName
      ? `      siteName=${JSON.stringify(ctrl.siteName)}`
      : null,
    ctrl.showBrand ? `      brandHeight={${ctrl.brandHeight}}` : null,
    ctrl.showBrand ? `      brandPaddingTop={${ctrl.brandPaddingTop}}` : null,
    ctrl.showBrand && ctrl.showLogo ? `      logo={<Zap size={14} />}` : null,
    `      itemHeight={${ctrl.itemHeight}}`,
    `      cornerSize={${ctrl.cornerSize}}`,
    `      dashWidth={${ctrl.dashWidth}}`,
    `      showDash={${ctrl.showDash}}`,
    `      dashPulse={${ctrl.dashPulse}}`,
    `      animation=${JSON.stringify(ctrl.animation)}`,
    `      duration={${ctrl.duration}}`,
    `      closeDuration={${ctrl.closeDuration}}`,
    `      trigger=${JSON.stringify(ctrl.trigger)}`,
    `      items={[`,
    ...NAV_ITEMS.map(
      (item, index) =>
        `        { label: ${JSON.stringify(item.label)}, href: ${JSON.stringify(item.href)}${
          index === activeIndex ? ", active: true" : ""
        } },`,
    ),
    `      ]}`,
  ];

  return `${ctrl.showBrand && ctrl.showLogo ? 'import { Zap } from "lucide-react";\n' : ""}import { PullNav } from "@/lib/components/ui/navbars/PullNav";

export default function App() {
  return (
    <PullNav
${props.filter((line): line is string => Boolean(line)).join("\n")}
    />
  );
}`;
}

/* ── controls ────────────────────────────────────────────────────────────── */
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

function TextRow({
  label,
  value,
  accentColor,
  onChange,
}: {
  label: string;
  value: string;
  accentColor: string;
  onChange: (v: string) => void;
}) {
  return (
    <label className="flex flex-col gap-1">
      <span className="text-[10px] tracking-widest uppercase text-white/75">
        {label}
      </span>
      <input
        type="text"
        value={value}
        maxLength={24}
        onChange={(e) => onChange(e.target.value)}
        className="w-full border bg-black/40 px-2 py-1 text-[10px] tracking-widest uppercase outline-none focus:border-[var(--field-color)]"
        style={
          {
            borderColor: `${accentColor}44`,
            color: accentColor,
            "--field-color": accentColor,
          } as React.CSSProperties
        }
      />
    </label>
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

/* ── page ───────────────────────────────────────────────────────────────── */
export default function PullNavDemo() {
  const [ctrl, setCtrl] = useState<Controls>(PRESETS[0]);
  const [panelOpen, setPanelOpen] = useState(true);
  const [activeIndex, setActiveIndex] = useState(0);

  const set = <K extends keyof Controls>(key: K, val: Controls[K]) =>
    setCtrl((c) => ({ ...c, [key]: val }));

  const accent = ctrl.color;

  const items: PullNavItem[] = NAV_ITEMS.map((item, index) => ({
    label: item.label,
    icon: item.icon,
    badge: item.badge,
    active: index === activeIndex,
  }));

  const code = buildPullNavCode(ctrl, activeIndex);

  return (
    <div className="min-h-screen bg-[#050505] text-white font-orbitron overflow-x-hidden">
      <section className="relative px-3 pb-16 pt-24 md:px-6 md:pt-28">
        <div className="mx-auto w-full max-w-6xl">
          {/* page heading */}
          <div className="mb-3 flex flex-wrap items-center justify-between gap-3 px-1">
            <div className="flex flex-wrap items-center gap-3">
              <Link href="/components/navbars/pull-nav">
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
              <span className="h-px w-8 bg-white/20" />
              <span className="text-[10px] uppercase tracking-[0.35em] text-white/35">
                Live demo
              </span>
              <span
                className="text-[10px] uppercase tracking-[0.35em]"
                style={{ color: accent }}
              >
                Pull Nav
              </span>
            </div>
          </div>

          {/* mock site using PullNav as its only header */}
          <div className="relative min-h-[calc(100vh-13rem)] overflow-hidden border border-white/10 bg-[#05060c]">
            {/* atmosphere */}
            <div
              className="pointer-events-none absolute inset-0"
              style={{
                background: `radial-gradient(circle at 50% 0%, ${accent}26, transparent 58%)`,
              }}
            />
            <div
              className="pointer-events-none absolute inset-0 opacity-40"
              style={{
                backgroundImage:
                  "linear-gradient(to right, rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.05) 1px, transparent 1px)",
                backgroundSize: "64px 64px",
                maskImage:
                  "radial-gradient(ellipse at 50% 18%, black 15%, transparent 74%)",
                WebkitMaskImage:
                  "radial-gradient(ellipse at 50% 18%, black 15%, transparent 74%)",
              }}
            />
            <div
              className="pointer-events-none absolute inset-0 opacity-[0.12]"
              style={{
                backgroundImage:
                  "linear-gradient(transparent 50%, rgba(0,0,0,0.8) 50%)",
                backgroundSize: "100% 4px",
              }}
            />

            {/* frame corners */}
            {[
              "left-3 top-3 border-l border-t",
              "right-3 top-3 border-r border-t",
              "left-3 bottom-3 border-l border-b",
              "right-3 bottom-3 border-r border-b",
            ].map((cls) => (
              <span
                key={cls}
                className={`pointer-events-none absolute h-6 w-6 ${cls}`}
                style={{ borderColor: `${accent}55` }}
              />
            ))}

            <PullNav
              position="absolute"
              color={ctrl.color}
              bgColor={ctrl.bgColor}
              transparent={ctrl.transparent}
              textColor={ctrl.textColor}
              iconColor={ctrl.iconColor}
              glowIntensity={ctrl.glowIntensity}
              width={ctrl.width}
              pullerHeight={ctrl.pullerHeight}
              brandHeight={ctrl.brandHeight}
              brandPaddingTop={ctrl.brandPaddingTop}
              itemHeight={ctrl.itemHeight}
              cornerSize={ctrl.cornerSize}
              dashWidth={ctrl.dashWidth}
              showDash={ctrl.showDash}
              dashPulse={ctrl.dashPulse}
              animation={ctrl.animation}
              duration={ctrl.duration}
              closeDuration={ctrl.closeDuration}
              trigger={ctrl.trigger}
              siteName={
                ctrl.showBrand && ctrl.showName ? ctrl.siteName : undefined
              }
              logo={
                ctrl.showBrand && ctrl.showLogo ? <Zap size={14} /> : undefined
              }
              items={items}
              ariaLabel="Live demo navigation"
              onItemClick={(_item, index) => setActiveIndex(index)}
            />

            {/* hero content */}
            <div className="relative z-10 mx-auto flex w-full max-w-3xl flex-col items-center px-6 pb-16 pt-32 text-center md:pt-40">
              <span
                className="inline-flex items-center gap-2 border px-3 py-1 text-[9px] uppercase tracking-[0.3em]"
                style={{
                  borderColor: `${accent}33`,
                  color: accent,
                  background: `${accent}0a`,
                }}
              >
                <span
                  className="h-1.5 w-1.5 animate-pulse rounded-full"
                  style={{ background: accent }}
                />
                System online · Pull nav v1
              </span>

              <h1
                className="mt-7 text-4xl font-black uppercase leading-[0.95] tracking-tight sm:text-5xl md:text-7xl"
                style={{
                  textShadow: `0 0 24px ${accent}66, 0 0 64px ${accent}33`,
                }}
              >
                Pull the
                <br />
                <span style={{ color: accent }}>future</span> down
              </h1>

              <p className="mt-5 max-w-xl font-rajdhani text-sm leading-relaxed text-white/55 md:text-base">
                One centered tab, no left-aligned logo needed. Hover or click
                the puller to unfold the menu, then select an item or move away
                to retract it.
              </p>

              <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
                <CornerCutButton
                  size="md"
                  variant="solid"
                  color={accent}
                  corner="bottom-right"
                  cornerSize={14}
                  hoverEffect="shift"
                  glowIntensity="medium"
                  onClick={() =>
                    setActiveIndex(
                      NAV_ITEMS.findIndex(
                        (item) => item.label === "Components",
                      ),
                    )
                  }
                >
                  Explore Components
                </CornerCutButton>
                <CornerCutButton
                  size="md"
                  variant="outline"
                  color={accent}
                  corner="bottom-left"
                  cornerSize={14}
                  hoverEffect="shift"
                  glowIntensity="low"
                  onClick={() =>
                    setActiveIndex(
                      NAV_ITEMS.findIndex((item) => item.label === "Docs"),
                    )
                  }
                >
                  Read the Docs
                </CornerCutButton>
              </div>

              <div className="mt-12 grid w-full max-w-3xl grid-cols-1 gap-3 sm:grid-cols-3">
                {[
                  {
                    k: "01",
                    title: "Hover / click",
                    detail: "Both triggers always work",
                  },
                  {
                    k: "02",
                    title: `${NAV_ITEMS.length} items`,
                    detail: "Divider-separated rows",
                  },
                  {
                    k: "03",
                    title: `${ctrl.duration}ms`,
                    detail: "Live open duration",
                  },
                ].map((stat) => (
                  <div
                    key={stat.k}
                    className="border border-white/10 bg-white/[0.02] px-4 py-3 text-left"
                  >
                    <span
                      className="text-[9px] tracking-[0.3em]"
                      style={{ color: accent }}
                    >
                      {stat.k}
                    </span>
                    <p className="mt-1 text-[11px] uppercase tracking-[0.18em] text-white/80">
                      {stat.title}
                    </p>
                    <p className="mt-1 text-[10px] font-rajdhani tracking-wide text-white/35">
                      {stat.detail}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-[9px] uppercase tracking-[0.25em] text-white/35">
                <span>
                  Menu selected →{" "}
                  <span style={{ color: accent }}>
                    {NAV_ITEMS[activeIndex]?.label}
                  </span>
                </span>
                <span>
                  Trigger →{" "}
                  <span style={{ color: accent }}>{ctrl.trigger}</span>
                </span>
                <span>
                  Motion →{" "}
                  <span style={{ color: accent }}>{ctrl.animation}</span>
                </span>
              </div>
            </div>

            <p className="relative z-10 pb-8 text-center text-[9px] uppercase tracking-[0.3em] text-white/25">
              {ctrl.trigger === "hover"
                ? "Hover the top tab · click an item or move away to retract"
                : "Click the top tab · select an item or move away to retract"}
            </p>
          </div>

          {/* ── Live Controls Panel ─────────────────────────────────────────
              Inline below the preview on mobile, fixed on desktop. */}
          <div className="relative z-40 mt-6 w-full md:fixed md:right-6 md:top-[100px] md:mt-0 md:w-72">
            <button
              onClick={() => setPanelOpen((v) => !v)}
              className="absolute -left-10 top-0 hidden h-9 w-9 items-center justify-center border text-base transition-colors md:flex"
              style={{
                borderColor: `${accent}44`,
                color: accent,
                background: "#050505cc",
              }}
              title={panelOpen ? "Hide controls" : "Show controls"}
              aria-label={panelOpen ? "Hide controls" : "Show controls"}
            >
              {panelOpen ? "›" : "‹"}
            </button>

            <div
              className="flex flex-col gap-4 border p-4 backdrop-blur-md md:max-h-[85vh] md:overflow-y-auto"
              style={{
                background: "rgba(5,5,5,0.9)",
                borderColor: `${accent}33`,
                boxShadow: `0 0 28px ${accent}18`,
                transform: panelOpen
                  ? "translateX(0)"
                  : "translateX(calc(100% + 1.5rem))",
                transition: "transform 0.3s ease",
              }}
            >
              <div
                className="flex flex-wrap items-center justify-between gap-2 border-b pb-2"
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
                {PRESETS.map((preset) => (
                  <button
                    key={preset.label}
                    onClick={() => setCtrl(preset)}
                    className="px-2 py-0.5 text-[9px] tracking-widest uppercase border transition-colors"
                    style={
                      ctrl.label === preset.label
                        ? {
                            borderColor: accent,
                            color: accent,
                            background: `${accent}18`,
                          }
                        : { borderColor: "#ffffff22", color: "#ffffff44" }
                    }
                  >
                    {preset.label}
                  </button>
                ))}
              </div>

              {/* colors */}
              <ColorRow
                label="Accent"
                value={ctrl.color}
                onChange={(v) => set("color", v)}
              />
              {!ctrl.transparent && (
                <ColorRow
                  label="Background"
                  value={ctrl.bgColor}
                  onChange={(v) => set("bgColor", v)}
                />
              )}
              <ToggleRow
                label="Transparent BG"
                value={ctrl.transparent}
                accentColor={accent}
                onChange={(v) => set("transparent", v)}
              />
              <ColorRow
                label="Text"
                value={ctrl.textColor}
                onChange={(v) => set("textColor", v)}
              />
              <ColorRow
                label="Icon"
                value={ctrl.iconColor}
                onChange={(v) => set("iconColor", v)}
              />

              {/* motion / behaviour */}
              <OptionRow
                label="Glow"
                value={ctrl.glowIntensity}
                options={GLOW_OPTIONS}
                accentColor={accent}
                onChange={(v) => set("glowIntensity", v)}
              />
              <OptionRow
                label="Animation"
                value={ctrl.animation}
                options={ANIMATION_OPTIONS}
                accentColor={accent}
                onChange={(v) => set("animation", v)}
              />
              <OptionRow
                label="Trigger"
                value={ctrl.trigger}
                options={TRIGGER_OPTIONS}
                accentColor={accent}
                onChange={(v) => set("trigger", v)}
              />

              {/* brand */}
              <ToggleRow
                label="Site Brand"
                value={ctrl.showBrand}
                accentColor={accent}
                onChange={(v) => set("showBrand", v)}
              />
              {ctrl.showBrand && (
                <>
                  <ToggleRow
                    label="Brand Logo"
                    value={ctrl.showLogo}
                    accentColor={accent}
                    onChange={(v) => set("showLogo", v)}
                  />
                  <ToggleRow
                    label="Site Name Text"
                    value={ctrl.showName}
                    accentColor={accent}
                    onChange={(v) => set("showName", v)}
                  />
                  <TextRow
                    label="Site Name"
                    value={ctrl.siteName}
                    accentColor={accent}
                    onChange={(v) => set("siteName", v)}
                  />
                  <SliderRow
                    label="Brand Height"
                    value={ctrl.brandHeight}
                    min={0}
                    max={40}
                    step={1}
                    display={`${ctrl.brandHeight}px`}
                    accentColor={accent}
                    onChange={(v) => set("brandHeight", v)}
                  />
                  <SliderRow
                    label="Brand Top Padding"
                    value={ctrl.brandPaddingTop}
                    min={0}
                    max={28}
                    step={1}
                    display={`${ctrl.brandPaddingTop}px`}
                    accentColor={accent}
                    onChange={(v) => set("brandPaddingTop", v)}
                  />
                </>
              )}

              {/* handle */}
              <ToggleRow
                label="Dash Handle"
                value={ctrl.showDash}
                accentColor={accent}
                onChange={(v) => set("showDash", v)}
              />
              <ToggleRow
                label="Dash Pulse"
                value={ctrl.dashPulse}
                accentColor={accent}
                onChange={(v) => set("dashPulse", v)}
              />

              {/* dimensions */}
              <SliderRow
                label="Width"
                value={ctrl.width}
                min={240}
                max={520}
                step={10}
                display={`${ctrl.width}px`}
                accentColor={accent}
                onChange={(v) => set("width", v)}
              />
              <SliderRow
                label="Puller Height"
                value={ctrl.pullerHeight}
                min={34}
                max={70}
                step={1}
                display={`${ctrl.pullerHeight}px`}
                accentColor={accent}
                onChange={(v) => set("pullerHeight", v)}
              />
              <SliderRow
                label="Item Height"
                value={ctrl.itemHeight}
                min={40}
                max={64}
                step={1}
                display={`${ctrl.itemHeight}px`}
                accentColor={accent}
                onChange={(v) => set("itemHeight", v)}
              />
              <SliderRow
                label="Corner Size"
                value={ctrl.cornerSize}
                min={0}
                max={60}
                step={1}
                display={`${ctrl.cornerSize}px`}
                accentColor={accent}
                onChange={(v) => set("cornerSize", v)}
              />
              <SliderRow
                label="Dash Width"
                value={ctrl.dashWidth}
                min={20}
                max={90}
                step={1}
                display={`${ctrl.dashWidth}px`}
                accentColor={accent}
                onChange={(v) => set("dashWidth", v)}
              />

              {/* timing */}
              <SliderRow
                label="Open Duration"
                value={ctrl.duration}
                min={120}
                max={900}
                step={20}
                display={`${ctrl.duration}ms`}
                accentColor={accent}
                onChange={(v) => set("duration", v)}
              />
              <SliderRow
                label="Close Duration"
                value={ctrl.closeDuration}
                min={120}
                max={900}
                step={20}
                display={`${ctrl.closeDuration}ms`}
                accentColor={accent}
                onChange={(v) => set("closeDuration", v)}
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
