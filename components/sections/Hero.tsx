"use client";

import Image from "next/image";
import { motion, type Variants } from "framer-motion";
import { ChevronDown } from "lucide-react";
import type { HeroSection } from "@/types/restaurant";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";

interface HeroProps {
  data: HeroSection;
}

const container: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12, delayChildren: 0.2 } },
};

const item: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
  },
};

export function Hero({ data }: HeroProps) {
  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center justify-center overflow-hidden"
    >
      <Image
        src={data.backgroundImage.src}
        alt={data.backgroundImage.alt}
        fill
        priority
        sizes="100vw"
        className="object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-black/30" />

      <Container className="relative z-10">
        <motion.div
          initial="hidden"
          animate="visible"
          variants={container}
          className="mx-auto flex max-w-3xl flex-col items-center gap-6 pt-20 text-center text-white"
        >
          {data.eyebrow && (
            <motion.span
              variants={item}
              className="text-sm font-semibold uppercase tracking-[0.3em] text-[var(--color-accent)]"
            >
              {data.eyebrow}
            </motion.span>
          )}
          <motion.h1
            variants={item}
            className="text-5xl leading-[1.05] font-semibold tracking-tight sm:text-6xl lg:text-7xl [font-family:var(--font-display)]"
          >
            {data.headline}
          </motion.h1>
          {data.subheadline && (
            <motion.p
              variants={item}
              className="text-xl text-white/85 [font-family:var(--font-display)]"
            >
              {data.subheadline}
            </motion.p>
          )}
          {data.description && (
            <motion.p variants={item} className="max-w-xl text-base text-white/70">
              {data.description}
            </motion.p>
          )}
          {data.buttons && data.buttons.length > 0 && (
            <motion.div
              variants={item}
              className="mt-2 flex flex-wrap items-center justify-center gap-4"
            >
              {data.buttons.map((button) => (
                <Button key={button.label} {...button} />
              ))}
            </motion.div>
          )}
          {data.badges && data.badges.length > 0 && (
            <motion.div
              variants={item}
              className="mt-4 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs tracking-widest text-white/60 uppercase"
            >
              {data.badges.map((badge) => (
                <span key={badge}>{badge}</span>
              ))}
            </motion.div>
          )}
        </motion.div>

        {data.stats && data.stats.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.8 }}
            className="mx-auto mt-16 grid max-w-2xl grid-cols-2 gap-8 border-t border-white/20 pt-8 text-center text-white sm:grid-cols-4"
          >
            {data.stats.map((stat) => (
              <div key={stat.label} className="flex flex-col gap-1">
                <span className="text-2xl font-semibold sm:text-3xl [font-family:var(--font-display)]">
                  {stat.value}
                </span>
                <span className="text-xs tracking-wider text-white/60 uppercase">
                  {stat.label}
                </span>
              </div>
            ))}
          </motion.div>
        )}
      </Container>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, y: [0, 8, 0] }}
        transition={{
          opacity: { delay: 1.2, duration: 0.6 },
          y: { delay: 1.6, duration: 1.8, repeat: Infinity, ease: "easeInOut" },
        }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white/70"
      >
        <ChevronDown size={28} />
      </motion.div>
    </section>
  );
}
