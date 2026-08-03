import {
  Cormorant_Garamond,
  DM_Sans,
  Fraunces,
  Inter,
  Lato,
  Playfair_Display,
} from "next/font/google";

/**
 * Curated premium font pairings, self-hosted via next/font for performance.
 *
 * next/font/google requires each font to be a static import, so arbitrary
 * per-business font choices aren't possible — instead a business picks a
 * preset id in its theme, and adding a new pairing means adding one entry
 * here (still zero changes to any component).
 */

const playfairDisplay = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});
const interSans = Inter({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-display",
  display: "swap",
});
const lato = Lato({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-body",
  display: "swap",
});

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});
const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

export const fontPresets = {
  "editorial-serif": {
    label: "Editorial Serif — Playfair Display + Inter",
    display: playfairDisplay,
    body: interSans,
  },
  "classic-trattoria": {
    label: "Classic Trattoria — Cormorant Garamond + Lato",
    display: cormorant,
    body: lato,
  },
  "modern-boutique": {
    label: "Modern Boutique — Fraunces + DM Sans",
    display: fraunces,
    body: dmSans,
  },
} as const;

export type FontPresetId = keyof typeof fontPresets;

export function getFontPreset(id: FontPresetId) {
  return fontPresets[id];
}

/**
 * Every preset defines the SAME CSS variable names (--font-display /
 * --font-body) on its `variable` class. That's intentional, not a collision:
 * exactly one preset's classes get applied per page (see the [restaurant]
 * layout, which reads `theme.fontPreset` from the data file), so whichever
 * preset is active is the only one defining those variables for that page.
 * Tailwind then just references `var(--font-display)` / `var(--font-body)`
 * without ever needing to know which preset is in play.
 */
export function fontClassNames(id: FontPresetId): string {
  const preset = fontPresets[id];
  return `${preset.display.variable} ${preset.body.variable}`;
}
