import Image from "next/image";
import Link from "next/link";
import { MapPin, Phone, Mail, Star } from "lucide-react";
import type { RestaurantData } from "@/types/restaurant";
import type { SocialIconName } from "@/components/ui/SocialIcon";
import { SocialIcon } from "@/components/ui/SocialIcon";
import { Container } from "@/components/ui/Container";
import { formatDayLabel, formatTime } from "@/utils/format";

interface FooterProps {
  restaurant: RestaurantData;
}

const SOCIAL_ORDER: SocialIconName[] = [
  "instagram",
  "facebook",
  "tiktok",
  "youtube",
  "linkedin",
  "twitter",
  "whatsapp",
  "yelp",
];

export function Footer({ restaurant }: FooterProps) {
  const { business, brand, contact, hours, social, footer, navigation } =
    restaurant;
  const year = new Date().getFullYear();
  const socialEntries = social
    ? SOCIAL_ORDER.filter((platform) => social[platform]).map((platform) => ({
        platform,
        href: social[platform] as string,
      }))
    : [];

  return (
    <footer className="bg-[var(--color-secondary)] text-[var(--color-secondary-foreground)]">
      <Container className="grid grid-cols-1 gap-12 py-16 sm:grid-cols-2 lg:grid-cols-4">
        <div className="flex flex-col gap-4 sm:col-span-2 lg:col-span-1">
          <Image
            src={brand.logo.light.src}
            alt={brand.logo.light.alt}
            width={brand.logo.light.width ?? 160}
            height={brand.logo.light.height ?? 44}
            className="h-11 w-auto"
          />
          {footer.description && (
            <p className="text-sm text-[var(--color-secondary-foreground)]/70">
              {footer.description}
            </p>
          )}
          {socialEntries.length > 0 && (
            <div className="mt-2 flex items-center gap-3">
              {socialEntries.map(({ platform, href }) => (
                <a
                  key={platform}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={platform}
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-white/20 text-current transition-colors hover:border-[var(--color-accent)] hover:text-[var(--color-accent)]"
                >
                  <SocialIcon name={platform} size={16} />
                </a>
              ))}
              {social?.googleBusiness && (
                <a
                  href={social.googleBusiness}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Google reviews"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-white/20 text-current transition-colors hover:border-[var(--color-accent)] hover:text-[var(--color-accent)]"
                >
                  <Star size={16} />
                </a>
              )}
            </div>
          )}
        </div>

        {footer.columns?.map((column) => (
          <div key={column.heading} className="flex flex-col gap-3">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-[var(--color-secondary-foreground)]/50">
              {column.heading}
            </h3>
            {column.links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm text-[var(--color-secondary-foreground)]/80 transition-colors hover:text-[var(--color-accent)]"
              >
                {link.label}
              </Link>
            ))}
          </div>
        ))}

        {!footer.columns && navigation.links.length > 0 && (
          <div className="flex flex-col gap-3">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-[var(--color-secondary-foreground)]/50">
              Navigate
            </h3>
            {navigation.links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm text-[var(--color-secondary-foreground)]/80 transition-colors hover:text-[var(--color-accent)]"
              >
                {link.label}
              </Link>
            ))}
          </div>
        )}

        <div className="flex flex-col gap-3">
          <h3 className="text-sm font-semibold uppercase tracking-wider text-[var(--color-secondary-foreground)]/50">
            Visit
          </h3>
          <div className="flex items-start gap-2 text-sm text-[var(--color-secondary-foreground)]/80">
            <MapPin size={16} className="mt-0.5 shrink-0" />
            <span>
              {contact.address.line1}
              {contact.address.line2 ? `, ${contact.address.line2}` : ""},{" "}
              {contact.address.city}
              {contact.address.state ? `, ${contact.address.state}` : ""}
            </span>
          </div>
          <a
            href={`tel:${contact.phone}`}
            className="flex items-center gap-2 text-sm text-[var(--color-secondary-foreground)]/80 transition-colors hover:text-[var(--color-accent)]"
          >
            <Phone size={16} className="shrink-0" />
            {contact.phone}
          </a>
          {contact.email && (
            <a
              href={`mailto:${contact.email}`}
              className="flex items-center gap-2 text-sm text-[var(--color-secondary-foreground)]/80 transition-colors hover:text-[var(--color-accent)]"
            >
              <Mail size={16} className="shrink-0" />
              {contact.email}
            </a>
          )}
          <ul className="mt-1 flex flex-col gap-1 text-sm text-[var(--color-secondary-foreground)]/60">
            {hours.entries.map((entry) => (
              <li key={entry.day} className="flex justify-between gap-4">
                <span>{formatDayLabel(entry.day)}</span>
                <span>
                  {entry.closed || !entry.open || !entry.close
                    ? "Closed"
                    : `${formatTime(entry.open)} – ${formatTime(entry.close)}`}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </Container>

      <div className="border-t border-white/10">
        <Container className="flex flex-col items-center justify-between gap-2 py-6 text-xs text-[var(--color-secondary-foreground)]/50 sm:flex-row">
          <p>
            © {year} {business.legalName ?? business.name}. All rights
            reserved.
          </p>
        </Container>
      </div>
    </footer>
  );
}
