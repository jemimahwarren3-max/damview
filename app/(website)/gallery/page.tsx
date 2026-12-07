import type { Metadata } from "next";
import { PageHero } from "@/components/shared/PageHero";
import { Container } from "@/components/shared/Container";
import { GalleryGrid } from "@/components/website/GalleryGrid";
import { ReviewsSection } from "@/components/website/ReviewsSection";
import { getGalleryItems } from "@/lib/data/gallery";
import { getApprovedReviews } from "@/lib/data/reviews";
import { SITE_NAME, SITE_URL } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Gallery - Photos of Damview Resort Chitungwiza",
  description:
    "Browse real photos of Damview Resort in Chitungwiza: lodges, swimming pool, restaurant, gym, waterfront, quad bikes, boat cruises and events by the dam.",
  openGraph: {
    title: `Gallery - Photos of Damview Resort Chitungwiza | ${SITE_NAME}`,
    description:
      "Browse real photos of Damview Resort in Chitungwiza: lodges, swimming pool, restaurant, gym, waterfront, quad bikes, boat cruises and events by the dam.",
    url: "/gallery",
  },
  alternates: { canonical: `${SITE_URL}/gallery` },
};

export default async function GalleryPage() {
  const [galleryItems, reviews] = await Promise.all([getGalleryItems(), getApprovedReviews()]);

  return (
    <>
      <PageHero
        eyebrow="Gallery"
        title="Every weekend looks a little like this."
        image="https://images.pexels.com/photos/137569/pexels-photo-137569.jpeg?auto=compress&cs=tinysrgb&w=1600"
      />

      <section className="py-20">
        <Container>
          <GalleryGrid items={galleryItems} />
          <p className="mt-10 text-sm text-muted-foreground">
            Shown here are sourced reference photos and real Damview flyer crops, until our own
            photography is uploaded through the admin dashboard.
          </p>
        </Container>
      </section>

      <section className="bg-dv-cream py-20">
        <Container>
          <ReviewsSection reviews={reviews} />
        </Container>
      </section>
    </>
  );
}
