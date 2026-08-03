import Image from "next/image";
import type { StorySection } from "@/types/restaurant";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";

interface StoryProps {
  data: StorySection;
}

export function Story({ data }: StoryProps) {
  return (
    <section id="story" className="bg-[var(--color-muted)] py-24 sm:py-32">
      <Container className="grid grid-cols-1 items-center gap-16 lg:grid-cols-2">
        <Reveal className="order-2 lg:order-1">
          <div className="flex flex-col gap-6">
            {data.eyebrow && (
              <span className="text-sm font-semibold uppercase tracking-[0.2em] text-[var(--color-accent)]">
                {data.eyebrow}
              </span>
            )}
            <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl [font-family:var(--font-display)]">
              {data.heading}
            </h2>
            <div className="flex flex-col gap-4 text-lg leading-relaxed text-[var(--color-muted-foreground)]">
              {data.paragraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>
            {data.signature && (
              <div className="mt-4 flex items-center gap-4">
                {data.signature.image && (
                  <div className="relative h-14 w-14 overflow-hidden rounded-full">
                    <Image
                      src={data.signature.image.src}
                      alt={data.signature.image.alt}
                      fill
                      className="object-cover"
                    />
                  </div>
                )}
                <div>
                  <p className="font-semibold [font-family:var(--font-display)]">
                    {data.signature.name}
                  </p>
                  <p className="text-sm text-[var(--color-muted-foreground)]">
                    {data.signature.title}
                  </p>
                </div>
              </div>
            )}
          </div>
        </Reveal>

        <Reveal delay={0.15} className="order-1 lg:order-2">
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
      </Container>
    </section>
  );
}
