import Image from "next/image";
import type { SpecialOffersSection } from "@/types/restaurant";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { Badge } from "@/components/ui/Badge";

interface SpecialOffersProps {
  data: SpecialOffersSection;
}

export function SpecialOffers({ data }: SpecialOffersProps) {
  return (
    <section id="offers" className="py-24 sm:py-32">
      <Container className="flex flex-col gap-12">
        <SectionHeading
          eyebrow={data.eyebrow}
          heading={data.heading}
          description={data.description}
        />
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2">
          {data.offers.map((offer, index) => (
            <Reveal key={offer.id} delay={index * 0.1}>
              <div className="group relative overflow-hidden rounded-[var(--radius)]">
                {offer.image ? (
                  <div className="relative aspect-16/10 w-full">
                    <Image
                      src={offer.image.src}
                      alt={offer.image.alt}
                      fill
                      sizes="(min-width: 640px) 50vw, 100vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent" />
                  </div>
                ) : null}
                <div
                  className={
                    offer.image
                      ? "absolute inset-x-0 bottom-0 flex flex-col gap-2 p-6 text-white"
                      : "flex flex-col gap-2 rounded-[var(--radius)] border border-[var(--color-border)] p-6"
                  }
                >
                  <h3 className="text-xl font-semibold [font-family:var(--font-display)]">
                    {offer.title}
                  </h3>
                  <p
                    className={
                      offer.image ? "text-white/80" : "text-[var(--color-muted-foreground)]"
                    }
                  >
                    {offer.description}
                  </p>
                  <div className="mt-1 flex items-center gap-3">
                    {offer.code && <Badge variant="solid">{offer.code}</Badge>}
                    {offer.validUntil && (
                      <span className="text-xs opacity-80">
                        Valid until {offer.validUntil}
                      </span>
                    )}
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
