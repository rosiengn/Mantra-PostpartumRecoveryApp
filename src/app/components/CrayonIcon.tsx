import { useId } from "react";

/**
 * Crayon-styled icon set for Mantra.
 *
 * Every icon is drawn as a simple, recognisable line figure on a 24×24 grid.
 * A shared SVG turbulence/displacement filter wobbles the otherwise-clean
 * paths so they read as waxy, hand-drawn crayon strokes. Rounded caps + a soft
 * translucent fill in the same hue complete the childlike, warm look that fits
 * the app's calming maternal tone.
 */

export type CrayonIconName =
  // emotional radar axes
  | "anxious"
  | "energy"
  | "appetite"
  | "recovery"
  | "sleep"
  | "overwhelmed"
  | "invisible"
  | "lonely"
  // trend cards
  | "moon"
  | "bolt"
  | "heart"
  // stage-guide feature cards
  | "plate"
  | "rest"
  // eat & drink
  | "droplet"
  | "teacup"
  | "smoothie"
  | "milk"
  | "fish"
  | "salad"
  | "beans"
  | "chocolate"
  // exercise
  | "lotus"
  | "walk"
  | "stretch"
  | "breath"
  // weather (mood trend)
  | "sun"
  | "cloudy"
  | "rain"
  // check-in emotions
  | "fog"
  | "neutral"
  | "thought"
  | "leaf"
  // support / contact
  | "phone"
  | "message"
  | "handshake"
  // misc
  | "stethoscope"
  | "flower"
  | "checklist";

type IconRenderer = (color: string, fill: string) => JSX.Element;

const S = {
  strokeWidth: 1.8,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  fill: "none",
};

const ICONS: Record<CrayonIconName, IconRenderer> = {
  // ── emotional radar axes ───────────────────────────────────────────────
  anxious: (c, f) => (
    <g stroke={c} {...S}>
      <circle cx="12" cy="12.5" r="7.5" fill={f} />
      <path d="M7.5 11.5 Q9 10.2 10.3 11.3" />
      <path d="M13.7 11.3 Q15 10.2 16.5 11.5" />
      <path d="M8.5 16 Q10 14.6 12 15.4 Q14 16.2 15.5 15" />
      <path d="M18.5 5 Q20 7.5 18.5 9 Q17 7.5 18.5 5 Z" fill={f} />
    </g>
  ),
  energy: (c, f) => (
    <g stroke={c} {...S}>
      <path d="M13.5 2.5 L6 13 H11 L9.8 21.5 L18 10 H12.6 L13.5 2.5 Z" fill={f} />
    </g>
  ),
  appetite: (c, f) => (
    <g stroke={c} {...S}>
      <circle cx="12" cy="12" r="7.5" fill={f} />
      <path d="M7.5 10.5 Q9 9 10.5 10.5" />
      <path d="M13.5 10.5 Q15 9 16.5 10.5" />
      <path d="M8 13.5 Q12 17.5 16 13.5" />
      <path d="M10.5 15.5 Q12 18 13.5 15.5" />
    </g>
  ),
  recovery: (c, f) => (
    <g stroke={c} {...S}>
      <rect x="3.5" y="9" width="17" height="6" rx="3" transform="rotate(-45 12 12)" fill={f} />
      <circle cx="11" cy="11" r="0.6" fill={c} />
      <circle cx="13" cy="13" r="0.6" fill={c} />
      <circle cx="13" cy="11" r="0.6" fill={c} />
      <circle cx="11" cy="13" r="0.6" fill={c} />
    </g>
  ),
  sleep: (c, f) => (
    <g stroke={c} {...S}>
      <path d="M17.5 14 A7 7 0 1 1 10 5 A5.5 5.5 0 0 0 17.5 14 Z" fill={f} />
      <path d="M14.5 4 H18 L14.5 7.5 H18" />
    </g>
  ),
  overwhelmed: (c, f) => (
    <g stroke={c} {...S}>
      <path d="M3.5 9 Q6.5 6 9.5 9 T15.5 9 T20.5 9" fill={f} fillOpacity="0.4" />
      <path d="M3.5 13.5 Q6.5 10.5 9.5 13.5 T15.5 13.5 T20.5 13.5" />
      <path d="M3.5 17.5 Q6.5 14.5 9.5 17.5 T15.5 17.5 T20.5 17.5" />
    </g>
  ),
  invisible: (c, f) => (
    <g stroke={c} {...S}>
      <path d="M6.5 17 A4 4 0 0 1 6.5 9.2 A5.2 5.2 0 0 1 16.3 8.5 A3.6 3.6 0 0 1 17 17 Z" fill={f} />
      <circle cx="10" cy="13" r="0.7" fill={c} />
      <circle cx="14" cy="13" r="0.7" fill={c} />
    </g>
  ),
  lonely: (c, f) => (
    <g stroke={c} {...S}>
      <path d="M12 19.5 C12 19.5 4.5 14.5 4.5 9.3 C4.5 6.8 6.4 5.3 8.3 5.3 C9.9 5.3 11.2 6.4 12 7.6 C12.8 6.4 14.1 5.3 15.7 5.3 C17.6 5.3 19.5 6.8 19.5 9.3 C19.5 14.5 12 19.5 12 19.5 Z" fill={f} />
    </g>
  ),

  // ── trend cards ────────────────────────────────────────────────────────
  moon: (c, f) => (
    <g stroke={c} {...S}>
      <path d="M18 14.5 A7.5 7.5 0 1 1 10 5 A6 6 0 0 0 18 14.5 Z" fill={f} />
    </g>
  ),
  bolt: (c, f) => (
    <g stroke={c} {...S}>
      <path d="M13.5 2.5 L6 13 H11 L9.8 21.5 L18 10 H12.6 L13.5 2.5 Z" fill={f} />
    </g>
  ),
  heart: (c, f) => (
    <g stroke={c} {...S}>
      <path d="M12 19.5 C12 19.5 4.5 14.5 4.5 9.3 C4.5 6.8 6.4 5.3 8.3 5.3 C9.9 5.3 11.2 6.4 12 7.6 C12.8 6.4 14.1 5.3 15.7 5.3 C17.6 5.3 19.5 6.8 19.5 9.3 C19.5 14.5 12 19.5 12 19.5 Z" fill={f} />
    </g>
  ),

  // ── stage-guide feature cards ──────────────────────────────────────────
  plate: (c, f) => (
    <g stroke={c} {...S}>
      <circle cx="12" cy="12" r="7" fill={f} />
      <circle cx="12" cy="12" r="3.8" />
      <path d="M3 6 V10 M2 6 V10 M4 6 V10 M3 10 V18" />
      <path d="M21 6 Q19.5 8 20 11 V18" />
    </g>
  ),
  rest: (c, f) => (
    <g stroke={c} {...S}>
      <circle cx="12" cy="6" r="2.4" fill={f} />
      <path d="M5.5 17.5 Q12 9.5 18.5 17.5" fill={f} fillOpacity="0.4" />
      <path d="M5 18.5 Q12 21.5 19 18.5" />
    </g>
  ),

  // ── eat & drink ────────────────────────────────────────────────────────
  droplet: (c, f) => (
    <g stroke={c} {...S}>
      <path d="M12 3 C12 3 6 11 6 15 A6 6 0 0 0 18 15 C18 11 12 3 12 3 Z" fill={f} />
      <path d="M9 15 A3 3 0 0 0 11 18" />
    </g>
  ),
  teacup: (c, f) => (
    <g stroke={c} {...S}>
      <path d="M5 11 H16 V13.5 A5.5 5.5 0 0 1 5 13.5 Z" fill={f} />
      <path d="M16 11.5 A2.6 2.6 0 0 1 16 16.5" />
      <path d="M5 19.5 H16" />
      <path d="M8.5 8 Q9.5 6.5 8.5 5" />
      <path d="M12 8 Q13 6.5 12 5" />
    </g>
  ),
  smoothie: (c, f) => (
    <g stroke={c} {...S}>
      <path d="M6.5 7 H17.5 L15.8 20 H8.2 Z" fill={f} />
      <path d="M7.3 11 H16.7" />
      <path d="M14.5 4 L12.5 19" />
    </g>
  ),
  milk: (c, f) => (
    <g stroke={c} {...S}>
      <path d="M6.5 5 H17.5 L15.8 20 H8.2 Z" fill={f} />
      <path d="M7.6 11 H16.4" />
      <path d="M9 5 L8.5 2.5 H15.5 L15 5" />
    </g>
  ),
  fish: (c, f) => (
    <g stroke={c} {...S}>
      <path d="M4 12 C7 7 14 7 17 12 C14 17 7 17 4 12 Z" fill={f} />
      <path d="M17 12 L21.5 8 V16 Z" fill={f} />
      <circle cx="7.5" cy="11" r="0.8" fill={c} />
    </g>
  ),
  salad: (c, f) => (
    <g stroke={c} {...S}>
      <path d="M3.5 12 H20.5 A8.5 8.5 0 0 1 3.5 12 Z" fill={f} />
      <path d="M8 11 Q7 7.5 10 6.5 Q11 9.5 8 11 Z" />
      <path d="M13 11 Q13 7 16 7.5 Q15.5 10.5 13 11 Z" />
      <circle cx="11" cy="9.5" r="1.3" />
    </g>
  ),
  beans: (c, f) => (
    <g stroke={c} {...S}>
      <path d="M6 11 Q4.5 8.5 7 7.5 Q9.5 8.5 8.5 11 Q7 12 6 11 Z" fill={f} />
      <path d="M12 13 Q10.5 10.5 13 9.5 Q15.5 10.5 14.5 13 Q13 14 12 13 Z" fill={f} />
      <path d="M9 16 Q7.5 13.5 10 12.5 Q12.5 13.5 11.5 16 Q10 17 9 16 Z" fill={f} />
    </g>
  ),
  chocolate: (c, f) => (
    <g stroke={c} {...S}>
      <rect x="6" y="4" width="12" height="16" rx="1.8" fill={f} />
      <path d="M12 4.5 V19.5 M6.5 9.5 H17.5 M6.5 14.5 H17.5" />
    </g>
  ),

  // ── exercise ───────────────────────────────────────────────────────────
  lotus: (c, f) => (
    <g stroke={c} {...S}>
      <circle cx="12" cy="6" r="2.4" fill={f} />
      <path d="M12 9 Q8 12 6 16 Q9 15 12 14 Q15 15 18 16 Q16 12 12 9 Z" fill={f} fillOpacity="0.4" />
      <path d="M5 18.5 Q12 21.5 19 18.5" />
    </g>
  ),
  walk: (c, f) => (
    <g stroke={c} {...S}>
      <circle cx="13" cy="4.5" r="2" fill={f} />
      <path d="M13 7 L11.5 13 M11.5 13 L8.5 20 M11.5 13 L15 18" />
      <path d="M11.5 9.5 L8 11 M11.5 9.5 L15.5 11" />
    </g>
  ),
  stretch: (c, f) => (
    <g stroke={c} {...S}>
      <circle cx="12" cy="4.5" r="2" fill={f} />
      <path d="M12 7 V14 M12 14 L9 20 M12 14 L15 20" />
      <path d="M12 8.5 L8 4.5 M12 8.5 L16 4.5" />
    </g>
  ),
  breath: (c, f) => (
    <g stroke={c} {...S}>
      <path d="M3.5 8 H13.5 A2 2 0 1 0 11.5 6" />
      <path d="M3.5 12 H17 A2.5 2.5 0 1 1 14.5 14.5" />
      <path d="M3.5 16 H11 A2 2 0 1 1 9 18" />
    </g>
  ),

  // ── weather (mood trend) ───────────────────────────────────────────────
  sun: (c, f) => (
    <g stroke={c} {...S}>
      <circle cx="12" cy="12" r="4.5" fill={f} />
      <path d="M12 3 V5 M12 19 V21 M3 12 H5 M19 12 H21 M5.5 5.5 L7 7 M17 17 L18.5 18.5 M18.5 5.5 L17 7 M7 17 L5.5 18.5" />
    </g>
  ),
  cloudy: (c, f) => (
    <g stroke={c} {...S}>
      <circle cx="9" cy="8.5" r="3.5" fill={f} />
      <path d="M5 7 V4.5 M5 7 M2.5 8.5 M14 8.5 H15.5 M3.5 5 L4.5 6" />
      <path d="M8.5 19 A4 4 0 0 1 8.5 11.2 A5 5 0 0 1 18 10.8 A3.5 3.5 0 0 1 18 19 Z" fill={f} />
    </g>
  ),
  rain: (c, f) => (
    <g stroke={c} {...S}>
      <path d="M7.5 14 A4 4 0 0 1 7.5 6.2 A5 5 0 0 1 17 5.8 A3.5 3.5 0 0 1 17 14 Z" fill={f} />
      <path d="M8 17 L7 19.5 M12 17 L11 19.5 M16 17 L15 19.5" />
    </g>
  ),

  // ── check-in emotions ──────────────────────────────────────────────────
  fog: (c, f) => (
    <g stroke={c} {...S}>
      <path d="M4 8 H17 M3 11.5 H20 M5 15 H18 M4 18.5 H15" />
    </g>
  ),
  neutral: (c, f) => (
    <g stroke={c} {...S}>
      <circle cx="12" cy="12" r="7.5" fill={f} />
      <circle cx="9" cy="10.5" r="0.7" fill={c} />
      <circle cx="15" cy="10.5" r="0.7" fill={c} />
      <path d="M8.5 15 H15.5" />
    </g>
  ),
  thought: (c, f) => (
    <g stroke={c} {...S}>
      <path d="M6 12 A5 4.5 0 1 1 11.5 16 H8 A3 3 0 0 1 6 12 Z" fill={f} />
      <circle cx="6.5" cy="18" r="1.2" fill={f} />
      <circle cx="4" cy="20.5" r="0.7" fill={f} />
    </g>
  ),
  leaf: (c, f) => (
    <g stroke={c} {...S}>
      <path d="M5 19 C5 11 10 5 19 5 C19 13 14 19 5 19 Z" fill={f} />
      <path d="M5 19 Q12 13 17 7" />
    </g>
  ),

  // ── support / contact ──────────────────────────────────────────────────
  phone: (c, f) => (
    <g stroke={c} {...S}>
      <path d="M5 4 H9 L11 9 L8.5 11 A9 9 0 0 0 13 15.5 L15 13 L20 15 V19 A1.5 1.5 0 0 1 18.5 20.5 C10.5 20 4 13.5 3.5 5.5 A1.5 1.5 0 0 1 5 4 Z" fill={f} />
    </g>
  ),
  message: (c, f) => (
    <g stroke={c} {...S}>
      <path d="M4 5 H20 V16 H10 L6 19.5 V16 H4 Z" fill={f} />
      <path d="M8 9.5 H16 M8 12.5 H13" />
    </g>
  ),
  handshake: (c, f) => (
    <g stroke={c} {...S}>
      <path d="M2.5 9 L7 7 L12 9.5 L16 7.5 L21.5 10 V15 L17 16.5 L12 13" fill={f} />
      <path d="M12 9.5 L9 12 A1.6 1.6 0 0 0 11.2 14.3 L12 13.5 L14 15.5 A1.5 1.5 0 0 0 16.2 13.3" />
      <path d="M2.5 9 V15 L5 16" />
    </g>
  ),

  // ── misc ───────────────────────────────────────────────────────────────
  stethoscope: (c, f) => (
    <g stroke={c} {...S}>
      <path d="M6 4 V9.5 A5.5 5.5 0 0 0 17 9.5 V4" />
      <path d="M11.5 15 V17.5 A3 3 0 0 0 17.5 17.5 V15.5" />
      <circle cx="18.5" cy="14" r="2" fill={f} />
    </g>
  ),
  flower: (c, f) => (
    <g stroke={c} {...S}>
      <circle cx="12" cy="12" r="2.4" fill={f} />
      <ellipse cx="12" cy="6.5" rx="2.4" ry="3.2" fill={f} fillOpacity="0.5" />
      <ellipse cx="12" cy="17.5" rx="2.4" ry="3.2" fill={f} fillOpacity="0.5" />
      <ellipse cx="6.5" cy="12" rx="3.2" ry="2.4" fill={f} fillOpacity="0.5" />
      <ellipse cx="17.5" cy="12" rx="3.2" ry="2.4" fill={f} fillOpacity="0.5" />
    </g>
  ),
  checklist: (c, f) => (
    <g stroke={c} {...S}>
      <rect x="5" y="3.5" width="14" height="17" rx="2" fill={f} />
      <path d="M8 8.5 L9.5 10 L12 7" />
      <path d="M8 14 L9.5 15.5 L12 12.5" />
      <path d="M14 9 H16.5 M14 14.5 H16.5" />
    </g>
  ),
};

/**
 * Contextual, hand-drawn colour palette — true object colours, not UI accents.
 * Each entry pairs a rough crayon `stroke` with a soft watercolour `fill` from
 * the *same* colour family, so every icon reads as a warm, emotional sketch
 * (water = blue, heart = warm red, leaf = green …) rather than a flat green/pink
 * outline. Callers may still pass an explicit `color` to force a tint (e.g. the
 * active/selected highlight state).
 */
const ICON_PALETTE: Record<CrayonIconName, { stroke: string; fill: string }> = {
  // emotional radar axes
  anxious:     { stroke: "#e0894a", fill: "#f8ddbb" }, // worried amber
  energy:      { stroke: "#e6a91f", fill: "#fbe8a6" }, // golden spark
  appetite:    { stroke: "#e3744f", fill: "#f7d0c0" }, // warm coral
  recovery:    { stroke: "#cf9a6a", fill: "#f0dcc6" }, // soft bandage tan
  sleep:       { stroke: "#7b6fc4", fill: "#dbd5f1" }, // night indigo
  overwhelmed: { stroke: "#3f9bb0", fill: "#c2e4ea" }, // flooding teal
  invisible:   { stroke: "#8f86b0", fill: "#ddd8ec" }, // faded lavender-grey
  lonely:      { stroke: "#6f86b8", fill: "#cfdaef" }, // quiet blue
  // trend cards
  moon:        { stroke: "#7b6fc4", fill: "#dbd5f1" }, // indigo night
  bolt:        { stroke: "#e6a91f", fill: "#fbe8a6" }, // golden energy
  heart:       { stroke: "#e0556f", fill: "#f7c6d0" }, // warm red
  // stage-guide feature cards
  plate:       { stroke: "#c8743e", fill: "#f1d2b6" }, // terracotta
  rest:        { stroke: "#6f9e57", fill: "#d0e4c1" }, // calm green
  // eat & drink
  droplet:     { stroke: "#3f9bd0", fill: "#c2e1f4" }, // water blue
  teacup:      { stroke: "#b07a4a", fill: "#edd7c0" }, // warm tea brown
  smoothie:    { stroke: "#d65f8e", fill: "#f7cadb" }, // berry pink
  milk:        { stroke: "#7fa0c0", fill: "#dae5f0" }, // cool milk blue
  fish:        { stroke: "#e08a6a", fill: "#f7d6c6" }, // salmon
  salad:       { stroke: "#5ea03f", fill: "#cbe7b8" }, // leafy green
  beans:       { stroke: "#b85a3e", fill: "#f0cabb" }, // red-bean
  chocolate:   { stroke: "#8a5a3a", fill: "#dabfa9" }, // cocoa
  // exercise
  lotus:       { stroke: "#8a6fc0", fill: "#ddd0f1" }, // serene purple
  walk:        { stroke: "#3f9d8e", fill: "#c2e4dd" }, // fresh teal
  stretch:     { stroke: "#e3744f", fill: "#f7d0c0" }, // warm coral
  breath:      { stroke: "#56a6c8", fill: "#c8e5f1" }, // airy sky blue
  // weather (mood trend)
  sun:         { stroke: "#e8962a", fill: "#ffe49a" }, // sunshine
  cloudy:      { stroke: "#7f93a8", fill: "#dae2ea" }, // grey cloud
  rain:        { stroke: "#5a8fc0", fill: "#c8ddf1" }, // rain blue
  // check-in emotions
  fog:         { stroke: "#94a0a8", fill: "#dee4e8" }, // misty grey
  neutral:     { stroke: "#d9a23e", fill: "#f5deaf" }, // soft amber
  thought:     { stroke: "#8a86c0", fill: "#dcd9f1" }, // dreamy lavender
  leaf:        { stroke: "#5ea03f", fill: "#cbe7b8" }, // natural green
  // support / contact
  phone:       { stroke: "#3f9d6e", fill: "#c2e4d0" }, // call green
  message:     { stroke: "#5a8fc0", fill: "#c8ddf1" }, // chat blue
  handshake:   { stroke: "#c08a50", fill: "#edd7c0" }, // warm tan
  // misc
  stethoscope: { stroke: "#3f8fb0", fill: "#c2dcea" }, // clinical teal
  flower:      { stroke: "#e0709a", fill: "#f7cfdd" }, // pink petals
  checklist:   { stroke: "#5e9e57", fill: "#d0e4c1" }, // green check
};

export function CrayonIcon({
  name,
  size = 24,
  color,
  fill,
  className,
  style,
}: {
  name: CrayonIconName;
  size?: number;
  /** force a single tint (e.g. an active/selected state); omit for the icon's
   *  natural, contextual colour */
  color?: string;
  /** soft interior fill; defaults to the icon's pastel, or a tint of `color` */
  fill?: string;
  className?: string;
  style?: React.CSSProperties;
}) {
  const uid = useId().replace(/:/g, "");
  const filterId = `crayon-${uid}`;
  const palette = ICON_PALETTE[name];
  const stroke = color ?? palette.stroke;
  const softFill = fill ?? (color ? `${color}26` : palette.fill);
  const render = ICONS[name];

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      className={className}
      style={style}
      aria-hidden="true"
    >
      <defs>
        {/* crayon texture: fractal noise + displacement gives the rough,
            slightly imperfect waxy line variation */}
        <filter id={filterId} x="-30%" y="-30%" width="160%" height="160%">
          <feTurbulence type="fractalNoise" baseFrequency="0.05" numOctaves="5" seed="7" result="noise" />
          <feDisplacementMap in="SourceGraphic" in2="noise" scale="1.9" xChannelSelector="R" yChannelSelector="G" />
        </filter>
      </defs>
      <g filter={`url(#${filterId})`}>{render(stroke, softFill)}</g>
    </svg>
  );
}
