import type { RestaurantData } from "@/types/restaurant";
import { bellaItalia } from "./bella-italia";
import { pastaBistrotCatania } from "./pasta-bistrot-catania";
import { gelateriaBarErnesto } from "./gelateria-bar-ernesto";

/**
 * The registry of every business site this factory currently serves.
 *
 * Adding a business means adding one line here after creating its data
 * file — nothing else in this file, and nothing in lib/, ever changes.
 * If this later moves to Supabase/a CMS, only this file and lib/restaurants.ts
 * are touched; every page and component stays exactly as-is.
 */
export const restaurants: Record<string, RestaurantData> = {
  [bellaItalia.slug]: bellaItalia,
  [pastaBistrotCatania.slug]: pastaBistrotCatania,
  [gelateriaBarErnesto.slug]: gelateriaBarErnesto,
};
