import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { fontClassNames } from "@/config/fonts";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { PromoBannerBar } from "@/components/sections/PromoBannerBar";
import { buildMetadata } from "@/lib/seo";
import { restaurantThemeStyle } from "@/lib/theme";
import { getAllRestaurantSlugs, getRestaurant } from "@/lib/restaurants";
import { cn } from "@/utils/cn";

interface RestaurantLayoutProps {
  children: React.ReactNode;
  params: Promise<{ restaurant: string }>;
}

export async function generateStaticParams() {
  return getAllRestaurantSlugs().map((restaurant) => ({ restaurant }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ restaurant: string }>;
}): Promise<Metadata> {
  const { restaurant: slug } = await params;
  const restaurant = getRestaurant(slug);
  if (!restaurant) return {};
  return buildMetadata(restaurant);
}

export default async function RestaurantLayout({
  children,
  params,
}: RestaurantLayoutProps) {
  const { restaurant: slug } = await params;
  const restaurant = getRestaurant(slug);
  if (!restaurant) notFound();

  return (
    <div
      className={cn(fontClassNames(restaurant.theme.fontPreset), "font-body")}
      style={restaurantThemeStyle(restaurant.theme)}
    >
      <div className="fixed inset-x-0 top-0 z-50">
        {restaurant.promoBanner && <PromoBannerBar banner={restaurant.promoBanner} />}
        <Header restaurant={restaurant} />
      </div>
      <main>{children}</main>
      <Footer restaurant={restaurant} />
    </div>
  );
}
