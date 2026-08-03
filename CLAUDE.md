# AI Website Factory

## Project overview

This is not a restaurant website. It is a reusable software platform — a "website
factory" — that generates unlimited premium websites for local businesses
(restaurants, cafés, dentists, real estate agents, hotels, salons, gyms, lawyers,
clinics, contractors, etc.) from structured data instead of one-off code.

Philosophy: **build once, sell forever.** The reusable architecture is the product.
The website is not the product. Every business site is just a different dataset
rendered through the same components.

The first template is the **Restaurant Template**. Its architecture must generalize
to future templates (other industries) without a rewrite.

## Business goal

Generate a professional client demo site in under 30 minutes:

1. Download the business's logo.
2. Download some images.
3. Collect business information.
4. Write one new TypeScript data file.
5. Upload the images.
6. Deploy.

No React component should ever need to change to onboard a new business.

## Non-negotiable architecture rule

**Business data and UI must remain completely separated.**

- Every component receives its content through props derived from the data model.
- Never hardcode text, images, colors, links, numbers, business names, phone
  numbers, addresses, button labels, menu items, testimonials, or any other
  business-specific content inside a component.
- If a value varies per business, it belongs in `data/restaurants/{slug}.ts`, not
  in a component.
- Images live in `public/images/restaurants/{slug}/` and are referenced by path
  from the data file.

## Development rule

**Never solve a problem in a way that only works for one restaurant.** Always
solve it in a way that benefits every future website. When there are multiple
implementation options, pick the one that is more scalable, maintainable,
reusable, and easier to extend — think like an enterprise software architect,
not a freelance developer building a one-off client site.

## Tech stack

- Next.js 15 (App Router)
- React 19
- TypeScript
- Tailwind CSS
- Framer Motion (premium animation)
- Lucide Icons
- ESLint
- Server Components by default; Client Components only where interactivity requires it

## Architecture

```
app/
  demo/[restaurant]/page.tsx   — dynamic route, one page renders every restaurant
components/
  ui/                          — generic, content-agnostic primitives
  sections/                    — page sections (Hero, Menu, Gallery, ...), all data-driven
  layout/                      — Header, Footer, Nav
lib/                           — data loading, SEO/JSON-LD generation
hooks/
types/                         — the data model (source of truth for what a site can contain)
utils/
config/
data/
  restaurants/{slug}.ts        — one file per business, the ONLY place business content lives
public/
  images/restaurants/{slug}/   — one folder per business
```

### How routing works

Visiting `/demo/{slug}` loads `data/restaurants/{slug}.ts` and images from
`public/images/restaurants/{slug}/`. No component knows which restaurant it is
rendering — the same components render every restaurant.

## Data model

`types/restaurant.ts` defines the full shape: business info, brand identity,
theme, fonts, navigation, hero, about/story, features, menu categories & items,
gallery, testimonials, FAQs, reservation info, opening hours, team, social
links, contact info, map, SEO metadata, structured data, footer, buttons, CTAs,
promo banners, special offers, and events. Extend this interface — don't bypass
it — when a new business needs a field that doesn't exist yet.

## SEO

Every site must generate, dynamically from data: title, description, keywords,
canonical, Open Graph, Twitter Cards, robots, and JSON-LD (Restaurant schema,
LocalBusiness schema, Breadcrumb schema).

## Performance targets

Lighthouse 95+, optimized images (`next/image`), code splitting, static
rendering wherever possible, strong Core Web Vitals.

## Code quality

Production-quality TypeScript, no repetition, small components, reusable UI,
folders only when they have a clear purpose.

## Future expansion (design for this, don't build it yet)

Supabase, admin dashboard, auth, bookings/reservations, Stripe, blog,
newsletter, CMS, email automation, multi-language, AI content generation —
all without restructuring the app. Don't add scaffolding for these now; just
don't make decisions that would block them later.

## Workflow when asked to add a new business

E.g. "Create a website for Bella Italia":

1. **Do not modify any existing component.**
2. Create `data/restaurants/bella-italia.ts`.
3. Tell the user exactly which image files to place in
   `public/images/restaurants/bella-italia/`.
4. The site works automatically at `/demo/bella-italia` — no other changes.

## General workflow for architecture work

1. Design the architecture.
2. Create/extend TypeScript interfaces.
3. Build reusable components.
4. Connect components to the data model.
5. Implement/extend dynamic routing.
6. Optimize for scalability.
7. Only then, build or update a restaurant example.

Always prioritize scalability, maintainability, and code reuse over short-term
convenience — this is the internal platform for a web agency, not a one-off
client project.
