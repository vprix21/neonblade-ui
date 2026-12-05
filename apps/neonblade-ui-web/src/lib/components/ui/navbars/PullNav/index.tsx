"use client";

import React, { useCallback, useEffect, useId, useRef, useState } from "react";
import "./pull-nav.css";

// ---- Types -------------------------------------------------

/** Named color presets or any valid CSS color string */
export type PullNavColor = "cyan" | "pink" | "green" | (string & {});

/**
 * Open/close motion style:
 * - `smooth` — soft decelerating pull (default)
 * - `spring` — slight overshoot as the menu drops
 * - `snap`   — fast, mechanical ease-in-out
 */
export type PullNavAnimation = "smooth" | "spring" | "snap";

/** How the menu is opened: pointer hover or click/tap on the puller */
export type PullNavTrigger = "hover" | "click";

/** Anchor mode — attach to the viewport or to a positioned parent */
export type PullNavPosition = "fixed" | "absolute";

/** Neon glow strength on the puller outline and menu edges */
export type PullNavGlow = "none" | "low" | "medium" | "high";

/** A single menu entry */
export interface PullNavItem {
  /** Display label */
  label: string;
  /** Optional href — renders an anchor when present */
  href?: string;
  /** Optional icon rendered before the label */
  icon?: React.ReactNode;
  /** Optional icon color override for this item */
  iconColor?: string;
  /** Optional small badge rendered after the label */
  badge?: string;
  /** Marks the item as the active route */
  active?: boolean;
  /** Click handler (fires before the menu closes) */
  onClick?: (event: React.MouseEvent<HTMLElement>) => void;
}

export interface PullNavProps {
  /** Menu entries, stacked top to bottom */
  items: PullNavItem[];

  /**
   * Accent color used for the outline, dash, borders and hover states.
   * @default "cyan"
   */
  color?: PullNavColor;

  /**
   * Panel and puller background.
   * @default "rgba(5, 7, 14, 0.92)"
   */
  bgColor?: string;

  /**
   * Use a fully transparent background for the puller and menu so page
   * content shows through. Borders, glow and the menu's backdrop blur remain.
   * Overrides `bgColor`.
   * @default false
   */
  transparent?: boolean;

  /**
   * Menu item text color.
   * @default "#dfefff"
   */
  textColor?: string;

  /**
   * Default color for menu item icons. Individual items can override this
   * with `iconColor`.
   * @default accent color
   */
  iconColor?: string;

  /**
   * Border color for the panel sides and item dividers.
   * @default "accent @ 32%"
   */
  borderColor?: string;

  /**
   * Neon glow strength.
   * @default "medium"
   */
  glowIntensity?: PullNavGlow;

  /**
   * Maximum width of the puller and dropdown in px. On narrow screens the nav
   * shrinks to fit the viewport automatically (keeping a small gutter).
   * @default 360
   */
  width?: number;

  /**
   * Optional brand content (logo + site name) shown on the puller, above the
   * dash handle. When provided it replaces the `siteName`/`logo` shortcut.
   */
  brand?: React.ReactNode;

  /**
   * Convenience site name rendered on the puller above the dash. Optional:
   * omit it to show only `logo` (for example when the logo image already
   * includes the wordmark). Ignored when `brand` is provided.
   */
  siteName?: string;

  /**
   * Convenience logo or mark rendered before `siteName`. Can be a single
   * image that already contains the site name — in that case omit `siteName`
   * and only the logo is shown. Ignored when `brand` is provided.
   */
  logo?: React.ReactNode;

  /**
   * Height in px reserved for the brand row content. The puller grows by this
   * amount (plus `brandPaddingTop`) so the brand sits above the dash without
   * crowding the tab.
   * @default 26
   */
  brandHeight?: number;

  /**
   * Breathing room in px above the brand row, between the screen edge and the
   * site name/logo. Increases the puller height accordingly.
   * @default 10
   */
  brandPaddingTop?: number;

  /**
   * Height of the visible puller tab in px (excluding the brand row).
   * @default 46
   */
  pullerHeight?: number;

  /**
   * Height of each menu row in px.
   * @default 54
   */
  itemHeight?: number;

  /**
   * Size of the diagonal corner cuts on the puller in px. When the menu is
   * closed the tab tapers from the top edge with these cuts (up to half the
   * puller's width); when open they form the cut bottom corners of the panel
   * (up to the puller tab's own height, i.e. `pullerHeight` plus the brand
   * row). Values beyond either limit are clamped so the shape stays valid —
   * increase `pullerHeight`/`brandHeight` to allow a deeper open-state cut.
   * @default 18
   */
  cornerSize?: number;

  /**
   * Color of the decorative dash handle.
   * @default accent color
   */
  dashColor?: string;

  /**
   * Width of the dash handle in px.
   * @default 52
   */
  dashWidth?: number;

  /**
   * Show the decorative dash handle.
   * @default true
   */
  showDash?: boolean;

  /**
   * Pulse the dash while the menu is closed to invite interaction.
   * @default true
   */
  dashPulse?: boolean;

  /**
   * Motion style for opening and closing.
   * @default "smooth"
   */
  animation?: PullNavAnimation;

  /**
   * Open transition duration in ms.
   * @default 420
   */
  duration?: number;

  /**
   * Close transition duration in ms.
   * @default 300
   */
  closeDuration?: number;

  /**
   * Open on hover or on click/tap. Click always toggles for touch support.
   * @default "hover"
   */
  trigger?: PullNavTrigger;

  /**
   * Attach to the viewport or to a positioned parent element.
   * @default "fixed"
   */
  position?: PullNavPosition;

  /**
   * Render already open on first paint.
   * @default false
   */
  defaultOpen?: boolean;

  /** Stacking order. @default 60 */
  zIndex?: number;

  /** Extra classes on the root element */
  className?: string;

  /** Accessible label for the navigation landmark. @default "Pull navigation" */
  ariaLabel?: string;

  /** Fires whenever the menu opens or closes */
  onOpenChange?: (open: boolean) => void;

  /** Fires when a menu item is activated, before the menu closes */
  onItemClick?: (item: PullNavItem, index: number) => void;
}

// ---- Constants ---------------------------------------------

const COLOR_PRESETS: Record<string, string> = {
  cyan: "#00f3ff",
  pink: "#ff00ff",
  green: "#39ff14",
};

const EASINGS: Record<PullNavAnimation, string> = {
  smooth: "cubic-bezier(0.22, 1, 0.36, 1)",
  spring: "cubic-bezier(0.34, 1.42, 0.64, 1)",
  snap: "cubic-bezier(0.75, 0, 0.25, 1)",
};

const CLOSE_EASING = "cubic-bezier(0.4, 0, 0.2, 1)";

// ---- Component ---------------------------------------------

export function PullNav({
  items,
  color = "cyan",
  bgColor = "rgba(5, 7, 14, 0.92)",
  transparent = false,
  textColor = "#dfefff",
  iconColor,
  borderColor,
  glowIntensity = "medium",
  width = 360,
  brand,
  siteName,
  logo,
  brandHeight = 26,
  brandPaddingTop = 10,
  pullerHeight = 46,
  itemHeight = 54,
  cornerSize = 18,
  dashColor,
  dashWidth = 52,
  showDash = true,
  dashPulse = true,
  animation = "smooth",
  duration = 420,
  closeDuration = 300,
  trigger = "hover",
  position = "fixed",
  defaultOpen = false,
  zIndex = 60,
  className = "",
  ariaLabel = "Pull navigation",
  onOpenChange,
  onItemClick,
}: PullNavProps) {
  const accent = COLOR_PRESETS[color as string] ?? color;
  const dash = dashColor ?? accent;
  const iconTint = iconColor ?? accent;
  const panelBg = transparent ? "transparent" : bgColor;
  const border =
    borderColor ??
    `color-mix(in srgb, ${accent} 32%, transparent)`;

  const [open, setOpen] = useState(defaultOpen);
  const [suppressHover, setSuppressHover] = useState(false);
  // 0 means "not measured yet" (SSR / first paint); fall back to the prop.
  const [viewport, setViewport] = useState({ width: 0, height: 0 });
  const suppressHoverRef = useRef(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const pullerRef = useRef<HTMLButtonElement>(null);
  const wasOpen = useRef(open);
  const menuId = useId();

  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    const measure = () => {
      setViewport({
        width: el.getBoundingClientRect().width,
        height: window.innerHeight,
      });
    };
    measure();
    const raf = requestAnimationFrame(measure);
    const ro =
      typeof ResizeObserver !== "undefined" ? new ResizeObserver(measure) : null;
    ro?.observe(el);
    window.addEventListener("resize", measure);
    window.addEventListener("orientationchange", measure);
    return () => {
      cancelAnimationFrame(raf);
      ro?.disconnect();
      window.removeEventListener("resize", measure);
      window.removeEventListener("orientationchange", measure);
    };
  }, [width, position]);

  const fullMenuHeight = Math.max(0, items.length) * itemHeight;
  const hasBrand =
    brand !== undefined && brand !== null
      ? true
      : Boolean(siteName) || (logo !== undefined && logo !== null);
  const brandRowHeight = hasBrand ? Math.max(0, brandHeight) : 0;
  const brandTopPad = hasBrand ? Math.max(0, brandPaddingTop) : 0;
  const tabHeight = pullerHeight + brandRowHeight + brandTopPad;

  // The rendered width can be narrower than the `width` prop on small
  // screens (the root is clamped to the viewport), so measure it and keep the
  // tab geometry in sync. `menuHeight` also shrinks on short screens and the
  // menu scrolls instead of running off the viewport.
  const renderedWidth = Math.max(1, viewport.width || width);
  const viewportRoom =
    viewport.height > 0
      ? Math.max(0, viewport.height - tabHeight - 12)
      : fullMenuHeight;
  const menuHeight = Math.min(fullMenuHeight, viewportRoom);

  // Horizontal and vertical cut limits are independent: the closed tab can
  // taper up to half its width, while the open panel can only cut as far as
  // its own height.
  const cutX = Math.max(0, Math.min(cornerSize, renderedWidth / 2));
  const cutY = Math.max(0, Math.min(cornerSize, tabHeight));
  // The open panel's bottom-corner notch uses a single shared cut for both
  // axes so it stays a clean diagonal as `cornerSize` grows. Using cutX and
  // cutY independently here made the notch flatten out once cornerSize
  // passed the (usually much smaller) tabHeight limit, instead of scaling
  // consistently up to the largest valid size.
  const openCut = Math.min(cutX, cutY);

  useEffect(() => {
    if (wasOpen.current === open) return;
    wasOpen.current = open;
    onOpenChange?.(open);
  }, [open, onOpenChange]);

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (event: PointerEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false);
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        suppressHoverRef.current = true;
        setSuppressHover(true);
        setOpen(false);
        if (rootRef.current?.contains(document.activeElement)) {
          pullerRef.current?.focus({ preventScroll: true });
        }
      }
    };
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  useEffect(() => {
    if (!suppressHover) return;
    // After an item click the puller retracts under the cursor. Keep hover
    // from immediately re-opening until the pointer actually leaves the nav.
    const onPointerMove = (event: PointerEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) {
        suppressHoverRef.current = false;
        setSuppressHover(false);
      }
    };
    document.addEventListener("pointermove", onPointerMove);
    return () => document.removeEventListener("pointermove", onPointerMove);
  }, [suppressHover]);

  const handleItemClick = useCallback(
    (item: PullNavItem, index: number, event: React.MouseEvent<HTMLElement>) => {
      item.onClick?.(event);
      onItemClick?.(item, index);
      suppressHoverRef.current = true;
      setSuppressHover(true);
      setOpen(false);
      pullerRef.current?.focus({ preventScroll: true });
    },
    [onItemClick],
  );

  const cssVars = {
    "--pn-accent": accent,
    "--pn-bg": panelBg,
    "--pn-text": textColor,
    "--pn-icon": iconTint,
    "--pn-border": border,
    "--pn-dash-color": dash,
    "--pn-dash-width": `${dashWidth}px`,
    "--pn-base-height": `${pullerHeight}px`,
    "--pn-brand-height": `${brandRowHeight}px`,
    "--pn-brand-top": `${brandTopPad}px`,
    "--pn-tab-height": `${tabHeight}px`,
    "--pn-item-height": `${itemHeight}px`,
    "--pn-duration": `${open ? duration : closeDuration}ms`,
    "--pn-easing": open ? EASINGS[animation] : CLOSE_EASING,
  } as React.CSSProperties;

  // Center with left/width instead of a transform. A transformed root becomes
  // a backdrop root, which stops the menu's backdrop blur from sampling the
  // page behind it.
  const boxWidth =
    position === "fixed"
      ? `min(${width}px, calc(100vw - 24px))`
      : `min(${width}px, 100%)`;

  const svgFillId = `pn-fill-${menuId.replace(/:/g, "")}`;
  const svgGlowId = `pn-glow-${menuId.replace(/:/g, "")}`;

  // Closed: the puller is a tapered tab that starts directly at the top edge
  // with the diagonal corner cuts (no vertical sides). Open: it becomes the
  // rectangular sheet with cut bottom corners, continuing the menu panel.
  const pullerPoints = open
    ? `0,0 ${renderedWidth},0 ${renderedWidth},${tabHeight - openCut} ${renderedWidth - openCut},${tabHeight} ${openCut},${tabHeight} 0,${tabHeight - openCut}`
    : `0,0 ${renderedWidth},0 ${renderedWidth - cutX},${tabHeight} ${cutX},${tabHeight}`;
  const pullerOutline = open
    ? `0,0 0,${tabHeight - openCut} ${openCut},${tabHeight} ${renderedWidth - openCut},${tabHeight} ${renderedWidth},${tabHeight - openCut} ${renderedWidth},0`
    : `0,0 ${cutX},${tabHeight} ${renderedWidth - cutX},${tabHeight} ${renderedWidth},0`;

  return (
    <div
      ref={rootRef}
      className={`pn-root pn-glow-${glowIntensity}${className ? ` ${className}` : ""}`}
      style={{
        ...cssVars,
        position,
        top: 0,
        left: `calc(50% - ${boxWidth} / 2)`,
        width: boxWidth,
        height: tabHeight + menuHeight,
        zIndex,
        pointerEvents: open ? "auto" : "none",
      }}
      data-open={open}
      role="navigation"
      aria-label={ariaLabel}
      onFocus={(event) => {
        if (suppressHoverRef.current) return;
        if (event.currentTarget.contains(event.relatedTarget as Node)) return;
        // Only keyboard focus should pull the menu open. Pointer/touch focus
        // fires just before click; opening here would make that click toggle
        // the menu straight back shut.
        if ((event.target as HTMLElement).matches(":focus-visible")) {
          setOpen(true);
        }
      }}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node)) {
          setSuppressHover(false);
          suppressHoverRef.current = false;
          setOpen(false);
        }
      }}
      onMouseLeave={() => {
        if (trigger === "hover") setOpen(false);
      }}
    >
      <button
        ref={pullerRef}
        type="button"
        className="pn-puller"
        style={{ top: open ? menuHeight : 0, pointerEvents: "auto" }}
        aria-expanded={open}
        aria-controls={menuId}
        aria-haspopup="true"
        aria-label={open ? "Close navigation menu" : "Open navigation menu"}
        onPointerEnter={(event) => {
          // Only mouse hover should pull the menu open. Touch taps would
          // otherwise open on pointerenter and immediately toggle closed on
          // the following click.
          if (event.pointerType !== "mouse") return;
          if (trigger === "hover" && !suppressHoverRef.current) setOpen(true);
        }}
        onClick={() => setOpen((prev) => !prev)}
      >
        <svg
          className="pn-puller-svg"
          viewBox={`0 0 ${renderedWidth} ${tabHeight}`}
          preserveAspectRatio="none"
          aria-hidden="true"
          focusable="false"
        >
          <defs>
            <linearGradient id={svgFillId} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={panelBg} />
              <stop offset="100%" stopColor={panelBg} />
            </linearGradient>
            <linearGradient id={svgGlowId} x1="0" y1="0" x2="0" y2="1">
              <stop offset="36%" stopColor={accent} stopOpacity="0" />
              <stop offset="100%" stopColor={accent} stopOpacity="0.22" />
            </linearGradient>
          </defs>
          <polygon
            points={pullerPoints}
            fill={`url(#${svgFillId})`}
          />
          <polygon
            points={pullerPoints}
            fill={`url(#${svgGlowId})`}
          />
          <polyline
            className="pn-puller-outline"
            points={pullerOutline}
            fill="none"
            stroke={accent}
            strokeWidth="1"
            vectorEffect="non-scaling-stroke"
          />
        </svg>

        {hasBrand && (
          <span className="pn-brand" aria-hidden="true">
            {brand ?? (
              <>
                {logo && <span className="pn-brand-logo">{logo}</span>}
                {siteName && <span className="pn-brand-name">{siteName}</span>}
              </>
            )}
          </span>
        )}

        {showDash && (
          <span className="pn-dash" data-pulse={dashPulse ? "true" : "false"} />
        )}
      </button>

      <div
        className="pn-clip"
        style={{ height: open ? menuHeight : 0 }}
        aria-hidden={!open}
      >
        <ul
          id={menuId}
          className="pn-menu"
          role="menu"
          aria-label={ariaLabel}
          style={{
            height: menuHeight,
            // Set inline so a CSS minifier that drops one prefixed form
            // can't silently remove the glass effect.
            backdropFilter: "blur(16px)",
            WebkitBackdropFilter: "blur(16px)",
          }}
        >
          {items.map((item, index) => {
            const content = (
              <>
                {item.icon && (
                  <span
                    className="pn-icon"
                    style={
                      item.iconColor
                        ? ({ "--pn-icon": item.iconColor } as React.CSSProperties)
                        : undefined
                    }
                  >
                    {item.icon}
                  </span>
                )}
                <span>{item.label}</span>
                {item.badge && <span className="pn-badge">{item.badge}</span>}
              </>
            );
            const commonProps = {
              role: "menuitem",
              className: "pn-item",
              "data-active": item.active ? "true" : "false",
              tabIndex: open ? 0 : -1,
            } as const;

            return (
              <li key={`${item.label}-${index}`} className="pn-menu-item">
                {item.href ? (
                  <a
                    {...commonProps}
                    href={item.href}
                    onClick={(event) => handleItemClick(item, index, event)}
                  >
                    {content}
                  </a>
                ) : (
                  <button
                    {...commonProps}
                    type="button"
                    onClick={(event) => handleItemClick(item, index, event)}
                  >
                    {content}
                  </button>
                )}
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}

export default PullNav;
