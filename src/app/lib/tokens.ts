/**
 * Mantra Design System — JS token constants.
 * Single source of truth for all inline-style color usage across components.
 * Keep in sync with the CSS custom properties in theme.css.
 */

export const colors = {
  /* Primary — Sage System */
  primary900: "#243A1E",   // headings, primary text
  primary600: "#355A2A",   // buttons, emphasis states
  primary400: "#4F7A3B",   // icons, structure elements
  primary100: "#DDECC8",   // soft highlights, background accents

  /* Secondary — Emotional System */
  cta:  "#FF9DBE",   // main CTA buttons, key actions
  soft: "#FFC1D6",   // hover states, soft emotional highlights

  /* Neutral — Layout System */
  bg:      "#FFFBF3",  // page / screen background
  surface: "#F3F6EF",  // cards, containers
  border:  "#E7EDE3",  // dividers, borders
  muted:   "#8A8F86",  // secondary text

  /* Semantic — Status Only */
  success: "#5BA66F",
  warning: "#D97C7C",
  info:    "#7FA6D6",
} as const;

export const gradients = {
  /* Warm emotional — lily system, emotional cards */
  warm:         "linear-gradient(106deg, #FFFBF3 0%, #FFC1D6 100%)",
  warmRadial:   "radial-gradient(circle, rgba(255,193,214,0.28) 0%, transparent 68%)",
  /* Recovery — background transitions, structural surfaces */
  recovery:     "linear-gradient(180deg, #DDECC8 0%, #F3F6EF 100%)",
  surface:      "linear-gradient(106deg, #F3F6EF 0%, #DDECC8 100%)",
} as const;

export const shadows = {
  cta:  "0 4px 20px rgba(255,157,190,0.42)",
  card: "0 2px 14px rgba(36,58,30,0.10), 0 1px 3px rgba(36,58,30,0.06)",
} as const;

export const ctaStyle = {
  background: colors.cta,
  color:      colors.primary900,
  boxShadow:  shadows.cta,
} as const;

export const cardStyle = {
  background: gradients.warm,
  boxShadow:  shadows.card,
} as const;
