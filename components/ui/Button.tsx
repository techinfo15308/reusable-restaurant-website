import Link from "next/link";
import type { ButtonData } from "@/types/restaurant";
import { cn } from "@/utils/cn";
import { Icon } from "./Icon";

const VARIANTS: Record<NonNullable<ButtonData["variant"]>, string> = {
  primary:
    "bg-[var(--color-primary)] text-[var(--color-primary-foreground)] hover:opacity-90",
  secondary:
    "bg-[var(--color-secondary)] text-[var(--color-secondary-foreground)] hover:opacity-90",
  outline:
    "border border-[var(--color-border)] text-[var(--color-foreground)] hover:bg-[var(--color-muted)]",
  ghost:
    "text-[var(--color-foreground)] hover:bg-[var(--color-muted)]",
};

interface ButtonProps extends ButtonData {
  className?: string;
}

export function Button({
  label,
  href,
  variant = "primary",
  icon,
  external,
  className,
}: ButtonProps) {
  const isExternal = external ?? /^https?:\/\//.test(href);
  const classes = cn(
    "inline-flex items-center justify-center gap-2 rounded-[var(--radius)] px-6 py-3 text-sm font-semibold tracking-wide transition-all duration-300",
    VARIANTS[variant],
    className,
  );

  const content = (
    <>
      <span>{label}</span>
      {icon && <Icon name={icon} size={16} />}
    </>
  );

  if (isExternal) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={classes}>
        {content}
      </a>
    );
  }

  return (
    <Link href={href} className={classes}>
      {content}
    </Link>
  );
}
