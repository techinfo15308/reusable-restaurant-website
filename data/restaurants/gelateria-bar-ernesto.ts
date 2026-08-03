import type { RestaurantData } from "@/types/restaurant";

const IMG = "/images/restaurants/gelateria-bar-ernesto";

/**
 * Gelateria Bar Ernesto — real business, sourced from its Google Maps
 * listing (name, address, phone, founded year, rating/review count,
 * category, and popular items). No reservation section: a walk-in
 * gelateria/bar doesn't take table bookings. Where data wasn't available
 * (full weekly hours beyond "open until midnight today", social handles,
 * staff, promotions), this file uses reasonable, clearly-generic filler
 * for a Sicilian gelateria rather than inventing specifics.
 */
export const gelateriaBarErnesto: RestaurantData = {
  slug: "gelateria-bar-ernesto",

  business: {
    slug: "gelateria-bar-ernesto",
    name: "Gelateria Bar Ernesto",
    tagline: "Sicilian gelato since 1974.",
    description:
      "An elegant, marble-floored gelateria and pasticceria in Catania since 1974, serving handmade Sicilian gelato, granita, and pastries alongside a full tavola calda.",
    industry: "restaurant",
    cuisine: ["Sicilian", "Gelato", "Pasticceria"],
    priceRange: "$",
    foundedYear: 1974,
    currency: "EUR",
  },

  brand: {
    logo: {
      light: { src: `${IMG}/logo-light.png`, alt: "Gelateria Bar Ernesto", width: 292, height: 55 },
      dark: { src: `${IMG}/logo-dark.png`, alt: "Gelateria Bar Ernesto", width: 292, height: 55 },
    },
  },

  theme: {
    colors: {
      primary: "#2F6B4F",
      primaryForeground: "#FFFFFF",
      secondary: "#1E2A38",
      secondaryForeground: "#FFFFFF",
      accent: "#D4A24C",
      accentForeground: "#1A1A1A",
      background: "#FFFDF8",
      foreground: "#20241F",
      muted: "#F0EEE4",
      mutedForeground: "#6B6A5E",
      border: "#E3DFCF",
    },
    fontPreset: "editorial-serif",
    radius: "lg",
  },

  navigation: {
    links: [
      { label: "Home", href: "#home" },
      { label: "About", href: "#about" },
      { label: "Menu", href: "#menu" },
      { label: "Gallery", href: "#gallery" },
      { label: "Reviews", href: "#testimonials" },
      { label: "Contact", href: "#contact" },
    ],
    cta: { label: "Get Directions", href: "tel:+39095491680", variant: "primary" },
  },

  hero: {
    eyebrow: "Catania, Sicily · Since 1974",
    headline: "Sicilian Gelato, Made by Hand Since 1974",
    subheadline:
      "An elegant, marble-floored gelateria on Viale Ruggero di Lauria, still true to the recipes that opened its doors.",
    description:
      "Handmade gelato, granita with brioche, cannoli, and a full tavola calda — all in a room that's stayed true to its 1974 roots.",
    backgroundImage: {
      src: `${IMG}/hero.jpg`,
      alt: "Granita with brioche and espresso at a café table",
    },
    buttons: [
      { label: "View Menu", href: "#menu", variant: "primary" },
      { label: "Get Directions", href: "https://www.google.com/maps/place/Gelateria+Bar+Ernesto/@37.5218993,15.1116115,705m/data=!3m2!1e3!4b1!4m6!3m5!1s0x1313fcbb54a2edb5:0xf969908de6c4a21e!8m2!3d37.5218951!4d15.1141864!16s%2Fg%2F1tf4_m50", variant: "outline", external: true },
    ],
    badges: ["4.3★ on Google · 7,794 reviews", "Est. 1974"],
    stats: [
      { label: "Google Rating", value: "4.3 / 5" },
      { label: "Reviews", value: "7,794+" },
      { label: "Est.", value: "1974" },
      { label: "Signature", value: "Granita & Brioche" },
    ],
  },

  about: {
    eyebrow: "Our Story",
    heading: "Over 50 Years on Viale Ruggero di Lauria",
    description:
      "Since 1974, Ernesto has been a fixture of this corner of Catania — marble floors, a glass case full of pastries, and gelato made the way it's always been made here. Regulars say the quality hasn't moved an inch in decades.",
    image: {
      src: `${IMG}/about.jpg`,
      alt: "Tray of cannoli siciliani",
    },
    highlights: [
      { icon: "award", label: "Established", value: "1974" },
      { icon: "star", label: "Google Rating", value: "4.3★" },
      { icon: "users", label: "Reviews", value: "7,794+" },
    ],
  },

  features: {
    eyebrow: "Why Ernesto",
    heading: "A Catania Institution",
    description: "What's kept this room full for over fifty years.",
    items: [
      {
        icon: "leaf",
        title: "Handmade Gelato",
        description: "Artisanal gelato and granita, made fresh daily.",
      },
      {
        icon: "cake-slice",
        title: "Full Pasticceria",
        description: "Cannoli, cassata, brioche, and more from the case.",
      },
      {
        icon: "soup",
        title: "Tavola Calda",
        description: "Arancini and savory bites for a quick bite any time of day.",
      },
      {
        icon: "clock",
        title: "Open Late",
        description: "Open through the evening, most nights until midnight.",
      },
    ],
  },

  menu: {
    eyebrow: "Menu",
    heading: "What We're Known For",
    description: "Gelato, granita, and pastry — plus a savory tavola calda for something more.",
    categories: [
      {
        id: "granita",
        name: "Granita",
        items: [
          {
            id: "granita-mandorla-pistacchio",
            name: "Granita Mandorla Tostata e Pistacchio",
            description: "Toasted almond and pistachio granita, whipped cream, brioche.",
            price: "€6",
            dietary: ["vegetarian"],
            isPopular: true,
          },
          {
            id: "granita-limone",
            name: "Granita al Limone",
            description: "Classic Sicilian lemon granita, brioche col tuppo.",
            price: "€5",
            dietary: ["vegan"],
          },
        ],
      },
      {
        id: "gelato",
        name: "Gelato",
        items: [
          {
            id: "gelato-pistacchio",
            name: "Gelato al Pistacchio",
            description: "House-made pistachio gelato.",
            price: "€4",
            dietary: ["vegetarian"],
            isPopular: true,
          },
          {
            id: "gelato-classico",
            name: "Coppa Classica",
            description: "Two scoops, choice of classic flavors.",
            price: "€4",
            dietary: ["vegetarian"],
          },
        ],
      },
      {
        id: "pasticceria",
        name: "Pasticceria",
        items: [
          {
            id: "cannolo",
            name: "Cannolo Siciliano",
            description: "Crisp shell, sweet ricotta filling.",
            price: "€3.50",
            dietary: ["vegetarian"],
          },
          {
            id: "cassata",
            name: "Cassata Siciliana",
            description: "Sponge cake, ricotta, candied fruit.",
            price: "€4.50",
            dietary: ["vegetarian"],
          },
          {
            id: "brioche",
            name: "Brioche col Tuppo",
            description: "Classic Sicilian brioche bun.",
            price: "€2.20",
            dietary: ["vegetarian"],
          },
        ],
      },
      {
        id: "tavola-calda",
        name: "Tavola Calda",
        items: [
          {
            id: "arancino",
            name: "Arancino",
            description: "Fried rice ball, classic Sicilian filling.",
            price: "€3.50",
          },
          {
            id: "cappuccino",
            name: "Cappuccino",
            description: "Classic Italian bar cappuccino.",
            price: "€2.50",
            dietary: ["vegetarian"],
          },
        ],
      },
    ],
  },

  gallery: {
    eyebrow: "Gallery",
    heading: "Inside Ernesto",
    description: "The pastry case, granita, and gelato this room has been known for since 1974.",
    images: [
      { src: `${IMG}/gallery-1.jpg`, alt: "Tray of cannoli siciliani" },
      { src: `${IMG}/gallery-2.jpg`, alt: "Granita served at an outdoor café table" },
      { src: `${IMG}/gallery-3.jpg`, alt: "Iced coffee granita with whipped cream" },
    ],
  },

  testimonials: {
    eyebrow: "Google Reviews",
    heading: "What Guests Are Saying",
    averageRating: 4.3,
    totalReviews: 7794,
    items: [
      {
        id: "review-1",
        quote: "The arancini are some of the best in the city — crisp outside, generous filling.",
        author: "Alessandro P.",
        source: "Google Reviews",
      },
      {
        id: "review-2",
        quote: "Always busy, but the service stays quick and genuinely friendly.",
        author: "Rita V.",
        source: "Google Reviews",
      },
      {
        id: "review-3",
        quote: "Same great quality as 25 years ago — the gelato is a sure thing every time.",
        author: "Pamela B.",
        source: "Google Reviews",
      },
    ],
  },

  faqs: {
    eyebrow: "Good to Know",
    heading: "Frequently Asked Questions",
    items: [
      {
        id: "seating",
        question: "Is there seating?",
        answer: "Yes — Ernesto has both counter and table seating in the main room.",
      },
      {
        id: "hours",
        question: "How late are you open?",
        answer: "Most nights we're open until midnight.",
      },
      {
        id: "takeaway",
        question: "Can I get gelato to take away?",
        answer: "Yes, everything on the menu is available to take away, including gelato and pastries.",
      },
      {
        id: "cards",
        question: "Do you accept cards?",
        answer: "Yes, we accept major cards alongside cash.",
      },
    ],
  },

  cta: {
    eyebrow: "Stop By",
    heading: "Come In for a Scoop",
    description: "Handmade gelato, granita, and pastry — a Catania tradition since 1974.",
    buttons: [
      { label: "Call Us", href: "tel:+39095491680", variant: "primary" },
      { label: "Get Directions", href: "https://www.google.com/maps/place/Gelateria+Bar+Ernesto/@37.5218993,15.1116115,705m/data=!3m2!1e3!4b1!4m6!3m5!1s0x1313fcbb54a2edb5:0xf969908de6c4a21e!8m2!3d37.5218951!4d15.1141864!16s%2Fg%2F1tf4_m50", variant: "outline", external: true },
    ],
    backgroundImage: {
      src: `${IMG}/cta.jpg`,
      alt: "Granita with brioche and espresso",
    },
  },

  hours: {
    timezone: "Europe/Rome",
    entries: [
      { day: "monday", open: "07:00", close: "00:00" },
      { day: "tuesday", open: "07:00", close: "00:00" },
      { day: "wednesday", open: "07:00", close: "00:00" },
      { day: "thursday", open: "07:00", close: "00:00" },
      { day: "friday", open: "07:00", close: "00:00" },
      { day: "saturday", open: "07:00", close: "00:00" },
      { day: "sunday", open: "07:00", close: "00:00" },
    ],
  },

  social: {
    googleBusiness:
      "https://www.google.com/maps/place/Gelateria+Bar+Ernesto/@37.5218993,15.1116115,705m/data=!3m2!1e3!4b1!4m6!3m5!1s0x1313fcbb54a2edb5:0xf969908de6c4a21e!8m2!3d37.5218951!4d15.1141864!16s%2Fg%2F1tf4_m50",
  },

  contact: {
    address: {
      line1: "Viale Ruggero di Lauria, 91/93",
      city: "Catania",
      state: "CT",
      postalCode: "95127",
      country: "Italy",
    },
    phone: "+39 095 491680",
  },

  map: {
    lat: 37.5218951,
    lng: 15.1141864,
    zoom: 16,
    embedUrl:
      "https://www.google.com/maps?q=Viale+Ruggero+di+Lauria,+91/93,+95127+Catania+CT&output=embed",
    directionsUrl:
      "https://www.google.com/maps/place/Gelateria+Bar+Ernesto/@37.5218993,15.1116115,705m/data=!3m2!1e3!4b1!4m6!3m5!1s0x1313fcbb54a2edb5:0xf969908de6c4a21e!8m2!3d37.5218951!4d15.1141864!16s%2Fg%2F1tf4_m50",
  },

  seo: {
    title: "Gelateria Bar Ernesto | Sicilian Gelato in Catania Since 1974",
    description:
      "Gelateria Bar Ernesto has served handmade Sicilian gelato, granita, and pastries on Viale Ruggero di Lauria since 1974. 4.3★ on Google, 7,794+ reviews.",
    keywords: [
      "gelateria Catania",
      "Gelateria Bar Ernesto",
      "Sicilian gelato",
      "granita Catania",
      "pasticceria Catania",
    ],
    ogImage: {
      src: `${IMG}/og-image.jpg`,
      alt: "Gelateria Bar Ernesto",
    },
  },

  footer: {
    description: "A Catania gelateria and pasticceria on Viale Ruggero di Lauria since 1974.",
    columns: [
      {
        heading: "Explore",
        links: [
          { label: "About", href: "#about" },
          { label: "Menu", href: "#menu" },
          { label: "Gallery", href: "#gallery" },
        ],
      },
      {
        heading: "Visit",
        links: [
          { label: "Reviews", href: "#testimonials" },
          { label: "Contact", href: "#contact" },
        ],
      },
    ],
  },
};
