# Reusable Restaurant Website

Enterprise-grade Next.js website factory for building premium business
websites from a single reusable codebase. Powered by TypeScript, dynamic
data files, and scalable architecture — create unlimited client demos
without duplicating code, just add a new TS file for each new restaurant.

A reusable, data-driven website platform for restaurants, cafés, and similar
local businesses — built with Next.js 15, React 19, TypeScript, and Tailwind
CSS. Instead of building a new site from scratch for every client, this
project separates **business data** from **UI components** completely: the
same set of premium, animated components renders any restaurant's site from a
single structured data file.

**Build once. Reuse forever.** Onboarding a new business means writing one
new `data/restaurants/{slug}.ts` file and dropping in images — no component
is ever modified per-client.

## How it works

Visiting `/demo/{slug}` loads `data/restaurants/{slug}.ts` and images from
`public/images/restaurants/{slug}/`. No component knows which business it is
rendering — the same components render every site. Add a new business by:

1. Creating `data/restaurants/{slug}.ts` that satisfies the `RestaurantData`
   type in `types/restaurant.ts`.
2. Adding the corresponding images to `public/images/restaurants/{slug}/`.
3. Registering the new entry in `data/restaurants/index.ts`.

The site is live at `/demo/{slug}` — no other changes required.

## Tech stack

- **Next.js 15** (App Router, static generation via `generateStaticParams`)
- **React 19**
- **TypeScript** — a single `RestaurantData` interface is the contract every
  business dataset must satisfy
- **Tailwind CSS v4** — runtime CSS-variable theming so each business gets
  its own color palette and font pairing without touching a component
- **Framer Motion** — scroll reveals, hero entrance animation, interactive
  transitions
- **Lucide Icons**

## Data model

`types/restaurant.ts` defines the full shape a site can contain: business
info, brand identity, theme (colors, fonts, radius), navigation, hero,
about/story, features, menu categories & items, gallery, testimonials, FAQs,
reservation info, opening hours, team, social links, contact info, map, SEO
metadata, JSON-LD structured data, footer, buttons, CTAs, promo banners,
special offers, and events.

## SEO, out of the box

Every site generates, dynamically from its data file: title, description,
keywords, canonical URL, Open Graph, Twitter Cards, robots directives, and
JSON-LD (Restaurant/LocalBusiness schema + Breadcrumb schema).

## Getting started

```bash
npm install
npm run dev
```

Then visit `http://localhost:3000` for the demo index, or
`http://localhost:3000/demo/{slug}` for a specific business.

Other scripts:

```bash
npm run build       # production build (static generation)
npm run lint         # ESLint
npm run typecheck    # TypeScript, no emit
```

## Project structure

```
app/
  demo/[restaurant]/page.tsx   — dynamic route, one page renders every business
components/
  ui/                          — generic, content-agnostic primitives
  sections/                    — page sections (Hero, Menu, Gallery, ...), all data-driven
  layout/                      — Header, Footer
lib/                           — data loading, SEO/JSON-LD generation, theming
hooks/
types/                         — the data model (source of truth for what a site can contain)
utils/
config/                        — curated font pairings
data/
  restaurants/{slug}.ts        — one file per business, the only place business content lives
public/
  images/restaurants/{slug}/   — one folder per business
```

## Non-negotiable rule

Business data and UI stay completely separated. No component hardcodes text,
images, colors, links, business names, or any other business-specific
content — everything comes through props derived from a restaurant's data
file. This is what makes the architecture reusable across an unlimited
number of businesses and, eventually, industries beyond restaurants.

## Roadmap

Designed to support, without restructuring the app: a CMS/database backend,
an admin dashboard, authentication, online reservations/ordering, payments,
a blog, multi-language support, and additional business-type templates
beyond restaurants.

## License

MIT
