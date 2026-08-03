"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import type { RestaurantData } from "@/types/restaurant";
import { useScrolled } from "@/hooks/use-scrolled";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { cn } from "@/utils/cn";

interface HeaderProps {
  restaurant: RestaurantData;
}

export function Header({ restaurant }: HeaderProps) {
  const scrolled = useScrolled(40);
  const [open, setOpen] = useState(false);
  const { navigation, brand } = restaurant;
  const solid = scrolled || open;
  const logo = solid ? brand.logo.dark : brand.logo.light;

  return (
    <header
      className={cn(
        "transition-all duration-300",
        solid
          ? "bg-[var(--color-background)]/95 shadow-sm backdrop-blur-md"
          : "bg-transparent",
      )}
    >
      <Container className="flex h-20 items-center justify-between">
        <Link href="#home" className="relative z-10 flex items-center">
          <Image
            src={logo.src}
            alt={logo.alt}
            width={logo.width ?? 160}
            height={logo.height ?? 44}
            className="h-11 w-auto"
            priority
          />
        </Link>

        <nav className="hidden items-center gap-8 lg:flex">
          {navigation.links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                "text-sm font-medium tracking-wide transition-colors hover:text-[var(--color-accent)]",
                solid ? "text-[var(--color-foreground)]" : "text-white",
              )}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden lg:block">
          {navigation.cta && <Button {...navigation.cta} />}
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          className={cn(
            "relative z-10 flex h-10 w-10 items-center justify-center lg:hidden",
            solid ? "text-[var(--color-foreground)]" : "text-white",
          )}
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </Container>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="overflow-hidden bg-[var(--color-background)] lg:hidden"
          >
            <Container className="flex flex-col gap-4 py-6">
              {navigation.links.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="text-base font-medium text-[var(--color-foreground)]"
                >
                  {link.label}
                </Link>
              ))}
              {navigation.cta && (
                <Button {...navigation.cta} className="mt-2 w-full" />
              )}
            </Container>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
