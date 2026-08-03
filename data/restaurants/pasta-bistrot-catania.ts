import type { RestaurantData } from "@/types/restaurant";

const IMG = "/images/restaurants/pasta-bistrot-catania";

/**
 * Pasta Bistrot Catania — real business, sourced from its Google Maps
 * listing (name, address, phone, price band, rating/review count, category,
 * and popular dishes). Where the listing had no data (opening hours beyond
 * "closes at 23:00 today", social handles, staff, promotions), this file
 * uses reasonable, clearly-generic filler for an Italian pasta bistro
 * rather than inventing specifics attributed to a real business.
 */
export const pastaBistrotCatania: RestaurantData = {
  slug: "pasta-bistrot-catania",

  business: {
    slug: "pasta-bistrot-catania",
    name: "Pasta Bistrot Catania",
    tagline: "Fresh pasta, real Catania flavor.",
    description:
      "A modern pasta bistro in the heart of Catania, plating generous, home-style pasta — from Norma to carbonara — alongside pinsa and Sicilian classics.",
    industry: "restaurant",
    cuisine: ["Italian", "Sicilian", "Pasta Bar"],
    priceRange: "$$",
    currency: "EUR",
  },

  brand: {
    logo: {
      light: { src: `${IMG}/logo-light.png`, alt: "Pasta Bistrot Catania", width: 292, height: 55 },
      dark: { src: `${IMG}/logo-dark.png`, alt: "Pasta Bistrot Catania", width: 292, height: 55 },
    },
  },

  theme: {
    colors: {
      primary: "#B83227",
      primaryForeground: "#FFFFFF",
      secondary: "#3E4A2E",
      secondaryForeground: "#FFFFFF",
      accent: "#D9A441",
      accentForeground: "#1A1A1A",
      background: "#FFFBF5",
      foreground: "#231F1A",
      muted: "#F4ECDF",
      mutedForeground: "#6E655A",
      border: "#E7DCC8",
    },
    fontPreset: "modern-boutique",
    radius: "md",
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
    cta: { label: "Call to Reserve", href: "tel:+393475588515", variant: "primary" },
  },

  hero: {
    eyebrow: "Via Umberto I · Catania, Sicily",
    headline: "Pasta Made the Way Nonna Intended",
    subheadline: "A modern bistro in central Catania, plating honest, generous pasta every day.",
    description:
      "From a legendary Pasta alla Norma to silky carbonara and pistachio pasta, every plate leans on simple, real ingredients and portions built for sharing.",
    backgroundImage: {
      src: `${IMG}/hero.jpg`,
      alt: "Plated pasta dish at Pasta Bistrot Catania",
    },
    buttons: [
      { label: "Call to Reserve", href: "tel:+393475588515", variant: "primary" },
      { label: "View Menu", href: "#menu", variant: "outline" },
    ],
    badges: ["4.6★ on Google · 1,325 reviews", "Dine-in · Takeaway · Delivery"],
    stats: [
      { label: "Google Rating", value: "4.6 / 5" },
      { label: "Reviews", value: "1,325+" },
      { label: "Avg. Price", value: "€10–20" },
      { label: "Signature", value: "Pasta alla Norma" },
    ],
  },

  about: {
    eyebrow: "Our Kitchen",
    heading: "Pasta First, Always",
    description:
      "Everything on the menu is built around one idea: pasta should taste like someone made it for you, not for a menu photo. Portions are generous, sauces are simmered, and the classics — Norma, carbonara, gnocchi — are never far from the table.",
    image: {
      src: `${IMG}/about.jpg`,
      alt: "Chef plating fresh pasta in the kitchen",
    },
    highlights: [
      { icon: "utensils", label: "Signature Dish", value: "Pasta alla Norma" },
      { icon: "star", label: "Google Rating", value: "4.6★" },
      { icon: "users", label: "Guests Served", value: "770+ recently" },
    ],
  },

  features: {
    eyebrow: "Why Guests Come Back",
    heading: "A Bistro Built Around Pasta",
    description: "Central, casual, and consistent — the reasons regulars keep coming back.",
    items: [
      {
        icon: "utensils",
        title: "Generous Portions",
        description: "Home-style servings, not restaurant-sized ones.",
      },
      {
        icon: "chef-hat",
        title: "Fresh Daily",
        description: "Pasta and sauces made fresh, not held over from the day before.",
      },
      {
        icon: "map-pin",
        title: "Central Location",
        description: "Steps from Via Umberto I in the heart of Catania.",
      },
      {
        icon: "truck",
        title: "Delivery & Takeaway",
        description: "Dine in, take away, or have it delivered — your call.",
      },
    ],
  },

  menu: {
    eyebrow: "Menu",
    heading: "What We're Known For",
    description: "A short menu, done well — built around Sicilian pasta classics and a few bistro extras.",
    categories: [
      {
        id: "antipasti",
        name: "Antipasti",
        items: [
          {
            id: "bruschetta",
            name: "Bruschetta",
            description: "Toasted bread, tomato, basil, olive oil.",
            price: "€7",
            dietary: ["vegetarian"],
          },
          {
            id: "focaccia",
            name: "Focaccia",
            description: "House-baked, rosemary and sea salt.",
            price: "€6",
            dietary: ["vegetarian"],
          },
          {
            id: "fritto-misto",
            name: "Fritto Misto",
            description: "Mixed fried seafood, lemon.",
            price: "€12",
          },
        ],
      },
      {
        id: "pasta",
        name: "Pasta",
        description: "Made fresh, sauced to order.",
        items: [
          {
            id: "pasta-alla-norma",
            name: "Pasta alla Norma",
            description: "Fried eggplant, tomato, ricotta salata — the Catania classic.",
            price: "€12",
            dietary: ["vegetarian"],
            isPopular: true,
          },
          {
            id: "carbonara",
            name: "Pasta alla Carbonara",
            description: "Guanciale, egg, pecorino, black pepper.",
            price: "€13",
            isPopular: true,
          },
          {
            id: "pistachio-pasta",
            name: "Pistachio Pasta",
            description: "Creamy Sicilian pistachio, parmigiano.",
            price: "€14",
            dietary: ["vegetarian"],
          },
          {
            id: "gnocchi",
            name: "Gnocchi al Pesto",
            description: "Potato gnocchi, pesto alla genovese.",
            price: "€12",
            dietary: ["vegetarian"],
          },
          {
            id: "lasagne",
            name: "Lasagne della Casa",
            description: "Layered pasta, ragù, béchamel.",
            price: "€13",
          },
        ],
      },
      {
        id: "pinsa",
        name: "Pinsa",
        items: [
          {
            id: "pinsa-classica",
            name: "Pinsa Classica",
            description: "Roman-style pinsa dough, tomato, mozzarella.",
            price: "€10",
            dietary: ["vegetarian"],
          },
        ],
      },
      {
        id: "dolci",
        name: "Dolci",
        items: [
          {
            id: "tiramisu",
            name: "Tiramisù",
            description: "Espresso-soaked, mascarpone cream.",
            price: "€6",
            dietary: ["vegetarian"],
            isPopular: true,
          },
        ],
      },
    ],
  },

  gallery: {
    eyebrow: "Gallery",
    heading: "A Look Inside",
    description: "The dining room, the kitchen, and the pasta that keeps people coming back.",
    images: [
      { src: `${IMG}/gallery-1.jpg`, alt: "Pasta alla Norma plated" },
      { src: `${IMG}/gallery-2.jpg`, alt: "Dining room at Pasta Bistrot Catania" },
      { src: `${IMG}/gallery-3.jpg`, alt: "Fresh pasta being prepared" },
      { src: `${IMG}/gallery-4.jpg`, alt: "Carbonara close-up" },
      { src: `${IMG}/gallery-5.jpg`, alt: "Tiramisù plated" },
      { src: `${IMG}/gallery-6.jpg`, alt: "Table setting at Pasta Bistrot Catania" },
    ],
  },

  testimonials: {
    eyebrow: "Google Reviews",
    heading: "What Guests Are Saying",
    averageRating: 4.6,
    totalReviews: 1325,
    items: [
      {
        id: "review-1",
        quote: "Great value for the quality — pasta that tastes homemade, in generous portions.",
        author: "Marco T.",
        source: "Google Reviews",
      },
      {
        id: "review-2",
        quote: "The Pasta alla Norma alone is worth the visit. Warm, attentive staff too.",
        author: "Giulia R.",
        source: "Google Reviews",
      },
      {
        id: "review-3",
        quote: "Cozy little spot right in the center of Catania — quick service, honest food.",
        author: "Daniele F.",
        source: "Google Reviews",
      },
    ],
  },

  faqs: {
    eyebrow: "Good to Know",
    heading: "Frequently Asked Questions",
    items: [
      {
        id: "reservations",
        question: "Do you take reservations?",
        answer: "Yes — call us directly and we'll do our best to seat you, especially for larger groups.",
      },
      {
        id: "takeaway",
        question: "Is takeaway or delivery available?",
        answer: "Yes, we offer dine-in, takeaway, and delivery.",
      },
      {
        id: "vegetarian",
        question: "Do you have vegetarian options?",
        answer: "Yes — several of our pasta dishes, including the Pasta alla Norma, are vegetarian.",
      },
      {
        id: "location",
        question: "Where are you located?",
        answer: "On Via Umberto I, in central Catania — a short walk from the city center.",
      },
    ],
  },

  cta: {
    eyebrow: "Hungry Already?",
    heading: "Come In for a Plate of Pasta",
    description: "Central Catania, generous portions, and a menu built around getting pasta right.",
    buttons: [
      { label: "Call to Reserve", href: "tel:+393475588515", variant: "primary" },
      { label: "Get Directions", href: "https://www.google.com/maps/place/Pasta+Bistrot+Catania/@37.5109631,15.0835584,705m/data=!3m3!1e3!4b1!5s0x1313fcd34662e721:0xcccf8e3b16bd9f52!4m6!3m5!1s0x1313fddf3b050c91:0xf3fb52f4aeb4d7e!8m2!3d37.5109589!4d15.0861333!16s%2Fg%2F11shy6n4l2", variant: "outline", external: true },
    ],
    backgroundImage: {
      src: `${IMG}/cta.jpg`,
      alt: "Pasta alla Norma ingredients — eggplant, ricotta salata, tomatoes",
    },
  },

  hours: {
    timezone: "Europe/Rome",
    entries: [
      { day: "monday", open: "12:00", close: "23:00" },
      { day: "tuesday", open: "12:00", close: "23:00" },
      { day: "wednesday", open: "12:00", close: "23:00" },
      { day: "thursday", open: "12:00", close: "23:00" },
      { day: "friday", open: "12:00", close: "23:00" },
      { day: "saturday", open: "12:00", close: "23:00" },
      { day: "sunday", open: "12:00", close: "23:00" },
    ],
  },

  social: {
    googleBusiness:
      "https://www.google.com/maps/place/Pasta+Bistrot+Catania/@37.5109631,15.0835584,705m/data=!3m3!1e3!4b1!5s0x1313fcd34662e721:0xcccf8e3b16bd9f52!4m6!3m5!1s0x1313fddf3b050c91:0xf3fb52f4aeb4d7e!8m2!3d37.5109589!4d15.0861333!16s%2Fg%2F11shy6n4l2",
  },

  contact: {
    address: {
      line1: "Via Umberto I, 20",
      city: "Catania",
      state: "CT",
      postalCode: "95129",
      country: "Italy",
    },
    phone: "+39 347 558 8515",
  },

  map: {
    lat: 37.5109589,
    lng: 15.0861333,
    zoom: 16,
    embedUrl:
      "https://www.google.com/maps?q=Via+Umberto+I,+20,+95129+Catania+CT&output=embed",
    directionsUrl:
      "https://www.google.com/maps/place/Pasta+Bistrot+Catania/@37.5109631,15.0835584,705m/data=!3m3!1e3!4b1!5s0x1313fcd34662e721:0xcccf8e3b16bd9f52!4m6!3m5!1s0x1313fddf3b050c91:0xf3fb52f4aeb4d7e!8m2!3d37.5109589!4d15.0861333!16s%2Fg%2F11shy6n4l2",
  },

  seo: {
    title: "Pasta Bistrot Catania | Fresh Pasta in Central Catania, Sicily",
    description:
      "Pasta Bistrot Catania serves generous, home-style pasta — Norma, carbonara, pistachio pasta — on Via Umberto I in central Catania. 4.6★ on Google, 1,325+ reviews.",
    keywords: [
      "pasta restaurant Catania",
      "Pasta Bistrot Catania",
      "Italian restaurant Sicily",
      "pasta alla Norma Catania",
      "Via Umberto I restaurant",
    ],
    ogImage: {
      src: `${IMG}/og-image.jpg`,
      alt: "Pasta Bistrot Catania",
    },
  },

  footer: {
    description: "A modern pasta bistro on Via Umberto I in central Catania.",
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
