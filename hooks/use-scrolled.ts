"use client";

import { useEffect, useState } from "react";

/** True once the page has scrolled past `threshold` px. Used by Header to
 *  switch from a transparent hero overlay to a solid bar. */
export function useScrolled(threshold = 40): boolean {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > threshold);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [threshold]);

  return scrolled;
}
