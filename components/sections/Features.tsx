import type { FeaturesSection } from "@/types/restaurant";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { Icon } from "@/components/ui/Icon";

interface FeaturesProps {
  data: FeaturesSection;
}

export function Features({ data }: FeaturesProps) {
  return (
    <section id="features" className="py-24 sm:py-32">
      <Container className="flex flex-col gap-16">
        <SectionHeading
          eyebrow={data.eyebrow}
          heading={data.heading}
          description={data.description}
        />
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {data.items.map((feature, index) => (
            <Reveal key={feature.title} delay={(index % 3) * 0.08}>
              <div className="flex h-full flex-col gap-4 rounded-[var(--radius)] border border-[var(--color-border)] p-8">
                {feature.icon && (
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[var(--color-muted)] text-[var(--color-accent)]">
                    <Icon name={feature.icon} size={22} />
                  </div>
                )}
                <h3 className="text-lg font-semibold [font-family:var(--font-display)]">
                  {feature.title}
                </h3>
                <p className="text-[var(--color-muted-foreground)]">
                  {feature.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
