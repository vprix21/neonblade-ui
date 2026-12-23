"use client";

import React, { useEffect, useRef } from "react";

// ---- Color presets -----------------------------------------

const COLOR_PRESETS: Record<string, string> = {
  cyan: "#00f3ff",
  pink: "#ff00ff",
  green: "#39ff14",
};

// ---- Target attributes & CSS variables ----------------------

const ACTIVE_ATTRIBUTE = "data-spotlight-active";
const OVERLAY_ATTRIBUTE = "data-spotlight-overlay";
const SCOPE_ATTRIBUTE = "data-spotlight-cursor-scope";
const TARGET_VARIABLES = [
  "--spotlight-x",
  "--spotlight-y",
  "--spotlight-radius",
  "--spotlight-color",
  "--spotlight-proximity",
] as const;
type TargetVariable = (typeof TARGET_VARIABLES)[number];

// ---- Helpers ------------------------------------------------

type SavedStyle = { value: string; priority: string };

function clamp(value: number, min: number, max: number) {
  return Math.min(Math.max(value, min), max);
}

function alpha(color: string, percent: number) {
  return `color-mix(in srgb, ${color} ${clamp(percent, 0, 100)}%, transparent)`;
}

function buildBeamGradient(color: string, intensity: number, fade: number) {
  return `radial-gradient(circle closest-side, ${alpha(color, intensity * 100)} 0%, transparent ${clamp(fade, 1, 100)}%)`;
}

function buildTargetSpotlightGradient(
  color: string,
  radius: number,
  fade: number,
  x: number,
  y: number,
) {
  const r = Math.max(radius, 1);
  return `radial-gradient(${r}px circle at ${x.toFixed(1)}px ${y.toFixed(1)}px, ${alpha(color, 34)} 0%, transparent ${clamp(fade, 1, 100)}%)`;
}

function buildTargetShadow(color: string, glowSize: number) {
  const line = `inset 0 0 0 1px ${alpha(color, 60)}`;
  const glow = Number.isFinite(glowSize) ? Math.max(glowSize, 0) : 0;
  if (glow <= 0) return line;
  return `${line}, inset 0 0 ${glow}px ${alpha(color, 26)}, 0 0 ${glow}px ${alpha(color, 16)}`;
}

// ---- Props -------------------------------------------------

export type SpotlightCursorBlendMode =
  | "normal"
  | "screen"
  | "plus-lighter"
  | "lighten"
  | "color-dodge"
  | "overlay"
  | "hard-light"
  | "soft-light"
  | "multiply";

export interface SpotlightCursorProps {
  /**
   * Spotlight and target-light color. Use a preset name or any CSS color
   * value (e.g. "#ff4400", "rgba(0, 243, 255, 0.6)").
   * @default "cyan"
   */
  color?: string;

  /**
   * Radius of the spotlight circle in pixels, like the `620px` in
   * `radial-gradient(620px circle at var(--mx) var(--my), ...)`.
   * The visible reach is `radius * fade / 100`.
   * @default 620
   */
  radius?: number;

  /**
   * Peak opacity of the spotlight at its center (0–1). This is the alpha
   * of the gradient's starting color.
   * @default 0.3
   */
  intensity?: number;

  /**
   * Percentage of `radius` at which the gradient becomes transparent,
   * matching `transparent 68%` in a CSS radial-gradient (1–100).
   * Targets are lit within this visible reach.
   * @default 68
   */
  fade?: number;

  /**
   * CSS mix-blend-mode for the whole spotlight layer. `screen` and
   * `plus-lighter` brighten dark interfaces; `normal` suits light layouts.
   * @default "screen"
   */
  blendMode?: SpotlightCursorBlendMode;

  /**
   * Spotlight follow lag (0–0.95). 0 locks the beam to the pointer; higher
   * values let it drift behind. Automatically 0 with reduced motion.
   * @default 0.12
   */
  smoothing?: number;

  /**
   * CSS selector for elements that light up inside the spotlight. Mark any
   * card, button or section with `data-spotlight-target` (or use your own
   * selector).
   * @default "[data-spotlight-target]"
   */
  targetSelector?: string;

  /**
   * Brightness multiplier for target spotlights and rims. Targets still
   * receive CSS variables when this is 0.
   * @default 1
   */
  targetIntensity?: number;

  /**
   * How quickly target light falls off with distance:
   * proximity = (1 - distance / visibleReach) ^ falloff.
   * 1 matches the linear spotlight gradient; higher values tighten the hot zone.
   * @default 1
   */
  falloff?: number;

  /**
   * Project a color-matched spotlight clipped to each target's shape.
   * @default true
   */
  targetSpotlight?: boolean;

  /**
   * Draw a rim light and soft glow around lit targets.
   * @default true
   */
  targetGlow?: boolean;

  /**
   * Blur / spread in pixels for the target rim light and outer glow.
   * @default 28
   */
  targetGlowSize?: number;

  /**
   * Watch the DOM for added or removed targets. When false, targets are
   * refreshed periodically instead.
   * @default true
   */
  observeTargets?: boolean;

  /**
   * Hide the native OS cursor while active (globally, or scoped to
   * `containerRef`). Off by default so the spotlight behaves like a page
   * light rather than replacing the pointer.
   * @default false
   */
  hideNativeCursor?: boolean;

  /**
   * Disable the cursor completely: renders nothing, removes listeners,
   * restores target styles, and leaves the native cursor alone.
   * @default false
   */
  disabled?: boolean;

  /**
   * Scope the spotlight to a container: absolute positioning, hidden when the
   * pointer leaves, and targets are queried inside it. The container needs
   * `position: relative` and `overflow: hidden`, and `<SpotlightCursor>` must
   * be rendered inside it.
   */
  containerRef?: React.RefObject<HTMLElement | null>;

  /**
   * Stacking order of the spotlight layer.
   * @default 99999
   */
  zIndex?: number;

  /** Class name applied to the fixed / absolute root layer. */
  className?: string;

  /** Inline styles merged onto the root layer. */
  style?: React.CSSProperties;
}

interface SpotlightCursorConfig {
  color: string;
  radius: number;
  fade: number;
  smoothing: number;
  targetSelector: string;
  targetIntensity: number;
  falloff: number;
  targetSpotlight: boolean;
  targetGlow: boolean;
  targetGlowSize: number;
}

// ---- SpotlightCursor ---------------------------------------

export function SpotlightCursor({
  color = "cyan",
  radius = 620,
  intensity = 0.3,
  fade = 68,
  blendMode = "screen",
  smoothing = 0.12,
  targetSelector = "[data-spotlight-target]",
  targetIntensity = 1,
  falloff = 1,
  targetSpotlight = true,
  targetGlow = true,
  targetGlowSize = 28,
  observeTargets = true,
  hideNativeCursor = false,
  disabled = false,
  containerRef,
  zIndex = 99999,
  className,
  style,
}: SpotlightCursorProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const beamRef = useRef<HTMLDivElement>(null);
  const layerRef = useRef<HTMLDivElement>(null);
  const syncRef = useRef<(() => void) | null>(null);

  const resolvedColor = COLOR_PRESETS[color] ?? color;
  const safeRadius = Number.isFinite(radius) ? Math.max(radius, 1) : 620;
  const safeIntensity = clamp(
    Number.isFinite(intensity) ? intensity : 0.3,
    0,
    1,
  );
  const safeFade = clamp(Number.isFinite(fade) ? fade : 68, 1, 100);
  const safeSmoothing = clamp(
    Number.isFinite(smoothing) ? smoothing : 0.12,
    0,
    0.95,
  );

  const beamGradient = buildBeamGradient(
    resolvedColor,
    safeIntensity,
    safeFade,
  );

  // Live config read by the RAF loop so prop changes apply without
  // resetting the pointer tracking effect.
  const configRef = useRef<SpotlightCursorConfig>({
    color: resolvedColor,
    radius: safeRadius,
    fade: safeFade,
    smoothing: safeSmoothing,
    targetSelector,
    targetIntensity,
    falloff,
    targetSpotlight,
    targetGlow,
    targetGlowSize,
  });

  useEffect(() => {
    configRef.current = {
      color: resolvedColor,
      radius: safeRadius,
      fade: safeFade,
      smoothing: safeSmoothing,
      targetSelector,
      targetIntensity,
      falloff,
      targetSpotlight,
      targetGlow,
      targetGlowSize,
    };
  }, [
    resolvedColor,
    safeRadius,
    safeFade,
    safeSmoothing,
    targetSelector,
    targetIntensity,
    falloff,
    targetSpotlight,
    targetGlow,
    targetGlowSize,
  ]);

  // ---- Pointer tracking, beam motion, and target lighting ----
  useEffect(() => {
    if (disabled) return;

    const root = rootRef.current;
    const beam = beamRef.current;
    const layer = layerRef.current;
    if (!root || !beam || !layer) return;

    const contained = containerRef != null;
    const container = containerRef?.current ?? null;
    if (contained && !container) return;

    type TargetEntry = {
      el: HTMLElement;
      overlay: HTMLDivElement;
      rect: {
        left: number;
        top: number;
        right: number;
        bottom: number;
        width: number;
        height: number;
      };
      active: boolean;
      lastX: number;
      lastY: number;
      lastProx: number;
      lastOpacity: number;
      saved: Record<TargetVariable, SavedStyle>;
      width: number;
      height: number;
      radiusStyle: string;
      clipPath: string;
      glowStyle: string;
      backgroundStyle: string;
    };

    const UNSET = Number.NEGATIVE_INFINITY;
    let entries: TargetEntry[] = [];
    let rafId: number | null = null;
    let visible = false;
    let stopped = false;
    let spotX = 0;
    let spotY = 0;
    let pointerX = 0;
    let pointerY = 0;
    let lastFrame = 0;
    let lastSync = 0;
    let syncScheduled = false;
    let mutationTimer: number | null = null;
    let invalidSelectorWarned = false;

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    let reducedMotion = motionQuery.matches;
    const onMotionChange = (event: MediaQueryListEvent) => {
      reducedMotion = event.matches;
    };
    motionQuery.addEventListener("change", onMotionChange);

    const restoreTarget = (entry: TargetEntry) => {
      entry.el.removeAttribute(ACTIVE_ATTRIBUTE);
      for (const name of TARGET_VARIABLES) {
        const previous = entry.saved[name];
        if (previous.value) {
          entry.el.style.setProperty(name, previous.value, previous.priority);
        } else {
          entry.el.style.removeProperty(name);
        }
      }
    };

    const deactivateEntry = (entry: TargetEntry) => {
      if (!entry.active) return;
      entry.active = false;
      entry.el.removeAttribute(ACTIVE_ATTRIBUTE);
      entry.el.style.setProperty("--spotlight-proximity", "0");
      entry.overlay.style.opacity = "0";
      entry.lastX = UNSET;
      entry.lastY = UNSET;
      entry.lastProx = -1;
      entry.lastOpacity = 0;
    };

    const syncTargets = (time = performance.now()) => {
      if (stopped) return;
      lastSync = time;
      const cfg = configRef.current;
      const rootRect = root.getBoundingClientRect();

      let nodes: HTMLElement[] = [];
      try {
        const scope: ParentNode = container ?? document;
        nodes = Array.from(
          scope.querySelectorAll<HTMLElement>(cfg.targetSelector),
        );
      } catch {
        if (!invalidSelectorWarned) {
          invalidSelectorWarned = true;
          console.warn(
            `[SpotlightCursor] Invalid targetSelector: "${cfg.targetSelector}"`,
          );
        }
      }

      const previous = new Map<HTMLElement, TargetEntry>();
      for (const entry of entries) previous.set(entry.el, entry);
      const seen = new Set<HTMLElement>();
      const next: TargetEntry[] = [];

      for (const node of nodes) {
        if (seen.has(node) || root.contains(node)) continue;

        const bounds = node.getBoundingClientRect();
        if (bounds.width <= 0 || bounds.height <= 0) continue;

        const computed = window.getComputedStyle(node);
        if (
          computed.display === "none" ||
          computed.visibility === "hidden" ||
          parseFloat(computed.opacity) === 0
        ) {
          continue;
        }
        if (
          typeof node.checkVisibility === "function" &&
          !node.checkVisibility({
            opacityProperty: true,
            visibilityProperty: true,
          })
        ) {
          continue;
        }

        seen.add(node);

        const left = bounds.left - rootRect.left;
        const top = bounds.top - rootRect.top;
        const width = bounds.width;
        const height = bounds.height;
        const radiusStyle = computed.borderRadius || "0px";
        const clipPath =
          computed.clipPath && computed.clipPath !== "none"
            ? computed.clipPath
            : "";

        let entry = previous.get(node);
        if (!entry) {
          const overlay = document.createElement("div");
          overlay.setAttribute(OVERLAY_ATTRIBUTE, "");
          overlay.style.cssText =
            "position:absolute;left:0;top:0;pointer-events:none;opacity:0;will-change:transform,opacity,background;";
          layer.appendChild(overlay);

          const saved = {} as Record<TargetVariable, SavedStyle>;
          for (const name of TARGET_VARIABLES) {
            saved[name] = {
              value: node.style.getPropertyValue(name),
              priority: node.style.getPropertyPriority(name),
            };
          }

          entry = {
            el: node,
            overlay,
            rect: {
              left,
              top,
              right: left + width,
              bottom: top + height,
              width,
              height,
            },
            active: false,
            lastX: UNSET,
            lastY: UNSET,
            lastProx: -1,
            lastOpacity: 0,
            saved,
            width,
            height,
            radiusStyle,
            clipPath,
            glowStyle: "",
            backgroundStyle: "",
          };
        }

        entry.rect = {
          left,
          top,
          right: left + width,
          bottom: top + height,
          width,
          height,
        };

        const overlay = entry.overlay;
        if (entry.width !== width) {
          overlay.style.width = `${width}px`;
          entry.width = width;
        }
        if (entry.height !== height) {
          overlay.style.height = `${height}px`;
          entry.height = height;
        }
        if (entry.radiusStyle !== radiusStyle) {
          overlay.style.borderRadius = radiusStyle;
          entry.radiusStyle = radiusStyle;
        }
        if (entry.clipPath !== clipPath) {
          if (clipPath) {
            overlay.style.clipPath = clipPath;
          } else {
            overlay.style.removeProperty("clip-path");
          }
          entry.clipPath = clipPath;
        }

        overlay.style.transform = `translate3d(${left.toFixed(2)}px, ${top.toFixed(2)}px, 0)`;

        const glowStyle = cfg.targetGlow
          ? buildTargetShadow(cfg.color, cfg.targetGlowSize)
          : "none";
        if (entry.glowStyle !== glowStyle) {
          overlay.style.boxShadow = glowStyle;
          entry.glowStyle = glowStyle;
        }

        if (entry.active) {
          const nextBackground = cfg.targetSpotlight
            ? buildTargetSpotlightGradient(
                cfg.color,
                cfg.radius,
                cfg.fade,
                spotX - left,
                spotY - top,
              )
            : "none";
          if (entry.backgroundStyle !== nextBackground) {
            overlay.style.background = nextBackground;
            entry.backgroundStyle = nextBackground;
          }
          node.style.setProperty("--spotlight-radius", `${cfg.radius}px`);
          node.style.setProperty("--spotlight-color", cfg.color);
        }

        next.push(entry);
      }

      for (const [el, entry] of previous) {
        if (seen.has(el)) continue;
        restoreTarget(entry);
        entry.overlay.remove();
      }
      entries = next;
    };

    syncRef.current = () => syncTargets();
    syncTargets();

    const setBeamTransform = () => {
      beam.style.transform = `translate3d(${spotX.toFixed(2)}px, ${spotY.toFixed(2)}px, 0) translate(-50%, -50%)`;
    };

    const scheduleSync = () => {
      if (syncScheduled || stopped) return;
      syncScheduled = true;
      requestAnimationFrame(() => {
        syncScheduled = false;
        if (!stopped) syncTargets();
      });
    };

    const updatePointer = (clientX: number, clientY: number) => {
      const rootRect = root.getBoundingClientRect();
      pointerX = clientX - rootRect.left;
      pointerY = clientY - rootRect.top;

      if (!visible) {
        visible = true;
        spotX = pointerX;
        spotY = pointerY;
        root.style.opacity = "1";
        setBeamTransform();
        lastFrame = 0;
        ensureLoop();
      }
    };

    const hideCursor = () => {
      if (!visible) return;
      visible = false;
      root.style.opacity = "0";
      for (const entry of entries) deactivateEntry(entry);
    };

    function ensureLoop() {
      if (rafId === null && !stopped) {
        rafId = requestAnimationFrame(frame);
      }
    }

    function frame(now: number) {
      if (stopped || !visible) {
        rafId = null;
        return;
      }
      rafId = requestAnimationFrame(frame);

      const cfg = configRef.current;
      const dt =
        lastFrame > 0 ? Math.min(Math.max(now - lastFrame, 0), 64) : 16.667;
      lastFrame = now;

      // Spotlight follows the pointer with frame-rate independent smoothing.
      const residual = clamp(cfg.smoothing, 0, 0.95);
      if (reducedMotion || residual <= 0) {
        spotX = pointerX;
        spotY = pointerY;
      } else {
        const follow = 1 - Math.pow(residual, dt / 16.667);
        spotX += (pointerX - spotX) * follow;
        spotY += (pointerY - spotY) * follow;
      }
      setBeamTransform();

      // Periodically refresh geometry so layout shifts are picked up.
      if (now - lastSync > 250) syncTargets(now);

      const radiusPx = Math.max(cfg.radius, 1);
      const reach = Math.max(radiusPx * (clamp(cfg.fade, 1, 100) / 100), 1);
      const falloff = Math.max(cfg.falloff, 0.05);
      const intensity = Math.max(cfg.targetIntensity, 0);

      for (const entry of entries) {
        const rect = entry.rect;
        const dx =
          spotX < rect.left
            ? rect.left - spotX
            : spotX > rect.right
              ? spotX - rect.right
              : 0;
        const dy =
          spotY < rect.top
            ? rect.top - spotY
            : spotY > rect.bottom
              ? spotY - rect.bottom
              : 0;
        const distance = Math.hypot(dx, dy);
        const raw = distance >= reach ? 0 : 1 - distance / reach;
        const proximity = raw > 0 ? Math.pow(raw, falloff) : 0;

        if (proximity > 0.001) {
          if (!entry.active) {
            entry.active = true;
            entry.lastX = UNSET;
            entry.lastY = UNSET;
            entry.lastProx = -1;
            entry.lastOpacity = -1;
            entry.el.setAttribute(ACTIVE_ATTRIBUTE, "");
            entry.el.style.setProperty("--spotlight-radius", `${radiusPx}px`);
            entry.el.style.setProperty("--spotlight-color", cfg.color);
          }

          const relX = spotX - rect.left;
          const relY = spotY - rect.top;
          if (
            Math.abs(relX - entry.lastX) > 0.25 ||
            Math.abs(relY - entry.lastY) > 0.25
          ) {
            entry.lastX = relX;
            entry.lastY = relY;
            entry.el.style.setProperty("--spotlight-x", `${relX.toFixed(1)}px`);
            entry.el.style.setProperty("--spotlight-y", `${relY.toFixed(1)}px`);

            if (cfg.targetSpotlight) {
              const nextBackground = buildTargetSpotlightGradient(
                cfg.color,
                radiusPx,
                cfg.fade,
                relX,
                relY,
              );
              if (entry.backgroundStyle !== nextBackground) {
                entry.backgroundStyle = nextBackground;
                entry.overlay.style.background = nextBackground;
              }
            } else if (entry.backgroundStyle !== "none") {
              entry.backgroundStyle = "none";
              entry.overlay.style.background = "none";
            }
          }

          if (Math.abs(proximity - entry.lastProx) > 0.003) {
            entry.lastProx = proximity;
            entry.el.style.setProperty(
              "--spotlight-proximity",
              proximity.toFixed(3),
            );
          }

          const opacity = Math.min(proximity * intensity, 1);
          if (Math.abs(opacity - entry.lastOpacity) > 0.004) {
            entry.lastOpacity = opacity;
            entry.overlay.style.opacity = opacity.toFixed(3);
          }
        } else {
          deactivateEntry(entry);
        }
      }
    }

    // ---- Events ----
    const onMoveEvent: EventListener = (event) => {
      const mouse = event as MouseEvent;
      updatePointer(mouse.clientX, mouse.clientY);
    };
    const onLeave = () => hideCursor();

    const moveTarget: EventTarget = container ?? window;
    moveTarget.addEventListener("mousemove", onMoveEvent, { passive: true });
    if (container) {
      container.addEventListener("mouseleave", onLeave);
    } else {
      document.documentElement.addEventListener("mouseleave", onLeave);
    }
    window.addEventListener("blur", onLeave);
    window.addEventListener("resize", scheduleSync, { passive: true });
    window.addEventListener("scroll", scheduleSync, {
      capture: true,
      passive: true,
    });

    let observer: MutationObserver | null = null;
    if (observeTargets) {
      const observeRoot =
        container ?? document.body ?? document.documentElement;
      observer = new MutationObserver(() => {
        if (mutationTimer !== null || stopped) return;
        mutationTimer = window.setTimeout(() => {
          mutationTimer = null;
          if (!stopped) syncTargets();
        }, 60);
      });
      observer.observe(observeRoot, { childList: true, subtree: true });
    }

    return () => {
      stopped = true;
      if (rafId !== null) cancelAnimationFrame(rafId);
      if (mutationTimer !== null) clearTimeout(mutationTimer);
      observer?.disconnect();
      motionQuery.removeEventListener("change", onMotionChange);
      moveTarget.removeEventListener("mousemove", onMoveEvent);
      if (container) {
        container.removeEventListener("mouseleave", onLeave);
      } else {
        document.documentElement.removeEventListener("mouseleave", onLeave);
      }
      window.removeEventListener("blur", onLeave);
      window.removeEventListener("resize", scheduleSync);
      window.removeEventListener("scroll", scheduleSync, true);
      for (const entry of entries) {
        restoreTarget(entry);
        entry.overlay.remove();
      }
      entries = [];
      root.style.opacity = "0";
      syncRef.current = null;
    };
  }, [disabled, containerRef, observeTargets, targetSelector]);

  // Re-sync overlay styling immediately when visual target props change.
  useEffect(() => {
    syncRef.current?.();
  }, [
    resolvedColor,
    safeRadius,
    safeFade,
    targetSpotlight,
    targetGlow,
    targetGlowSize,
  ]);

  // ---- Optional native cursor hiding (global or container-scoped) ----
  useEffect(() => {
    if (!hideNativeCursor || disabled) return;

    const contained = containerRef != null;
    const container = containerRef?.current ?? null;
    if (contained && !container) return;

    const style = document.createElement("style");

    if (contained && container) {
      container.setAttribute(SCOPE_ATTRIBUTE, "");
      style.textContent = `[${SCOPE_ATTRIBUTE}], [${SCOPE_ATTRIBUTE}] * { cursor: none !important; }`;
      document.head.appendChild(style);
      return () => {
        style.remove();
        container.removeAttribute(SCOPE_ATTRIBUTE);
      };
    }

    style.textContent = `*, *::before, *::after { cursor: none !important; }`;
    document.head.appendChild(style);
    return () => {
      style.remove();
    };
  }, [hideNativeCursor, disabled, containerRef]);

  if (disabled) return null;

  const contained = containerRef != null;

  return (
    <div
      ref={rootRef}
      aria-hidden="true"
      className={className}
      style={{
        position: contained ? "absolute" : "fixed",
        inset: 0,
        zIndex,
        pointerEvents: "none",
        opacity: 0,
        transition: "opacity 180ms ease",
        overflow: contained ? "hidden" : "visible",
        mixBlendMode: blendMode,
        ...style,
      }}
    >
      {/* Per-target spotlight + rim overlays are inserted here imperatively */}
      <div
        ref={layerRef}
        style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
      />

      {/* Spotlight beam — radial-gradient circle tracking the pointer */}
      <div
        ref={beamRef}
        style={{
          position: "absolute",
          left: 0,
          top: 0,
          width: safeRadius * 2,
          height: safeRadius * 2,
          background: beamGradient,
          transform:
            "translate3d(-9999px, -9999px, 0) translate(-50%, -50%)",
          pointerEvents: "none",
          willChange: "transform",
        }}
      />
    </div>
  );
}

export default SpotlightCursor;
