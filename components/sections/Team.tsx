import Image from "next/image";
import type { TeamSection } from "@/types/restaurant";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";

interface TeamProps {
  data: TeamSection;
}

export function Team({ data }: TeamProps) {
  return (
    <section id="team" className="py-24 sm:py-32">
      <Container className="flex flex-col gap-12">
        <SectionHeading
          eyebrow={data.eyebrow}
          heading={data.heading}
          description={data.description}
        />
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-3">
          {data.members.map((member, index) => (
            <Reveal key={member.id} delay={(index % 3) * 0.1}>
              <div className="flex flex-col gap-4">
                <div className="relative aspect-4/5 overflow-hidden rounded-[var(--radius)]">
                  <Image
                    src={member.image.src}
                    alt={member.image.alt}
                    fill
                    sizes="(min-width: 1024px) 30vw, 90vw"
                    className="object-cover"
                  />
                </div>
                <div>
                  <h3 className="text-lg font-semibold [font-family:var(--font-display)]">
                    {member.name}
                  </h3>
                  <p className="text-sm text-[var(--color-accent)]">{member.role}</p>
                  {member.bio && (
                    <p className="mt-2 text-sm text-[var(--color-muted-foreground)]">
                      {member.bio}
                    </p>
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
