import Image from "next/image";
import { CalendarDays } from "lucide-react";
import type { EventsSection } from "@/types/restaurant";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";

interface EventsProps {
  data: EventsSection;
}

export function Events({ data }: EventsProps) {
  return (
    <section id="events" className="bg-[var(--color-muted)] py-24 sm:py-32">
      <Container className="flex flex-col gap-12">
        <SectionHeading
          eyebrow={data.eyebrow}
          heading={data.heading}
          description={data.description}
        />
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
          {data.events.map((event, index) => (
            <Reveal key={event.id} delay={index * 0.1}>
              <div className="flex flex-col gap-4 overflow-hidden rounded-[var(--radius)] bg-[var(--color-background)] sm:flex-row">
                {event.image && (
                  <div className="relative h-48 w-full shrink-0 sm:h-auto sm:w-48">
                    <Image
                      src={event.image.src}
                      alt={event.image.alt}
                      fill
                      sizes="(min-width: 640px) 12rem, 100vw"
                      className="object-cover"
                    />
                  </div>
                )}
                <div className="flex flex-1 flex-col gap-3 p-6">
                  <div className="flex items-center gap-2 text-sm font-medium text-[var(--color-accent)]">
                    <CalendarDays size={16} />
                    <span>
                      {event.date}
                      {event.time ? ` · ${event.time}` : ""}
                    </span>
                  </div>
                  <h3 className="text-lg font-semibold [font-family:var(--font-display)]">
                    {event.title}
                  </h3>
                  <p className="text-sm text-[var(--color-muted-foreground)]">
                    {event.description}
                  </p>
                  {event.ctaButton && (
                    <Button {...event.ctaButton} className="mt-auto self-start" />
                  )}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
