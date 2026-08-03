import Image from "next/image";
import type { CTASection } from "@/types/restaurant";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";

interface CTAProps {
  data: CTASection;
}

export function CTA({ data }: CTAProps) {
  return (
    <section className="relative overflow-hidden py-24">
      {data.backgroundImage ? (
        <>
          <Image
            src={data.backgroundImage.src}
            alt={data.backgroundImage.alt}
            fill
            sizes="100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-black/70" />
        </>
      ) : (
        <div className="absolute inset-0 bg-[var(--color-primary)]" />
      )}
      <Container className="relative z-10">
        <Reveal className="mx-auto flex max-w-2xl flex-col items-center gap-6 text-center text-white">
          {data.eyebrow && (
            <span className="text-sm font-semibold uppercase tracking-[0.2em] text-[var(--color-accent)]">
              {data.eyebrow}
            </span>
          )}
          <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl [font-family:var(--font-display)]">
            {data.heading}
          </h2>
          {data.description && (
            <p className="text-lg text-white/80">{data.description}</p>
          )}
          <div className="mt-2 flex flex-wrap items-center justify-center gap-4">
            {data.buttons.map((button) => (
              <Button key={button.label} {...button} />
            ))}
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
