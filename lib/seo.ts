import type { Metadata } from "next";
import type { DayOfWeek, RestaurantData } from "@/types/restaurant";

/**
 * Dynamic SEO generation. Nothing here is business-specific — every field
 * comes from RestaurantData. A new restaurant gets full SEO (title,
 * description, OG/Twitter cards, JSON-LD) for free just by having a
 * populated `seo` block in its data file.
 */

export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export function restaurantUrl(restaurant: RestaurantData): string {
  return `${SITE_URL}/demo/${restaurant.slug}`;
}

export function buildMetadata(restaurant: RestaurantData): Metadata {
  const { seo, business } = restaurant;
  const url = restaurantUrl(restaurant);
  const ogImage = seo.ogImage ?? restaurant.hero.backgroundImage;

  return {
    title: seo.title,
    description: seo.description,
    keywords: seo.keywords,
    metadataBase: new URL(SITE_URL),
    alternates: { canonical: url },
    robots: seo.noIndex
      ? { index: false, follow: false }
      : { index: true, follow: true },
    openGraph: {
      type: "website",
      url,
      title: seo.title,
      description: seo.description,
      siteName: business.name,
      images: [{ url: ogImage.src, alt: ogImage.alt }],
    },
    twitter: {
      card: "summary_large_image",
      title: seo.title,
      description: seo.description,
      images: [ogImage.src],
      site: seo.twitterHandle,
    },
  };
}

const SCHEMA_DAY: Record<DayOfWeek, string> = {
  monday: "https://schema.org/Monday",
  tuesday: "https://schema.org/Tuesday",
  wednesday: "https://schema.org/Wednesday",
  thursday: "https://schema.org/Thursday",
  friday: "https://schema.org/Friday",
  saturday: "https://schema.org/Saturday",
  sunday: "https://schema.org/Sunday",
};

function openingHoursSpecification(restaurant: RestaurantData) {
  return restaurant.hours.entries
    .filter((entry) => !entry.closed && entry.open && entry.close)
    .map((entry) => ({
      "@type": "OpeningHoursSpecification",
      dayOfWeek: SCHEMA_DAY[entry.day],
      opens: entry.open,
      closes: entry.close,
    }));
}

/** Restaurant schema.org type — a subtype of LocalBusiness/FoodEstablishment,
 *  so this single block satisfies both "Restaurant schema" and "Local
 *  Business schema" from the spec without duplicating fields. */
export function buildRestaurantSchema(
  restaurant: RestaurantData,
): Record<string, unknown> {
  const { business, contact, map, seo, structuredData } = restaurant;

  return {
    "@context": "https://schema.org",
    "@type": "Restaurant",
    name: business.name,
    description: business.description,
    url: restaurantUrl(restaurant),
    telephone: contact.phone,
    ...(business.priceRange ? { priceRange: business.priceRange } : {}),
    ...(business.cuisine ? { servesCuisine: business.cuisine } : {}),
    image: (seo.ogImage ?? restaurant.hero.backgroundImage).src,
    address: {
      "@type": "PostalAddress",
      streetAddress: contact.address.line1,
      addressLocality: contact.address.city,
      ...(contact.address.state ? { addressRegion: contact.address.state } : {}),
      ...(contact.address.postalCode
        ? { postalCode: contact.address.postalCode }
        : {}),
      addressCountry: contact.address.country,
    },
    ...(map
      ? {
          geo: {
            "@type": "GeoCoordinates",
            latitude: map.lat,
            longitude: map.lng,
          },
        }
      : {}),
    openingHoursSpecification: openingHoursSpecification(restaurant),
    ...(structuredData?.restaurantSchemaExtra ?? {}),
  };
}

export function buildBreadcrumbSchema(
  restaurant: RestaurantData,
): Record<string, unknown> {
  const url = restaurantUrl(restaurant);
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
      {
        "@type": "ListItem",
        position: 2,
        name: "Demos",
        item: `${SITE_URL}/demo`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: restaurant.business.name,
        item: url,
      },
    ],
  };
}

export function buildJsonLd(restaurant: RestaurantData): string {
  return JSON.stringify([
    buildRestaurantSchema(restaurant),
    buildBreadcrumbSchema(restaurant),
  ]);
}
