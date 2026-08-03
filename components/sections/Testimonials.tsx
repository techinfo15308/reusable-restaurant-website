import Image from "next/image";
import { Star } from "lucide-react";
import type { TestimonialsSection } from "@/types/restaurant";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { Icon } from "@/components/ui/Icon";

interface TestimonialsProps {
  data: TestimonialsSection;
}

function initials(name: string): string {
  return name
    .split(" ")
    .map((part) => part[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
}

export function Testimonials({ data }: TestimonialsProps) {
  return (
    <section id="testimonials" className="bg-[var(--color-muted)] py-24 sm:py-32">
      <Container className="flex flex-col gap-12">
        <SectionHeading
          eyebrow={data.eyebrow}
          heading={data.heading}
          description={data.description}
        />

        {(data.averageRating || data.totalReviews) && (
          <div className="mx-auto flex items-center gap-2 text-sm text-[var(--color-muted-foreground)]">
            {data.averageRating && (
              <span className="flex items-center gap-1 font-semibold text-[var(--color-foreground)]">
                <Star
                  size={16}
                  className="fill-[var(--color-accent)] text-[var(--color-accent)]"
                />
                {data.averageRating.toFixed(1)}
              </span>
            )}
            {data.totalReviews && <span>from {data.totalReviews}+ reviews</span>}
          </div>
        )}

        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {data.items.map((testimonial, index) => (
            <Reveal key={testimonial.id} delay={(index % 6) * 0.08}>
              <figure className="flex h-full flex-col gap-4 rounded-[var(--radius)] bg-[var(--color-background)] p-8">
                <Icon name="quote" size={24} className="text-[var(--color-accent)]" />
                <blockquote className="flex-1 text-[var(--color-foreground)]">
                  &ldquo;{testimonial.quote}&rdquo;
                </blockquote>
                <figcaption className="flex items-center gap-3">
                  {testimonial.avatar ? (
                    <div className="relative h-10 w-10 overflow-hidden rounded-full">
                      <Image
                        src={testimonial.avatar.src}
                        alt={testimonial.avatar.alt}
                        fill
                        className="object-cover"
                      />
                    </div>
                  ) : (
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[var(--color-accent)] text-sm font-semibold text-[var(--color-accent-foreground)]">
                      {initials(testimonial.author)}
                    </div>
                  )}
                  <div>
                    <p className="text-sm font-semibold">{testimonial.author}</p>
                    {(testimonial.role || testimonial.source) && (
                      <p className="text-xs text-[var(--color-muted-foreground)]">
                        {testimonial.role}
                        {testimonial.role && testimonial.source ? " · " : ""}
                        {testimonial.source}
                      </p>
                    )}
                  </div>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
