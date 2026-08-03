import type { RestaurantData } from "@/types/restaurant";

const IMG = "/images/restaurants/bella-italia";

/**
 * Bella Italia — demo restaurant proving out the architecture.
 * See the README section this file's export drives at /demo/bella-italia.
 * No component in this codebase knows anything about Bella Italia; every
 * value below is the only reason this restaurant looks the way it does.
 */
export const bellaItalia: RestaurantData = {
  slug: "bella-italia",

  business: {
    slug: "bella-italia",
    name: "Bella Italia",
    tagline: "Handmade pasta. Old-world soul.",
    description:
      "A modern Northern Italian trattoria in Portland's Nob Hill, rolling fresh pasta by hand every morning and pouring from a 120-bottle Italian cellar.",
    industry: "restaurant",
    cuisine: ["Italian", "Northern Italian", "Wine Bar"],
    priceRange: "$$$",
    foundedYear: 2011,
    currency: "USD",
  },

  brand: {
    logo: {
      light: {
        src: `${IMG}/logo-light.png`,
        alt: "Bella Italia",
        width: 200,
        height: 55,
      },
      dark: {
        src: `${IMG}/logo-dark.png`,
        alt: "Bella Italia",
        width: 200,
        height: 55,
      },
    },
  },

  theme: {
    colors: {
      primary: "#7A1F2B",
      primaryForeground: "#FFFFFF",
      secondary: "#1F2A1F",
      secondaryForeground: "#FFFFFF",
      accent: "#C9A24B",
      accentForeground: "#1A1A1A",
      background: "#FFFDF9",
      foreground: "#1A1A1A",
      muted: "#F3EEE6",
      mutedForeground: "#6B6259",
      border: "#E5DED2",
    },
    fontPreset: "classic-trattoria",
    radius: "lg",
  },

  navigation: {
    links: [
      { label: "Home", href: "#home" },
      { label: "About", href: "#about" },
      { label: "Menu", href: "#menu" },
      { label: "Gallery", href: "#gallery" },
      { label: "Events", href: "#events" },
      { label: "Reviews", href: "#testimonials" },
      { label: "Contact", href: "#contact" },
    ],
    cta: { label: "Reserve a Table", href: "#reservation", variant: "primary" },
  },

  hero: {
    eyebrow: "Est. 2011 · Portland, Oregon",
    headline: "Handmade Pasta, Slow-Cooked Traditions",
    subheadline:
      "A modern trattoria rooted in three generations of Northern Italian cooking.",
    description:
      "Every noodle is rolled by hand, every sauce simmered from scratch, and every bottle on our list handpicked from small Italian producers.",
    backgroundImage: {
      src: `${IMG}/hero.jpg`,
      alt: "Candlelit dining room at Bella Italia with exposed brick and hanging string lights",
    },
    buttons: [
      { label: "Reserve a Table", href: "#reservation", variant: "primary" },
      { label: "View Menu", href: "#menu", variant: "outline" },
    ],
    badges: ["Zagat Rated", "Michelin Guide Recommended", "James Beard Semifinalist"],
    stats: [
      { label: "Years of Craft", value: "13+" },
      { label: "Handmade Pasta Shapes", value: "24" },
      { label: "Guest Rating", value: "4.9/5" },
      { label: "Wine Selection", value: "120+" },
    ],
  },

  about: {
    eyebrow: "Our Kitchen",
    heading: "Where Every Noodle Is Rolled by Hand",
    description:
      "Our pasta room opens at 6am. By the time you sit down, that morning's tagliatelle, pappardelle, and agnolotti have already rested, been cut, and portioned for the night ahead — the same process Nonna Bellini taught her son in a Turin kitchen in 1968.",
    image: {
      src: `${IMG}/about.jpg`,
      alt: "Chef hand-rolling fresh pasta dough on a floured wooden board",
    },
    highlights: [
      { icon: "chef-hat", label: "Executive Chef", value: "Marco Bellini" },
      { icon: "leaf", label: "Locally Sourced", value: "90%" },
      { icon: "award", label: "Culinary Awards", value: "7" },
    ],
  },

  story: {
    eyebrow: "Our Story",
    heading: "Three Generations, One Recipe Book",
    paragraphs: [
      "Bella Italia began as a single recipe book, hand-written in Turin by Nonna Lucia Bellini and carried to Portland by her son Antonio in 1979.",
      "Antonio's kitchen notes became the backbone of a small neighborhood trattoria — four tables, a wood-fired oven, and a menu that never left Northern Italy.",
      "Today his son Marco leads the kitchen, still rolling pasta the way his grandmother taught him, and still refusing to put a single dish on the menu that wouldn't have made her proud.",
    ],
    image: {
      src: `${IMG}/story.jpg`,
      alt: "Black and white photograph of the original Bellini family trattoria",
    },
    signature: {
      name: "Marco Bellini",
      title: "Executive Chef & Owner",
    },
  },

  features: {
    eyebrow: "The Experience",
    heading: "Why Guests Keep Coming Back",
    description:
      "Every detail, from the flour we mill to the glass you drink from, is chosen to honor where this food comes from.",
    items: [
      {
        icon: "chef-hat",
        title: "Handmade Daily",
        description: "Fresh pasta rolled, cut, and shaped in-house every single morning.",
      },
      {
        icon: "leaf",
        title: "Farm to Table",
        description: "90% of our produce comes from Willamette Valley farms within 50 miles.",
      },
      {
        icon: "wine",
        title: "Curated Wine List",
        description: "120+ bottles sourced directly from small Italian vineyards.",
      },
      {
        icon: "heart",
        title: "Family Recipes",
        description: "Every signature dish traces back to Nonna Lucia's original recipe book.",
      },
      {
        icon: "users",
        title: "Private Dining",
        description: "An intimate 14-seat cellar room available for private events.",
      },
      {
        icon: "truck",
        title: "Catering Available",
        description: "Full-service catering for weddings, corporate events, and celebrations.",
      },
    ],
  },

  menu: {
    eyebrow: "Cucina",
    heading: "Our Menu",
    description:
      "A seasonal menu built around handmade pasta, wood-fired secondi, and a wine list poured by the glass or bottle.",
    categories: [
      {
        id: "antipasti",
        name: "Antipasti",
        items: [
          {
            id: "burrata",
            name: "Burrata al Pomodoro",
            description: "Creamy burrata, heirloom tomatoes, basil oil, aged balsamic.",
            price: "$16",
            dietary: ["vegetarian", "gluten-free"],
            isPopular: true,
          },
          {
            id: "carpaccio",
            name: "Beef Carpaccio",
            description: "Shaved raw beef, arugula, capers, shaved parmesan, lemon.",
            price: "$18",
            dietary: ["gluten-free"],
          },
          {
            id: "arancini",
            name: "Arancini al Forno",
            description: "Crispy risotto balls, taleggio fonduta, wild mushroom ragù.",
            price: "$14",
            dietary: ["vegetarian"],
          },
        ],
      },
      {
        id: "pasta",
        name: "Pasta",
        description: "Made fresh each morning in our pasta room.",
        items: [
          {
            id: "tagliatelle-al-ragu",
            name: "Tagliatelle al Ragù",
            description: "12-hour beef and pork ragù, hand-cut tagliatelle, parmigiano.",
            price: "$26",
            isPopular: true,
          },
          {
            id: "agnolotti",
            name: "Agnolotti del Plin",
            description: "Braised veal and rosemary parcels, brown butter, sage.",
            price: "$29",
            isPopular: true,
          },
          {
            id: "cacio-e-pepe",
            name: "Cacio e Pepe",
            description: "Tonnarelli, aged pecorino romano, cracked black pepper.",
            price: "$22",
            dietary: ["vegetarian"],
          },
          {
            id: "pappardelle-funghi",
            name: "Pappardelle ai Funghi",
            description: "Wild mushroom medley, truffle butter, thyme.",
            price: "$25",
            dietary: ["vegetarian"],
            isNew: true,
          },
        ],
      },
      {
        id: "secondi",
        name: "Secondi",
        items: [
          {
            id: "branzino",
            name: "Branzino al Forno",
            description: "Whole roasted branzino, lemon, capers, salsa verde.",
            price: "$34",
            dietary: ["gluten-free"],
          },
          {
            id: "osso-buco",
            name: "Osso Buco alla Milanese",
            description: "Braised veal shank, saffron risotto, gremolata.",
            price: "$38",
            dietary: ["gluten-free"],
            isPopular: true,
          },
          {
            id: "pollo-al-mattone",
            name: "Pollo al Mattone",
            description: "Brick-pressed half chicken, roasted fingerlings, salsa verde.",
            price: "$28",
            dietary: ["gluten-free"],
          },
        ],
      },
      {
        id: "dolci",
        name: "Dolci",
        items: [
          {
            id: "tiramisu",
            name: "Tiramisù della Nonna",
            description: "Espresso-soaked ladyfingers, mascarpone cream, cocoa.",
            price: "$12",
            dietary: ["vegetarian"],
            isPopular: true,
          },
          {
            id: "panna-cotta",
            name: "Panna Cotta",
            description: "Vanilla bean panna cotta, seasonal berry compote.",
            price: "$10",
            dietary: ["vegetarian", "gluten-free"],
          },
        ],
      },
    ],
  },

  specialOffers: {
    eyebrow: "Limited Time",
    heading: "Special Offers",
    offers: [
      {
        id: "aperitivo-hour",
        title: "Aperitivo Hour",
        description:
          "Half-price antipasti and $8 house wine, Tuesday through Friday from 4–6pm.",
        image: {
          src: `${IMG}/offer-happy-hour.jpg`,
          alt: "Aperitivo spread of antipasti and wine on a marble bar",
        },
        validUntil: "Ongoing",
      },
      {
        id: "wine-wednesday",
        title: "Wine Wednesday",
        description: "20% off every bottle from our Italian cellar, every Wednesday.",
        code: "Ask your server",
        validUntil: "Every Wednesday",
      },
    ],
  },

  gallery: {
    eyebrow: "Gallery",
    heading: "A Taste of Bella Italia",
    description: "A look inside our dining room, our pasta kitchen, and our cellar.",
    images: [
      { src: `${IMG}/gallery-1.jpg`, alt: "Fresh tagliatelle being cut by hand" },
      { src: `${IMG}/gallery-2.jpg`, alt: "Bella Italia's main dining room" },
      { src: `${IMG}/gallery-3.jpg`, alt: "Wood-fired oven with roasting branzino" },
      { src: `${IMG}/gallery-4.jpg`, alt: "The Italian wine cellar and tasting room" },
      { src: `${IMG}/gallery-5.jpg`, alt: "Tiramisù plated tableside" },
      { src: `${IMG}/gallery-6.jpg`, alt: "Outdoor patio seating at dusk" },
    ],
  },

  events: {
    eyebrow: "What's On",
    heading: "Upcoming Events",
    events: [
      {
        id: "piedmont-wine-dinner",
        title: "Piedmont Wine Dinner",
        description:
          "A five-course tasting menu paired with wines from Piedmont, hosted by our sommelier.",
        date: "August 14, 2026",
        time: "7:00 PM",
        image: {
          src: `${IMG}/event-wine-dinner.jpg`,
          alt: "Table set for a wine pairing dinner with Piedmont wine bottles",
        },
        ctaButton: { label: "Reserve Your Seat", href: "#reservation", variant: "primary" },
      },
      {
        id: "live-jazz",
        title: "Live Jazz Nights",
        description: "A local jazz trio performs fireside on our patio every Friday evening.",
        date: "Every Friday",
        time: "6:30 – 9:30 PM",
      },
    ],
  },

  testimonials: {
    eyebrow: "Guest Reviews",
    heading: "Loved by Locals and Critics Alike",
    averageRating: 4.9,
    totalReviews: 850,
    items: [
      {
        id: "review-1",
        quote:
          "The agnolotti alone are worth the reservation. This is the closest thing to Turin I've found on this coast.",
        author: "Rachel M.",
        role: "Food Critic",
        source: "Portland Monthly",
      },
      {
        id: "review-2",
        quote:
          "We've celebrated three anniversaries here. The pasta never changes and neither does how we feel walking in the door.",
        author: "James & Priya K.",
        source: "Google Reviews",
      },
      {
        id: "review-3",
        quote:
          "Best osso buco in the city, full stop. The wine list is deep without being intimidating.",
        author: "Daniel T.",
        source: "Yelp",
      },
      {
        id: "review-4",
        quote:
          "You can taste that someone's grandmother is behind this menu. Every dish feels intentional.",
        author: "Olivia S.",
        source: "Google Reviews",
      },
    ],
  },

  team: {
    eyebrow: "Meet the Team",
    heading: "The People Behind the Pasta",
    members: [
      {
        id: "marco-bellini",
        name: "Marco Bellini",
        role: "Executive Chef & Owner",
        bio: "Third-generation chef, trained in Turin and Portland, leading the kitchen since 2011.",
        image: { src: `${IMG}/team-1.jpg`, alt: "Portrait of Chef Marco Bellini" },
      },
      {
        id: "sofia-bellini",
        name: "Sofia Bellini",
        role: "Pastry Chef",
        bio: "Marco's sister, responsible for every dolci on the menu — and the bread basket.",
        image: { src: `${IMG}/team-2.jpg`, alt: "Portrait of Pastry Chef Sofia Bellini" },
      },
      {
        id: "daniel-reyes",
        name: "Daniel Reyes",
        role: "General Manager & Sommelier",
        bio: "Curates our 120-bottle Italian cellar and leads the front of house.",
        image: { src: `${IMG}/team-3.jpg`, alt: "Portrait of Sommelier Daniel Reyes" },
      },
    ],
  },

  reservation: {
    eyebrow: "Reservations",
    heading: "Reserve Your Table",
    description:
      "Walk-ins are always welcome at the bar, but we recommend booking ahead for dining room seating — especially on weekends.",
    image: {
      src: `${IMG}/reservation.jpg`,
      alt: "Intimate table setting at Bella Italia set for two",
    },
    phone: "+1 (503) 555-0100",
    onlineBookingUrl: "https://booking.example.com/bella-italia",
    partySizeMax: 12,
    note: "For parties of 12 or more, please call us directly to arrange private dining.",
  },

  faqs: {
    eyebrow: "Good to Know",
    heading: "Frequently Asked Questions",
    items: [
      {
        id: "reservations",
        question: "Do I need a reservation?",
        answer:
          "Reservations are recommended, especially Thursday through Saturday. Bar seating is first-come, first-served.",
      },
      {
        id: "dress-code",
        question: "Is there a dress code?",
        answer: "Smart casual. We just ask that you skip beach or gym wear.",
      },
      {
        id: "parking",
        question: "Is parking available?",
        answer:
          "Complimentary valet parking is available Thursday–Saturday after 5pm. Street parking is available at all other times.",
      },
      {
        id: "dietary",
        question: "Can you accommodate dietary restrictions?",
        answer:
          "Yes — we regularly accommodate vegetarian, gluten-free, and dairy-free requests. Please note any allergies when booking.",
      },
      {
        id: "private-events",
        question: "Do you host private events?",
        answer:
          "Our 14-seat cellar room is available for private dinners, tastings, and celebrations of up to 14 guests.",
      },
    ],
  },

  cta: {
    eyebrow: "Join Us Tonight",
    heading: "Your Table Is Waiting",
    description:
      "From a quiet weeknight dinner to a private cellar tasting, Bella Italia is ready when you are.",
    buttons: [
      { label: "Reserve Now", href: "#reservation", variant: "primary" },
      { label: "Call (503) 555-0100", href: "tel:+15035550100", variant: "outline" },
    ],
    backgroundImage: {
      src: `${IMG}/cta.jpg`,
      alt: "Bella Italia dining room glowing at night",
    },
  },

  hours: {
    timezone: "America/Los_Angeles",
    entries: [
      { day: "monday", closed: true },
      { day: "tuesday", open: "17:00", close: "22:00" },
      { day: "wednesday", open: "17:00", close: "22:00" },
      { day: "thursday", open: "17:00", close: "22:00" },
      { day: "friday", open: "17:00", close: "23:00" },
      { day: "saturday", open: "16:00", close: "23:00" },
      { day: "sunday", open: "16:00", close: "21:00" },
    ],
  },

  social: {
    instagram: "https://instagram.com/bellaitaliapdx",
    facebook: "https://facebook.com/bellaitaliapdx",
    tiktok: "https://tiktok.com/@bellaitaliapdx",
    yelp: "https://yelp.com/biz/bella-italia-portland",
    googleBusiness: "https://g.page/bellaitaliapdx",
  },

  contact: {
    address: {
      line1: "482 NW 23rd Ave",
      city: "Portland",
      state: "OR",
      postalCode: "97210",
      country: "USA",
    },
    phone: "+1 (503) 555-0100",
    email: "hello@bellaitaliapdx.com",
  },

  map: {
    lat: 45.5272,
    lng: -122.6966,
    zoom: 15,
    embedUrl:
      "https://www.google.com/maps?q=482+NW+23rd+Ave,+Portland,+OR+97210&output=embed",
    directionsUrl: "https://www.google.com/maps/dir/?api=1&destination=482+NW+23rd+Ave,+Portland,+OR+97210",
  },

  seo: {
    title: "Bella Italia | Handmade Pasta & Northern Italian Cuisine in Portland, OR",
    description:
      "A modern Northern Italian trattoria in Portland's Nob Hill. Handmade pasta, wood-fired secondi, and a 120-bottle Italian wine cellar.",
    keywords: [
      "Italian restaurant Portland",
      "handmade pasta Portland",
      "Northern Italian cuisine",
      "Nob Hill restaurant",
      "Italian wine bar Portland",
    ],
    ogImage: {
      src: `${IMG}/og-image.jpg`,
      alt: "Bella Italia dining room",
    },
    twitterHandle: "@bellaitaliapdx",
  },

  footer: {
    description:
      "A modern Northern Italian trattoria in Portland's Nob Hill, handmaking pasta since 2011.",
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
          { label: "Reservations", href: "#reservation" },
          { label: "Events", href: "#events" },
          { label: "Contact", href: "#contact" },
        ],
      },
    ],
    newsletter: {
      heading: "Stay in the Loop",
      description: "Seasonal menus, events, and offers — straight to your inbox.",
    },
  },

  promoBanner: {
    enabled: true,
    message: "Wine Wednesday is back — 20% off every bottle.",
    link: { label: "Learn more", href: "#offers", variant: "ghost" },
  },
};
