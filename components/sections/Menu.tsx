"use client";

import { useState } from "react";
import Image from "next/image";
import type { DietaryTag, MenuSection } from "@/types/restaurant";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Badge } from "@/components/ui/Badge";
import { Reveal } from "@/components/ui/Reveal";
import { cn } from "@/utils/cn";

interface MenuProps {
  data: MenuSection;
}

const DIETARY_LABEL: Record<DietaryTag, string> = {
  vegan: "Vegan",
  vegetarian: "Vegetarian",
  "gluten-free": "Gluten-Free",
  "dairy-free": "Dairy-Free",
  "nut-free": "Nut-Free",
  spicy: "Spicy",
  halal: "Halal",
  organic: "Organic",
};

export function Menu({ data }: MenuProps) {
  const [activeId, setActiveId] = useState(data.categories[0]?.id);
  const active =
    data.categories.find((category) => category.id === activeId) ??
    data.categories[0];

  return (
    <section id="menu" className="py-24 sm:py-32">
      <Container className="flex flex-col gap-12">
        <SectionHeading
          eyebrow={data.eyebrow}
          heading={data.heading}
          description={data.description}
        />

        {data.categories.length > 1 && (
          <div className="flex flex-wrap justify-center gap-2">
            {data.categories.map((category) => (
              <button
                key={category.id}
                type="button"
                onClick={() => setActiveId(category.id)}
                className={cn(
                  "rounded-[var(--radius)] px-5 py-2 text-sm font-medium transition-colors",
                  category.id === active?.id
                    ? "bg-[var(--color-primary)] text-[var(--color-primary-foreground)]"
                    : "bg-[var(--color-muted)] text-[var(--color-muted-foreground)] hover:bg-[var(--color-border)]",
                )}
              >
                {category.name}
              </button>
            ))}
          </div>
        )}

        {active && (
          <div className="mx-auto grid w-full max-w-4xl grid-cols-1 gap-x-12 gap-y-8 sm:grid-cols-2">
            {active.items.map((item, index) => (
              <Reveal
                key={item.id}
                delay={(index % 6) * 0.05}
                className="flex gap-4"
              >
                {item.image && (
                  <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-[var(--radius)]">
                    <Image
                      src={item.image.src}
                      alt={item.image.alt}
                      fill
                      sizes="80px"
                      className="object-cover"
                    />
                  </div>
                )}
                <div className="flex flex-1 flex-col gap-1">
                  <div className="flex items-baseline justify-between gap-4">
                    <h3 className="font-semibold [font-family:var(--font-display)]">
                      {item.name}
                    </h3>
                    <span className="whitespace-nowrap font-semibold text-[var(--color-accent)]">
                      {item.price}
                    </span>
                  </div>
                  {item.description && (
                    <p className="text-sm text-[var(--color-muted-foreground)]">
                      {item.description}
                    </p>
                  )}
                  {(item.dietary?.length || item.isPopular || item.isNew) && (
                    <div className="mt-1 flex flex-wrap gap-1.5">
                      {item.isPopular && <Badge variant="solid">Popular</Badge>}
                      {item.isNew && <Badge variant="outline">New</Badge>}
                      {item.dietary?.map((tag) => (
                        <Badge key={tag} variant="muted">
                          {DIETARY_LABEL[tag]}
                        </Badge>
                      ))}
                    </div>
                  )}
                </div>
              </Reveal>
            ))}
          </div>
        )}

        {data.downloadPdfUrl && (
          <div className="mx-auto">
            <a
              href={data.downloadPdfUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm font-medium text-[var(--color-accent)] underline underline-offset-4"
            >
              Download full menu (PDF)
            </a>
          </div>
        )}
      </Container>
    </section>
  );
}
