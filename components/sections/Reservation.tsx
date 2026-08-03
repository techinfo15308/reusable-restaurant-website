import Image from "next/image";
import type { ReservationSection } from "@/types/restaurant";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import { cn } from "@/utils/cn";

interface ReservationProps {
  data: ReservationSection;
}

export function Reservation({ data }: ReservationProps) {
  const onImage = Boolean(data.image);

  return (
    <section
      id="reservation"
      className="relative overflow-hidden py-24 sm:py-32"
    >
      {data.image && (
        <>
          <Image
            src={data.image.src}
            alt={data.image.alt}
            fill
            sizes="100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-black/70" />
        </>
      )}
      <Container className={onImage ? "relative z-10" : undefined}>
        <Reveal className="mx-auto flex max-w-2xl flex-col items-center gap-6 text-center">
          {data.eyebrow && (
            <span className="text-sm font-semibold uppercase tracking-[0.2em] text-[var(--color-accent)]">
              {data.eyebrow}
            </span>
          )}
          <h2
            className={cn(
              "text-3xl font-semibold tracking-tight sm:text-4xl [font-family:var(--font-display)]",
              onImage ? "text-white" : "text-[var(--color-foreground)]",
            )}
          >
            {data.heading}
          </h2>
          {data.description && (
            <p
              className={cn(
                "text-lg",
                onImage ? "text-white/80" : "text-[var(--color-muted-foreground)]",
              )}
            >
              {data.description}
            </p>
          )}
          <div className="mt-2 flex flex-wrap items-center justify-center gap-4">
            {data.onlineBookingUrl && (
              <Button
                label="Reserve a Table"
                href={data.onlineBookingUrl}
                variant="primary"
                external
              />
            )}
            {data.phone && (
              <Button
                label={`Call ${data.phone}`}
                href={`tel:${data.phone}`}
                variant="outline"
                icon="phone"
                className={
                  onImage ? "border-white/40 text-white hover:bg-white/10" : undefined
                }
              />
            )}
          </div>
          {data.note && (
            <p
              className={cn(
                "text-sm",
                onImage ? "text-white/60" : "text-[var(--color-muted-foreground)]",
              )}
            >
              {data.note}
            </p>
          )}
        </Reveal>
      </Container>
    </section>
  );
}
