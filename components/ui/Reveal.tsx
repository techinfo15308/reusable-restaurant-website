"use client";

import { motion, type Variants } from "framer-motion";
import type { ReactNode } from "react";

interface RevealProps {
  children: ReactNode;
  delay?: number;
  className?: string;
  direction?: "up" | "none";
}

const variants: Variants = {
  hidden: (direction: "up" | "none") => ({
    opacity: 0,
    y: direction === "up" ? 24 : 0,
  }),
  visible: { opacity: 1, y: 0 },
};

/** Shared scroll-reveal wrapper so every section gets the same premium
 *  fade/slide-in without repeating Framer Motion boilerplate everywhere. */
export function Reveal({
  children,
  delay = 0,
  className,
  direction = "up",
}: RevealProps) {
  return (
    <motion.div
      className={className}
      custom={direction}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-80px" }}
      variants={variants}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1], delay }}
    >
      {children}
    </motion.div>
  );
}
