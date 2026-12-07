import type { Metadata } from "next";
import Image from "next/image";
import { getRoomBlocks, ROOM_IMAGE } from "@/lib/data/rooms";
import { SITE_NAME, SITE_URL, LOCAL_BUSINESS, LODGE_HOURLY_RATE, CONTACT_NUMBERS } from "@/lib/constants";
import { AccommodationEnquiry } from "@/components/accommodation/AccommodationEnquiry";

export const metadata: Metadata = {
  title: "Lodges in Chitungwiza — Book a Stay From $25 | Damview Resort",
  description:
    "Book a lodge in Chitungwiza from $25 per 12-hour stay or $5 per hour. Dam-side accommodation at Damview Resort, Chikwanha, Seke Road.",
  openGraph: {
    title: `Lodges in Chitungwiza — Book a Stay From $25 | ${SITE_NAME}`,
    description:
      "Book a lodge in Chitungwiza from $25 per 12-hour stay or $5 per hour. Dam-side accommodation at Damview Resort.",
    url: `${SITE_URL}/accommodation`,
  },
  alternates: { canonical: `${SITE_URL}/accommodation` },
};

const REAL_ROOM_PHOTOS = [
  { src: "/images/accommodation/real/room-1.jpg", alt: "Inside a Damview lodge room" },
  { src: "/images/accommodation/real/room-2.jpg", alt: "Inside a Damview lodge room" },
  { src: "/images/accommodation/real/room-3.jpg", alt: "Inside a Damview lodge room" },
  { src: "/images/accommodation/real/room-4.jpg", alt: "Inside a Damview lodge room" },
];

export default async function AccommodationPage() {
  const roomBlocks = await getRoomBlocks();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "LodgingBusiness",
    "@id": `${SITE_URL}/accommodation#service`,
    name: "Damview Resort Accommodation and Lodges",
    description:
      "Dam-side lodges in Chitungwiza from $25 per 12-hour stay or $5 per hour. Comfortable, private lodges at Damview Resort on Seke Road, Chikwanha.",
    url: `${SITE_URL}/accommodation`,
    telephone: LOCAL_BUSINESS.telephone,
    address: LOCAL_BUSINESS.address,
    geo: LOCAL_BUSINESS.geo,
    areaServed: LOCAL_BUSINESS.areaServed,
    openingHours: LOCAL_BUSINESS.openingHours,
    priceRange: "$",
    currenciesAccepted: "USD",
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* ── HERO ───────────────────────────────────────────────────────────── */}
      <section className="relative h-[70vh] min-h-[480px] overflow-hidden bg-ink">
        <Image
          src={ROOM_IMAGE}
          alt="Inside a Damview lodge room"
          fill
          priority
          className="object-cover object-[center_30%]"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-ink/50" />
        <div
          className="absolute inset-0 flex flex-col justify-end pb-16"
          style={{ paddingLeft: "max(5vw, 20px)", paddingRight: "max(5vw, 20px)" }}
        >
          <div className="mx-auto w-full max-w-[1440px]">
            <p className="mb-3 font-sans text-[11px] font-medium uppercase tracking-[0.16em] text-cream/50">
              Accommodation
            </p>
            <h1 className="font-serif text-[clamp(2.5rem,2rem+3vw,5rem)] font-light leading-[1.05] tracking-[-0.02em] text-cream">
              Find your stay.
            </h1>
            <p className="mt-4 font-serif text-[1.1rem] font-light italic text-cream/70">
              For a proper break from the everyday.
            </p>
          </div>
        </div>
      </section>

      {/* ── BLOCKS ─────────────────────────────────────────────────────────── */}
      <section className="bg-paper py-24 lg:py-32">
        <div
          className="mx-auto max-w-[1440px]"
          style={{ paddingLeft: "max(5vw, 20px)", paddingRight: "max(5vw, 20px)" }}
        >
          <p data-reveal className="mb-3 font-sans text-[11px] font-medium uppercase tracking-[0.16em] text-ink/40">
            Our Lodges
          </p>
          <h2 data-reveal data-reveal-delay="80" className="mb-4 font-serif text-[clamp(1.9rem,1.3rem+2vw,2.9rem)] font-light leading-[1.1] tracking-[-0.02em] text-ink">
            Choose your block.
          </h2>
          <p className="mb-14 max-w-lg font-sans text-[15px] leading-relaxed text-ink/60">
            Day rates are per 12-hour stay. An hourly rate of ${LODGE_HOURLY_RATE} per hour is also
            available (minimum 2 hours).
          </p>

          <div className="divide-y divide-ink/10">
            {roomBlocks.map((block, i) => (
              <div key={block.id} className="flex flex-col gap-4 py-8 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-baseline gap-5">
                  <span className="font-sans text-[11px] font-medium text-ink/30">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <h3 className="font-serif text-[1.5rem] font-light text-ink">{block.name}</h3>
                    <p className="mt-0.5 font-sans text-[14px] text-ink/50">{block.displayName}</p>
                  </div>
                </div>
                <div className="flex items-center gap-8 sm:gap-16">
                  <div className="text-right">
                    <span className="font-serif text-[2rem] font-light text-forest">${block.ratePerStay}</span>
                    <span className="ml-1 font-sans text-[13px] text-ink/40">/ {block.stayDurationHours}hr stay</span>
                  </div>
                  <div className="text-right">
                    <span className="font-serif text-[1.4rem] font-light text-ink/50">${LODGE_HOURLY_RATE}</span>
                    <span className="ml-1 font-sans text-[13px] text-ink/40">/ hr</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── PHOTOS ─────────────────────────────────────────────────────────── */}
      <section className="bg-cream py-24 lg:py-32">
        <div
          className="mx-auto max-w-[1440px]"
          style={{ paddingLeft: "max(5vw, 20px)", paddingRight: "max(5vw, 20px)" }}
        >
          <p className="mb-3 font-sans text-[11px] font-medium uppercase tracking-[0.16em] text-ink/40">
            See For Yourself
          </p>
          <h2 className="mb-14 font-serif text-[clamp(1.9rem,1.3rem+2vw,2.9rem)] font-light leading-[1.1] tracking-[-0.02em] text-ink">
            Inside our rooms.
          </h2>
          {/* Bento: photo 1 is tall left column, photos 2-4 stack right */}
          <div className="grid grid-cols-2 gap-3 lg:grid-cols-3">
            {/* tall hero photo */}
            <div className="relative col-span-1 row-span-2 overflow-hidden lg:col-span-1" style={{ minHeight: "460px" }}>
              <Image
                src={REAL_ROOM_PHOTOS[0].src}
                alt={REAL_ROOM_PHOTOS[0].alt}
                fill
                className="object-cover object-center transition-transform duration-[1.4s] hover:scale-105"
                sizes="(max-width:1024px) 50vw, 33vw"
              />
            </div>
            {/* three smaller photos */}
            <div className="col-span-1 grid grid-cols-1 gap-3 lg:col-span-2 lg:grid-cols-2">
              {REAL_ROOM_PHOTOS.slice(1).map(({ src, alt }) => (
                <div key={src} className="relative aspect-[4/3] overflow-hidden">
                  <Image
                    src={src}
                    alt={alt}
                    fill
                    className="object-cover object-[center_30%] transition-transform duration-[1.4s] hover:scale-105"
                    sizes="(max-width:1024px) 50vw, 25vw"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── ENQUIRY ────────────────────────────────────────────────────────── */}
      <section className="bg-forest py-24 lg:py-32">
        <div
          className="mx-auto max-w-[1440px]"
          style={{ paddingLeft: "max(5vw, 20px)", paddingRight: "max(5vw, 20px)" }}
        >
          <div className="grid grid-cols-1 gap-16 lg:grid-cols-2">
            <div>
              <p className="mb-3 font-sans text-[11px] font-medium uppercase tracking-[0.16em] text-cream/40">
                Make an Enquiry
              </p>
              <h2 className="mb-6 font-serif text-[clamp(1.9rem,1.3rem+2vw,2.9rem)] font-light leading-[1.1] tracking-[-0.02em] text-cream">
                Tell us what you need, we will confirm availability.
              </h2>
              <p className="font-sans text-[15px] leading-relaxed text-cream/60">
                Fill in the form and we will open a WhatsApp chat with your enquiry ready to send.
                Our team will reply directly to confirm your stay.
              </p>
              <div className="mt-10 space-y-4 border-t border-white-soft/10 pt-10">
                {roomBlocks.map((block) => (
                  <div key={block.id} className="flex items-center justify-between">
                    <span className="font-sans text-[14px] text-cream/70">{block.name} &mdash; {block.displayName}</span>
                    <span className="font-sans text-[14px] font-medium text-cream">${block.ratePerStay} / 12hr</span>
                  </div>
                ))}
              </div>
            </div>

            <AccommodationEnquiry
              blocks={roomBlocks}
              whatsappNumber={CONTACT_NUMBERS.primary}
            />
          </div>
        </div>
      </section>
    </>
  );
}
