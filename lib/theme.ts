import type { CSSProperties } from "react";
import type { Theme } from "@/types/restaurant";

const RADIUS_SCALE: Record<NonNullable<Theme["radius"]>, string> = {
  none: "0px",
  sm: "0.25rem",
  md: "0.5rem",
  lg: "0.75rem",
  xl: "1.25rem",
  full: "9999px",
};

/**
 * Maps a restaurant's theme onto CSS custom properties. Every Tailwind
 * utility that needs a themed color/radius reads the variable (e.g.
 * `bg-[var(--color-primary)]`) rather than a static class, so the exact
 * same component tree renders correctly under any business's palette.
 */
export function restaurantThemeStyle(theme: Theme): CSSProperties {
  const { colors } = theme;
  return {
    "--color-primary": colors.primary,
    "--color-primary-foreground": colors.primaryForeground,
    "--color-secondary": colors.secondary,
    "--color-secondary-foreground": colors.secondaryForeground,
    "--color-accent": colors.accent,
    "--color-accent-foreground": colors.accentForeground,
    "--color-background": colors.background,
    "--color-foreground": colors.foreground,
    "--color-muted": colors.muted,
    "--color-muted-foreground": colors.mutedForeground,
    "--color-border": colors.border,
    "--radius": RADIUS_SCALE[theme.radius ?? "md"],
  } as CSSProperties;
}
