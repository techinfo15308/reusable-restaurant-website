import Link from "next/link";
import { getAllRestaurantSlugs, getRestaurant } from "@/lib/restaurants";

/**
 * Internal factory index — not a client deliverable. Lists every demo
 * currently in the registry so the platform itself stays inspectable as
 * more businesses are added.
 */
export default function FactoryHome() {
  const slugs = getAllRestaurantSlugs();

  return (
    <main className="mx-auto flex min-h-screen max-w-3xl flex-col items-start justify-center gap-6 px-6 py-24">
      <h1 className="text-3xl font-semibold tracking-tight">
        AI Website Factory
      </h1>
      <p className="text-neutral-600">
        Reusable, data-driven website platform. Each link below renders the
        same components against a different business dataset.
      </p>
      <ul className="flex flex-col gap-2">
        {slugs.map((slug) => {
          const restaurant = getRestaurant(slug);
          return (
            <li key={slug}>
              <Link
                href={`/demo/${slug}`}
                className="text-lg font-medium text-neutral-900 underline underline-offset-4 hover:text-neutral-600"
              >
                {restaurant?.business.name ?? slug}
              </Link>
            </li>
          );
        })}
      </ul>
    </main>
  );
}
