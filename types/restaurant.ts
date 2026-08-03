import type { IconName } from "./icons";
import type { FontPresetId } from "@/config/fonts";

/**
 * The complete data model for a single business site.
 *
 * This file is the contract between data and UI: every field a component can
 * possibly render must exist here first. Components read from `RestaurantData`
 * — they never hardcode business content. Adding a business means writing a
 * new `data/restaurants/{slug}.ts` that satisfies this interface; it never
 * means touching a component.
 */

export interface ImageAsset {
  src: string;
  alt: string;
  width?: number;
  height?: number;
}

export interface ButtonData {
  label: string;
  href: string;
  variant?: "primary" | "secondary" | "outline" | "ghost";
  icon?: IconName;
  external?: boolean;
}

// ---------------------------------------------------------------------------
// Business information & brand
// ---------------------------------------------------------------------------

export interface BusinessInfo {
  slug: string;
  name: string;
  legalName?: string;
  tagline: string;
  description: string;
  /** Literal today because this is the restaurant template; future templates
   *  add their own industry literal rather than widening this to `string`. */
  industry: "restaurant";
  cuisine?: string[];
  priceRange?: "$" | "$$" | "$$$" | "$$$$";
  foundedYear?: number;
  currency?: string;
}

export interface BrandIdentity {
  logo: {
    light: ImageAsset;
    dark: ImageAsset;
    mark?: ImageAsset;
  };
}

export interface ThemeColors {
  primary: string;
  primaryForeground: string;
  secondary: string;
  secondaryForeground: string;
  accent: string;
  accentForeground: string;
  background: string;
  foreground: string;
  muted: string;
  mutedForeground: string;
  border: string;
}

export interface Theme {
  colors: ThemeColors;
  fontPreset: FontPresetId;
  radius?: "none" | "sm" | "md" | "lg" | "xl" | "full";
}

// ---------------------------------------------------------------------------
// Navigation
// ---------------------------------------------------------------------------

export interface NavLink {
  label: string;
  href: string;
}

export interface Navigation {
  links: NavLink[];
  cta?: ButtonData;
}

// ---------------------------------------------------------------------------
// Hero
// ---------------------------------------------------------------------------

export interface HeroSection {
  eyebrow?: string;
  headline: string;
  subheadline?: string;
  description?: string;
  backgroundImage: ImageAsset;
  buttons?: ButtonData[];
  badges?: string[];
  stats?: { label: string; value: string }[];
}

// ---------------------------------------------------------------------------
// About & story
// ---------------------------------------------------------------------------

export interface AboutHighlight {
  icon?: IconName;
  label: string;
  value?: string;
}

export interface AboutSection {
  eyebrow?: string;
  heading: string;
  description: string;
  image: ImageAsset;
  highlights?: AboutHighlight[];
}

export interface StorySection {
  eyebrow?: string;
  heading: string;
  paragraphs: string[];
  image: ImageAsset;
  signature?: {
    name: string;
    title: string;
    image?: ImageAsset;
  };
}

// ---------------------------------------------------------------------------
// Features
// ---------------------------------------------------------------------------

export interface Feature {
  icon?: IconName;
  title: string;
  description: string;
}

export interface FeaturesSection {
  eyebrow?: string;
  heading: string;
  description?: string;
  items: Feature[];
}

// ---------------------------------------------------------------------------
// Menu
// ---------------------------------------------------------------------------

export type DietaryTag =
  | "vegan"
  | "vegetarian"
  | "gluten-free"
  | "dairy-free"
  | "nut-free"
  | "spicy"
  | "halal"
  | "organic";

export interface MenuItem {
  id: string;
  name: string;
  description?: string;
  price: string;
  image?: ImageAsset;
  dietary?: DietaryTag[];
  isPopular?: boolean;
  isNew?: boolean;
}

export interface MenuCategory {
  id: string;
  name: string;
  description?: string;
  items: MenuItem[];
}

export interface MenuSection {
  eyebrow?: string;
  heading: string;
  description?: string;
  categories: MenuCategory[];
  downloadPdfUrl?: string;
}

// ---------------------------------------------------------------------------
// Gallery
// ---------------------------------------------------------------------------

export interface GallerySection {
  eyebrow?: string;
  heading: string;
  description?: string;
  images: ImageAsset[];
}

// ---------------------------------------------------------------------------
// Testimonials
// ---------------------------------------------------------------------------

export interface Testimonial {
  id: string;
  quote: string;
  author: string;
  role?: string;
  rating?: number;
  avatar?: ImageAsset;
  source?: string;
}

export interface TestimonialsSection {
  eyebrow?: string;
  heading: string;
  description?: string;
  items: Testimonial[];
  averageRating?: number;
  totalReviews?: number;
}

// ---------------------------------------------------------------------------
// FAQs
// ---------------------------------------------------------------------------

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

export interface FAQSection {
  eyebrow?: string;
  heading: string;
  description?: string;
  items: FAQItem[];
}

// ---------------------------------------------------------------------------
// Reservation
// ---------------------------------------------------------------------------

export interface ReservationSection {
  eyebrow?: string;
  heading: string;
  description?: string;
  image?: ImageAsset;
  phone?: string;
  onlineBookingUrl?: string;
  partySizeMax?: number;
  note?: string;
}

// ---------------------------------------------------------------------------
// Opening hours
// ---------------------------------------------------------------------------

export type DayOfWeek =
  | "monday"
  | "tuesday"
  | "wednesday"
  | "thursday"
  | "friday"
  | "saturday"
  | "sunday";

export interface OpeningHoursEntry {
  day: DayOfWeek;
  open?: string;
  close?: string;
  closed?: boolean;
  note?: string;
}

export interface OpeningHours {
  timezone?: string;
  entries: OpeningHoursEntry[];
}

// ---------------------------------------------------------------------------
// Team
// ---------------------------------------------------------------------------

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  bio?: string;
  image: ImageAsset;
}

export interface TeamSection {
  eyebrow?: string;
  heading: string;
  description?: string;
  members: TeamMember[];
}

// ---------------------------------------------------------------------------
// Social & contact
// ---------------------------------------------------------------------------

export interface SocialLinks {
  instagram?: string;
  facebook?: string;
  twitter?: string;
  tiktok?: string;
  youtube?: string;
  linkedin?: string;
  yelp?: string;
  googleBusiness?: string;
  whatsapp?: string;
}

export interface Address {
  line1: string;
  line2?: string;
  city: string;
  state?: string;
  postalCode?: string;
  country: string;
}

export interface ContactInfo {
  address: Address;
  phone: string;
  email?: string;
}

export interface MapConfig {
  embedUrl?: string;
  lat: number;
  lng: number;
  zoom?: number;
  directionsUrl?: string;
}

// ---------------------------------------------------------------------------
// SEO
// ---------------------------------------------------------------------------

export interface SEOMetadata {
  title: string;
  description: string;
  keywords?: string[];
  ogImage?: ImageAsset;
  twitterHandle?: string;
  noIndex?: boolean;
}

/** Manual escape hatch for JSON-LD fields the auto-generator (lib/seo.ts)
 *  doesn't cover. Structured data is derived from the rest of RestaurantData
 *  by default — this only exists for one-off overrides. */
export interface StructuredDataOverrides {
  restaurantSchemaExtra?: Record<string, unknown>;
}

// ---------------------------------------------------------------------------
// Footer, CTA, promo, offers, events
// ---------------------------------------------------------------------------

export interface FooterColumn {
  heading: string;
  links: NavLink[];
}

export interface FooterSection {
  description?: string;
  columns?: FooterColumn[];
  newsletter?: {
    heading: string;
    description?: string;
  };
}

export interface CTASection {
  eyebrow?: string;
  heading: string;
  description?: string;
  buttons: ButtonData[];
  backgroundImage?: ImageAsset;
}

export interface PromoBanner {
  enabled: boolean;
  message: string;
  link?: ButtonData;
}

export interface SpecialOffer {
  id: string;
  title: string;
  description: string;
  image?: ImageAsset;
  validUntil?: string;
  code?: string;
}

export interface SpecialOffersSection {
  eyebrow?: string;
  heading: string;
  description?: string;
  offers: SpecialOffer[];
}

export interface RestaurantEvent {
  id: string;
  title: string;
  description: string;
  date: string;
  time?: string;
  image?: ImageAsset;
  ctaButton?: ButtonData;
}

export interface EventsSection {
  eyebrow?: string;
  heading: string;
  description?: string;
  events: RestaurantEvent[];
}

// ---------------------------------------------------------------------------
// Root
// ---------------------------------------------------------------------------

export interface RestaurantData {
  slug: string;
  business: BusinessInfo;
  brand: BrandIdentity;
  theme: Theme;
  navigation: Navigation;
  hero: HeroSection;
  about?: AboutSection;
  story?: StorySection;
  features?: FeaturesSection;
  menu?: MenuSection;
  gallery?: GallerySection;
  testimonials?: TestimonialsSection;
  faqs?: FAQSection;
  reservation?: ReservationSection;
  hours: OpeningHours;
  team?: TeamSection;
  social?: SocialLinks;
  contact: ContactInfo;
  map?: MapConfig;
  seo: SEOMetadata;
  structuredData?: StructuredDataOverrides;
  footer: FooterSection;
  cta?: CTASection;
  promoBanner?: PromoBanner;
  specialOffers?: SpecialOffersSection;
  events?: EventsSection;
}
