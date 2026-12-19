/**
 * Mantra Design System — JS token constants.
 * Single source of truth for all inline-style color usage across components.
 * These values must stay in sync with the CSS custom properties in theme.css.
 */

export const colors = {
  /* Primary — Sage Green Identity */
  primary900: "#274418",   // headings, strongest text
  primary600: "#3f5932",   // body text, icons, UI elements
  primary300: "#8ec47a",   // borders, active indicators

  /* Secondary — Emotional Warmth */
  secondaryAction: "#ff92bc",  // CTA buttons, primary interaction
  secondarySoft:   "#ffa8ca",  // chips, hover states, badge fills

  /* Neutral — Surfaces & Text */
  neutralBg:      "#e2ecc9",   // page / screen background
  neutralSurface: "#f4f9ec",   // cards, modals, inputs
  neutralText:    "#2d4422",   // body copy, labels
  neutralMuted:   "#6b7a4a",   // eyebrows, placeholders, skip links

  /* Semantic — System Feedback */
  semanticSuccess: "#5a8a3f",  // connected, verified, completed
  semanticWarning: "#e8a030",  // gentle caution, missed check-ins
  semanticInfo:    "#8aa6d8",  // sync indicators, info accents
} as const;

export const gradients = {
  /* Bloom family — emotional softness (cards, overlays) */
  bloomCard:   "linear-gradient(106deg, #fff8e2 0%, #fdeced 100%)",
  bloomRadial: "radial-gradient(circle, rgba(255,168,202,0.22) 0%, transparent 68%)",

  /* Sage family — structural calm (backgrounds, surface cards) */
  sageBg:      "linear-gradient(180deg, #e2ecc9 0%, #d4e4b8 100%)",
  sageSurface: "linear-gradient(106deg, #f4f9ec 0%, #eaf3de 100%)",
} as const;

export const shadows = {
  cta:  "0 4px 20px rgba(255,140,175,0.42)",
  card: "0 2px 14px rgba(39,68,24,0.10), 0 1px 3px rgba(39,68,24,0.06)",
} as const;

/** Convenience: CTA button style object — use with spread */
export const ctaStyle = {
  background: colors.secondaryAction,
  color:      colors.primary900,
  boxShadow:  shadows.cta,
} as const;

/** Convenience: default card style object */
export const cardStyle = {
  background: gradients.bloomCard,
  boxShadow:  shadows.card,
} as const;
