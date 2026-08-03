import type { SVGProps } from "react";

/**
 * lucide-react no longer ships brand/logo marks (trademark reasons), so
 * social platform icons live here as small hand-authored, single-color
 * (currentColor) SVGs — simplified generic glyphs, not traced brand
 * artwork. `googleBusiness` intentionally has no mark here: it's rendered
 * with a generic lucide "star" icon by the component that consumes
 * SocialLinks, since a Google review profile is better represented as
 * "reviews" than as Google's (multi-color, trademarked) logo.
 */
export type SocialIconName =
  | "instagram"
  | "facebook"
  | "twitter"
  | "tiktok"
  | "youtube"
  | "linkedin"
  | "yelp"
  | "whatsapp";

function Instagram(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" {...props}>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

function Facebook(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
  );
}

function Twitter(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M4 4l16 16M20 4L4 20" />
    </svg>
  );
}

function TikTok(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M16 8.5a5.5 5.5 0 0 1-4-1.7V15a5 5 0 1 1-4-4.9" />
      <path d="M12 2h3.5A5.5 5.5 0 0 0 21 7.5" />
    </svg>
  );
}

function YouTube(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z" />
      <path d="M9.75 15.02l5.75-3.27-5.75-3.27v6.54z" fill="currentColor" stroke="none" />
    </svg>
  );
}

function LinkedIn(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4V9h4v1.5A6 6 0 0 1 16 8z" />
      <rect x="2" y="9" width="4" height="12" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

function Yelp(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M12 3v7M12 3l4 4M12 3L8 7M21 12h-7M21 12l-4-4M21 12l-4 4M12 21v-7M12 21l4-4M12 21l-4-4M3 12h7M3 12l4-4M3 12l4 4" />
    </svg>
  );
}

function WhatsApp(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M17.5 14.4c-.3-.1-1.7-.9-2-.9-.3-.1-.5-.1-.7.1-.2.3-.8.9-.9 1.1-.2.2-.3.2-.6.1-.3-.1-1.2-.5-2.3-1.5-.9-.8-1.4-1.7-1.6-2-.2-.3 0-.5.1-.6.1-.1.3-.3.4-.5.1-.1.2-.3.3-.4.1-.2 0-.4 0-.5 0-.1-.7-1.7-1-2.3-.2-.6-.4-.5-.6-.5h-.5c-.2 0-.5.1-.7.3-.3.3-1 1-1 2.4s1 2.8 1.2 3c.1.2 2 3.1 5 4.2.7.3 1.2.4 1.7.6.7.2 1.3.2 1.8.1.6-.1 1.7-.7 1.9-1.3.2-.7.2-1.2.2-1.3-.1-.2-.3-.3-.6-.4z" />
      <path d="M20.5 3.5A10.6 10.6 0 0 0 12.1 0C6.3 0 1.6 4.7 1.6 10.4c0 1.8.5 3.6 1.4 5.1L1.5 20.4a.4.4 0 0 0 .5.5l5-1.4a10.5 10.5 0 0 0 5.1 1.3h.1c5.8 0 10.5-4.7 10.5-10.4a10.3 10.3 0 0 0-2.2-6.9z" />
    </svg>
  );
}

const SOCIAL_ICONS: Record<SocialIconName, (props: SVGProps<SVGSVGElement>) => React.JSX.Element> = {
  instagram: Instagram,
  facebook: Facebook,
  twitter: Twitter,
  tiktok: TikTok,
  youtube: YouTube,
  linkedin: LinkedIn,
  yelp: Yelp,
  whatsapp: WhatsApp,
};

interface SocialIconProps extends SVGProps<SVGSVGElement> {
  name: SocialIconName;
  size?: number;
}

export function SocialIcon({ name, size = 18, ...props }: SocialIconProps) {
  const Component = SOCIAL_ICONS[name];
  return <Component width={size} height={size} {...props} />;
}
