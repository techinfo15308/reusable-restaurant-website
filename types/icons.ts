/**
 * Curated set of functional icon names a data file may reference.
 * Kept as a closed union (not `string`) so a typo in a data file is a
 * compile error instead of a silently missing icon at runtime.
 *
 * Resolved to an actual lucide-react component in components/ui/Icon.tsx.
 * Extend this list — and the resolver map alongside it — together.
 */
export type IconName =
  | "utensils"
  | "chef-hat"
  | "wine"
  | "leaf"
  | "flame"
  | "clock"
  | "map-pin"
  | "phone"
  | "mail"
  | "star"
  | "award"
  | "users"
  | "calendar"
  | "calendar-days"
  | "heart"
  | "shield-check"
  | "truck"
  | "wifi"
  | "parking"
  | "credit-card"
  | "check"
  | "sparkles"
  | "salad"
  | "milk-off"
  | "wheat-off"
  | "nut-off"
  | "pizza"
  | "soup"
  | "cake-slice"
  | "beef"
  | "fish"
  | "glass-water"
  | "party-popper"
  | "music"
  | "arrow-right"
  | "chevron-down"
  | "menu"
  | "x"
  | "quote"
  | "thumbs-up";

/**
 * Social platforms rendered as brand marks. Separate from IconName because
 * lucide-react no longer ships brand/logo icons (trademark reasons) — these
 * resolve to small hand-authored SVGs in components/ui/SocialIcon.tsx instead.
 */
export type SocialPlatform =
  | "instagram"
  | "facebook"
  | "twitter"
  | "tiktok"
  | "youtube"
  | "linkedin"
  | "yelp"
  | "googleBusiness"
  | "whatsapp";
