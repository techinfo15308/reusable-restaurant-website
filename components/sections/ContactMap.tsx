import { Mail, MapPin, Phone } from "lucide-react";
import type { ContactInfo, MapConfig, OpeningHours } from "@/types/restaurant";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { formatDayLabel, formatTime } from "@/utils/format";

interface ContactMapProps {
  businessName: string;
  contact: ContactInfo;
  hours: OpeningHours;
  map?: MapConfig;
}

export function ContactMap({ businessName, contact, hours, map }: ContactMapProps) {
  return (
    <section id="contact" className="py-24 sm:py-32">
      <Container className="grid grid-cols-1 gap-12 lg:grid-cols-2">
        <Reveal>
          <div className="flex flex-col gap-8">
            <SectionHeading align="left" heading={`Visit ${businessName}`} />
            <div className="flex flex-col gap-4">
              <div className="flex items-start gap-3">
                <MapPin size={20} className="mt-0.5 shrink-0 text-[var(--color-accent)]" />
                <span>
                  {contact.address.line1}
                  {contact.address.line2 ? `, ${contact.address.line2}` : ""}
                  <br />
                  {contact.address.city}
                  {contact.address.state ? `, ${contact.address.state}` : ""}{" "}
                  {contact.address.postalCode}
                </span>
              </div>
              <a
                href={`tel:${contact.phone}`}
                className="flex items-center gap-3 transition-colors hover:text-[var(--color-accent)]"
              >
                <Phone size={20} className="shrink-0 text-[var(--color-accent)]" />
                {contact.phone}
              </a>
              {contact.email && (
                <a
                  href={`mailto:${contact.email}`}
                  className="flex items-center gap-3 transition-colors hover:text-[var(--color-accent)]"
                >
                  <Mail size={20} className="shrink-0 text-[var(--color-accent)]" />
                  {contact.email}
                </a>
              )}
            </div>
            <div className="flex flex-col gap-1 border-t border-[var(--color-border)] pt-6">
              {hours.entries.map((entry) => (
                <div key={entry.day} className="flex justify-between text-sm">
                  <span className="text-[var(--color-muted-foreground)]">
                    {formatDayLabel(entry.day)}
                  </span>
                  <span>
                    {entry.closed || !entry.open || !entry.close
                      ? "Closed"
                      : `${formatTime(entry.open)} – ${formatTime(entry.close)}`}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.15}>
          <div className="relative h-full min-h-[320px] w-full overflow-hidden rounded-[var(--radius)] bg-[var(--color-muted)]">
            {map?.embedUrl ? (
              <iframe
                src={map.embedUrl}
                className="h-full w-full"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title={`Map to ${businessName}`}
              />
            ) : (
              <div className="flex h-full items-center justify-center text-[var(--color-muted-foreground)]">
                Map unavailable
              </div>
            )}
            {map?.directionsUrl && (
              <a
                href={map.directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="absolute right-4 bottom-4 rounded-[var(--radius)] bg-[var(--color-background)] px-4 py-2 text-sm font-medium shadow-md transition-colors hover:text-[var(--color-accent)]"
              >
                Get Directions
              </a>
            )}
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
