import type { HTMLAttributes } from "react";
import { cn } from "@/utils/cn";

interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: "solid" | "outline" | "muted";
}

const VARIANTS: Record<NonNullable<BadgeProps["variant"]>, string> = {
  solid: "bg-[var(--color-accent)] text-[var(--color-accent-foreground)]",
  outline:
    "border border-[var(--color-border)] text-[var(--color-foreground)]",
  muted: "bg-[var(--color-muted)] text-[var(--color-muted-foreground)]",
};

export function Badge({ variant = "muted", className, ...props }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-[var(--radius)] px-3 py-1 text-xs font-medium",
        VARIANTS[variant],
        className,
      )}
      {...props}
    />
  );
}
