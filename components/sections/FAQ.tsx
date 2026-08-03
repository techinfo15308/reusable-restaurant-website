"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import type { FAQSection } from "@/types/restaurant";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { cn } from "@/utils/cn";

interface FAQProps {
  data: FAQSection;
}

export function FAQ({ data }: FAQProps) {
  const [openId, setOpenId] = useState<string | null>(data.items[0]?.id ?? null);

  return (
    <section id="faq" className="py-24 sm:py-32">
      <Container size="narrow" className="flex flex-col gap-12">
        <SectionHeading
          eyebrow={data.eyebrow}
          heading={data.heading}
          description={data.description}
        />

        <div className="flex flex-col divide-y divide-[var(--color-border)] border-y border-[var(--color-border)]">
          {data.items.map((item) => {
            const open = item.id === openId;
            return (
              <div key={item.id}>
                <button
                  type="button"
                  onClick={() => setOpenId(open ? null : item.id)}
                  aria-expanded={open}
                  className="flex w-full items-center justify-between gap-4 py-6 text-left"
                >
                  <span className="text-lg font-medium [font-family:var(--font-display)]">
                    {item.question}
                  </span>
                  <ChevronDown
                    size={20}
                    className={cn(
                      "shrink-0 transition-transform duration-300",
                      open && "rotate-180",
                    )}
                  />
                </button>
                <AnimatePresence initial={false}>
                  {open && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: "easeInOut" }}
                      className="overflow-hidden"
                    >
                      <p className="pb-6 text-[var(--color-muted-foreground)]">
                        {item.answer}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
