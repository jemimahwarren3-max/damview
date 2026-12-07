import type { Metadata } from "next";
import { getGalleryItems } from "@/lib/data/gallery";
import { SITE_NAME, SITE_URL, CONTACT_NUMBERS } from "@/lib/constants";
import { GalleryClient } from "@/components/gallery/GalleryClient";
import { ReviewForm } from "@/components/gallery/ReviewForm";

export const metadata: Metadata = {
  title: "Gallery — Photos of Damview Resort Chitungwiza",
  description:
    "Browse real photos of Damview Resort in Chitungwiza: lodges, swimming pool, restaurant, gym, waterfront, quad bikes, boat cruises and events by the dam.",
  openGraph: {
    title: `Gallery — Photos of Damview Resort | ${SITE_NAME}`,
    description:
      "Browse real photos of Damview Resort in Chitungwiza: lodges, pool, restaurant, gym, waterfront, quad bikes, boat cruises and events.",
    url: `${SITE_URL}/gallery`,
  },
  alternates: { canonical: `${SITE_URL}/gallery` },
};

export default async function GalleryPage() {
  const items = await getGalleryItems();

  return (
    <>
      {/* ── HERO ───────────────────────────────────────────────────────── */}
      <section className="bg-paper pb-0 pt-[120px] lg:pt-[160px]">
        <div
          className="mx-auto max-w-[1440px]"
          style={{ paddingLeft: "max(5vw, 20px)", paddingRight: "max(5vw, 20px)" }}
        >
          <p className="mb-3 font-sans text-[11px] font-medium uppercase tracking-[0.16em] text-ink/40">
            Gallery
          </p>
          <h1 className="mb-16 font-serif text-[clamp(2.5rem,2rem+3vw,5rem)] font-light leading-[1.05] tracking-[-0.02em] text-ink">
            Every weekend looks a little like this.
          </h1>
        </div>
      </section>

      {/* ── GALLERY GRID + FILTERS + LIGHTBOX ──────────────────────────── */}
      <section className="bg-paper pb-24 lg:pb-32">
        <div
          className="mx-auto max-w-[1440px]"
          style={{ paddingLeft: "max(5vw, 20px)", paddingRight: "max(5vw, 20px)" }}
        >
          <GalleryClient items={items} />
        </div>
      </section>

      {/* ── REVIEW FORM ────────────────────────────────────────────────── */}
      <section className="bg-cream py-24 lg:py-32">
        <div
          className="mx-auto max-w-[1440px]"
          style={{ paddingLeft: "max(5vw, 20px)", paddingRight: "max(5vw, 20px)" }}
        >
          <div className="grid grid-cols-1 gap-16 lg:grid-cols-2">
            <div>
              <p className="mb-3 font-sans text-[11px] font-medium uppercase tracking-[0.16em] text-ink/40">
                Leave a Review
              </p>
              <h2 className="mb-6 font-serif text-[clamp(1.9rem,1.3rem+2vw,2.9rem)] font-light leading-[1.1] tracking-[-0.02em] text-ink">
                Been to Damview?
              </h2>
              <p className="font-sans text-[15px] leading-relaxed text-ink/55">
                We would love to hear about your visit. Share your experience and we will add your
                review to the site.
              </p>
            </div>
            <ReviewForm whatsappNumber={CONTACT_NUMBERS.primary} />
          </div>
        </div>
      </section>
    </>
  );
}
