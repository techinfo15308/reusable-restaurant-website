"use client";

import { useState } from "react";
import Link from "next/link";
import { X } from "lucide-react";
import type { PromoBanner } from "@/types/restaurant";

interface PromoBannerBarProps {
  banner: PromoBanner;
}

export function PromoBannerBar({ banner }: PromoBannerBarProps) {
  const [dismissed, setDismissed] = useState(false);
  if (!banner.enabled || dismissed) return null;

  return (
    <div className="flex items-center justify-center gap-3 bg-[var(--color-accent)] px-4 py-2.5 text-center text-sm font-medium text-[var(--color-accent-foreground)]">
      <p>
        {banner.message}
        {banner.link && (
          <Link
            href={banner.link.href}
            className="ml-2 underline underline-offset-2"
          >
            {banner.link.label}
          </Link>
        )}
      </p>
      <button
        type="button"
        onClick={() => setDismissed(true)}
        aria-label="Dismiss"
        className="absolute right-4 opacity-80 hover:opacity-100"
      >
        <X size={16} />
      </button>
    </div>
  );
}
