import type { Metadata } from "next";
import Image from "next/image";
import { getMenu, RESTAURANT_IMAGE } from "@/lib/data/menu";
import { SITE_NAME, SITE_URL, LOCAL_BUSINESS, CONTACT_NUMBERS } from "@/lib/constants";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

export const metadata: Metadata = {
  title: "Bar and Restaurant in Chitungwiza — Dam Food Bar | Damview Resort",
  description:
    "Dam Food Bar: bar and restaurant in Chitungwiza open every day. Fully stocked bar, wine specials, butchery and braai at Damview Resort, Chikwanha, Seke Road.",
  openGraph: {
    title: `Bar and Restaurant in Chitungwiza — Dam Food Bar | ${SITE_NAME}`,
    description:
      "Dam Food Bar: fully stocked bar, wine specials, butchery and braai at Damview Resort, Chitungwiza.",
    url: `${SITE_URL}/restaurant`,
  },
  alternates: { canonical: `${SITE_URL}/restaurant` },
};

const FEATURES = [
  { title: "Bar", desc: "Fully stocked, with regular wine specials." },
  { title: "Butchery", desc: "Fresh cuts, ready for the braai." },
  { title: "Braai Stand and Charcoal", desc: "Everything provided, from $10." },
];

export default async function RestaurantPage() {
  const { categories, items } = await getMenu();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": ["BarOrPub", "FoodEstablishment"],
    "@id": `${SITE_URL}/restaurant#service`,
    name: "Dam Food Bar",
    description:
      "Bar and restaurant in Chitungwiza open every day. Fully stocked bar, wine specials, butchery and braai at Damview Resort on Seke Road, Chikwanha.",
    url: `${SITE_URL}/restaurant`,
    servesCuisine: ["Zimbabwean", "Braai", "Bar Food"],
    telephone: LOCAL_BUSINESS.telephone,
    address: LOCAL_BUSINESS.address,
    geo: LOCAL_BUSINESS.geo,
    openingHours: LOCAL_BUSINESS.openingHours,
    priceRange: "$",
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* ── HERO ───────────────────────────────────────────────────────── */}
      <section className="relative h-[70vh] min-h-[480px] overflow-hidden bg-ink">
        <Image
          src={RESTAURANT_IMAGE}
          alt="Dam Food Bar exterior at Damview Resort"
          fill
          priority
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-ink/50" />
        <div
          className="absolute inset-0 flex flex-col justify-end pb-16"
          style={{ paddingLeft: "max(5vw, 20px)", paddingRight: "max(5vw, 20px)" }}
        >
          <div className="mx-auto w-full max-w-[1440px]">
            <p className="mb-3 font-sans text-[11px] font-medium uppercase tracking-[0.16em] text-cream/50">
              Bar and Restaurant
            </p>
            <h1 className="font-serif text-[clamp(2.5rem,2rem+3vw,5rem)] font-light leading-[1.05] tracking-[-0.02em] text-cream">
              Dam Food Bar.
            </h1>
            <p className="mt-4 font-serif text-[1.1rem] font-light italic text-cream/70">
              Fully stocked bars, wine specials and a braai that does not stop.
            </p>
          </div>
        </div>
      </section>

      {/* ── FEATURES ───────────────────────────────────────────────────── */}
      <section className="bg-forest">
        <div
          className="mx-auto max-w-[1440px]"
          style={{ paddingLeft: "max(5vw, 20px)", paddingRight: "max(5vw, 20px)" }}
        >
          <div className="grid grid-cols-1 divide-y divide-white-soft/10 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
            {FEATURES.map(({ title, desc }) => (
              <div key={title} className="py-10 sm:px-10 sm:first:pl-0 sm:last:pr-0">
                <h3 className="mb-2 font-serif text-[1.2rem] font-light text-cream">{title}</h3>
                <p className="font-sans text-[14px] leading-relaxed text-cream/55">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── MENU ───────────────────────────────────────────────────────── */}
      <section className="bg-paper py-24 lg:py-32">
        <div
          className="mx-auto max-w-[1440px]"
          style={{ paddingLeft: "max(5vw, 20px)", paddingRight: "max(5vw, 20px)" }}
        >
          <div className="grid grid-cols-1 gap-16 lg:grid-cols-12">
            {/* sticky photo column */}
            <div className="lg:col-span-4">
              <div className="lg:sticky lg:top-[112px]">
                <div className="relative aspect-[4/5] overflow-hidden">
                  <Image
                    src="/images/restaurant/real/interior.jpg"
                    alt="Inside the Dam Food Bar"
                    fill
                    className="object-cover"
                  />
                </div>
                <p className="mt-6 font-sans text-[11px] font-medium uppercase tracking-[0.16em] text-ink/40">
                  The Menu
                </p>
                <h2 className="mt-2 font-serif text-[1.6rem] font-light leading-[1.1] text-ink">
                  A few favourites to start with.
                </h2>
                <p className="mt-3 font-sans text-[14px] leading-relaxed text-ink/55">
                  Our full bar list, below. The complete breakfast, lunch and supper menu is
                  coming soon.
                </p>
              </div>
            </div>

            {/* menu categories */}
            <div className="space-y-14 lg:col-span-8">
              {categories.map((category) => {
                const categoryItems = items.filter((item) => item.categoryId === category.id);
                if (categoryItems.length === 0) return null;
                return (
                  <div key={category.id}>
                    <h3 className="mb-6 font-serif text-[1.3rem] font-light text-ink">
                      {category.name}
                    </h3>
                    <div className="divide-y divide-ink/8">
                      {categoryItems.map((item) => (
                        <div
                          key={item.id}
                          className="flex items-baseline justify-between gap-4 py-3"
                        >
                          <span className="font-sans text-[15px] text-ink">{item.name}</span>
                          <span className="shrink-0 font-sans text-[15px] font-medium tabular-nums text-forest">
                            ${item.price.toFixed(2)}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* ── SPECIALS CTA ───────────────────────────────────────────────── */}
      <section className="bg-ink py-20">
        <div
          className="mx-auto flex max-w-[1440px] flex-col items-start justify-between gap-8 sm:flex-row sm:items-center"
          style={{ paddingLeft: "max(5vw, 20px)", paddingRight: "max(5vw, 20px)" }}
        >
          <div>
            <h2 className="font-serif text-[1.8rem] font-light text-cream">
              Want to know today&apos;s specials?
            </h2>
            <p className="mt-2 font-sans text-[14px] text-cream/50">
              Ask us on WhatsApp and we will let you know what is on.
            </p>
          </div>
          <a
            href={buildWhatsAppUrl(
              CONTACT_NUMBERS.secondary,
              "Hi, I'd like to know today's specials at Dam Food Bar."
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="shrink-0 inline-block bg-cream px-8 py-4 font-sans text-[13px] font-medium uppercase tracking-[0.1em] text-ink transition-colors hover:bg-white"
          >
            Ask on WhatsApp
          </a>
        </div>
      </section>
    </>
  );
}
