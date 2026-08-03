import { notFound } from "next/navigation";
import Script from "next/script";
import { About } from "@/components/sections/About";
import { ContactMap } from "@/components/sections/ContactMap";
import { CTA } from "@/components/sections/CTA";
import { Events } from "@/components/sections/Events";
import { FAQ } from "@/components/sections/FAQ";
import { Features } from "@/components/sections/Features";
import { Gallery } from "@/components/sections/Gallery";
import { Hero } from "@/components/sections/Hero";
import { Menu } from "@/components/sections/Menu";
import { Reservation } from "@/components/sections/Reservation";
import { SpecialOffers } from "@/components/sections/SpecialOffers";
import { Story } from "@/components/sections/Story";
import { Team } from "@/components/sections/Team";
import { Testimonials } from "@/components/sections/Testimonials";
import { buildJsonLd } from "@/lib/seo";
import { getRestaurant } from "@/lib/restaurants";

interface RestaurantPageProps {
  params: Promise<{ restaurant: string }>;
}

export default async function RestaurantPage({ params }: RestaurantPageProps) {
  const { restaurant: slug } = await params;
  const restaurant = getRestaurant(slug);
  if (!restaurant) notFound();

  return (
    <>
      <Script
        id="restaurant-jsonld"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: buildJsonLd(restaurant) }}
      />
      <Hero data={restaurant.hero} />
      {restaurant.about && <About data={restaurant.about} />}
      {restaurant.story && <Story data={restaurant.story} />}
      {restaurant.features && <Features data={restaurant.features} />}
      {restaurant.menu && <Menu data={restaurant.menu} />}
      {restaurant.specialOffers && <SpecialOffers data={restaurant.specialOffers} />}
      {restaurant.gallery && <Gallery data={restaurant.gallery} />}
      {restaurant.events && <Events data={restaurant.events} />}
      {restaurant.testimonials && <Testimonials data={restaurant.testimonials} />}
      {restaurant.team && <Team data={restaurant.team} />}
      {restaurant.reservation && <Reservation data={restaurant.reservation} />}
      {restaurant.faqs && <FAQ data={restaurant.faqs} />}
      {restaurant.cta && <CTA data={restaurant.cta} />}
      <ContactMap
        businessName={restaurant.business.name}
        contact={restaurant.contact}
        hours={restaurant.hours}
        map={restaurant.map}
      />
    </>
  );
}
