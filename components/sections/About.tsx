import Image from "next/image";
import type { AboutSection } from "@/types/restaurant";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { Icon } from "@/components/ui/Icon";

interface AboutProps {
  data: AboutSection;
}

export function About({ data }: AboutProps) {
  return (
    <section id="about" className="py-24 sm:py-32">
      <Container className="grid grid-cols-1 items-center gap-16 lg:grid-cols-2">
        <Reveal>
          <div className="relative aspect-4/5 overflow-hidden rounded-[var(--radius)]">
            <Image
              src={data.image.src}
              alt={data.image.alt}
              fill
              sizes="(min-width: 1024px) 40vw, 100vw"
              className="object-cover"
            />
          </div>
        </Reveal>

        <Reveal delay={0.15}>
          <div className="flex flex-col gap-6">
            {data.eyebrow && (
              <span className="text-sm font-semibold uppercase tracking-[0.2em] text-[var(--color-accent)]">
                {data.eyebrow}
              </span>
            )}
            <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl [font-family:var(--font-display)]">
              {data.heading}
            </h2>
            <p className="text-lg leading-relaxed text-[var(--color-muted-foreground)]">
              {data.description}
            </p>

            {data.highlights && data.highlights.length > 0 && (
              <dl className="mt-4 grid grid-cols-2 gap-6 sm:grid-cols-3">
                {data.highlights.map((highlight) => (
                  <div key={highlight.label} className="flex flex-col gap-2">
                    {highlight.icon && (
                      <Icon name={highlight.icon} className="text-[var(--color-accent)]" />
                    )}
                    {highlight.value && (
                      <dd className="text-2xl font-semibold [font-family:var(--font-display)]">
                        {highlight.value}
                      </dd>
                    )}
                    <dt className="text-sm text-[var(--color-muted-foreground)]">
                      {highlight.label}
                    </dt>
                  </div>
                ))}
              </dl>
            )}
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
