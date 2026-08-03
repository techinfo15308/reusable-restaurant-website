import { restaurants } from "@/data/restaurants";
import type { RestaurantData } from "@/types/restaurant";

/**
 * The single choke point every page/component goes through to read business
 * data. Today it reads the static registry in data/restaurants/. If this
 * grows to Supabase or a CMS, only this file changes — every caller keeps
 * calling getRestaurant(slug) exactly as before.
 */

export function getAllRestaurantSlugs(): string[] {
  return Object.keys(restaurants);
}

export function getRestaurant(slug: string): RestaurantData | undefined {
  return restaurants[slug];
}
