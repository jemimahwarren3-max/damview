import type { Metadata } from "next";
import Image from "next/image";
import { EVENT_CATEGORIES, SITE_NAME, SITE_URL, LOCAL_BUSINESS, CONTACT_NUMBERS } from "@/lib/constants";
import { EventEnquiry } from "@/components/events/EventEnquiry";

export const metadata: Metadata = {
  title: "Event Venue in Chitungwiza — Birthdays, Weddings and Functions | Damview Resort",
  description:
    "Host birthdays, weddings, graduations and corporate events at Damview Resort in Chitungwiza. Gazebos, DJ, dance floor and dam views. Contact us for a free quotation.",
  openGraph: {
    title: `Event Venue in Chitungwiza — Birthdays, Weddings and Functions | ${SITE_NAME}`,
    description:
      "Birthdays, weddings, graduations and corporate events at Damview Resort. Gazebos, DJ, dance floor and dam views. Free quotation.",
    url: `${SITE_URL}/events`,
  },
  alternates: { canonical: `${SITE_URL}/events` },
};

const EVENT_TYPES = [
  { name: "Birthdays", desc: "Mark the day with people who matter, in a setting that makes it unforgettable." },
  { name: "Graduations", desc: "Celebrate the achievement with family and friends at a venue that matches the occasion." },
  { name: "Family gatherings", desc: "Space, food and activities that bring the whole family together." },
  { name: "Private parties", desc: "Your party, your way. We set the scene." },
  { name: "Corporate and group events", desc: "Team days, company functions and group outings with the full resort on hand." },
  { name: "Weddings", desc: "A dam-side setting, gazebos, dance floor and views that speak for themselves." },
] as const;

const VENUE_FEATURES = [
  "Outdoor gazebos and seating",
  "Swimming pool access",
  "Resident DJ and dance floor",
  "Fully stocked bar",
  "Butchery and braai",
  "Scenic dam-side views",
  "Ample parking",
  "On-site accommodation for guests",
];

export default function EventsPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "EventVenue",
    "@id": `${SITE_URL}/events#venue`,
    name: "Damview Resort Event Venue",
    description:
      "Host birthdays, weddings, graduations, corporate events and private functions at Damview Resort in Chitungwiza. Gazebos, DJ, dance floor and dam views.",
    url: `${SITE_URL}/events`,
    telephone: LOCAL_BUSINESS.telephone,
    address: LOCAL_BUSINESS.address,
    geo: LOCAL_BUSINESS.geo,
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
          src="/images/resort/damview-water-3.jpg"
          alt="Damview Resort event venue"
          fill
          priority
          className="object-cover object-center"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-ink/60" />
        <div
          className="absolute inset-0 flex flex-col justify-end pb-16"
          style={{ paddingLeft: "max(5vw, 20px)", paddingRight: "max(5vw, 20px)" }}
        >
          <div className="mx-auto w-full max-w-[1440px]">
            <p className="mb-3 font-sans text-[11px] font-medium uppercase tracking-[0.16em] text-cream/50">
              Events and Celebrations
            </p>
            <h1 className="max-w-3xl font-serif text-[clamp(2.25rem,1.5rem+3vw,4.5rem)] font-light leading-[1.05] tracking-[-0.02em] text-cream text-balance">
              Damview is not just a place to visit. It is a place to celebrate.
            </h1>
          </div>
        </div>
      </section>

      {/* ── EVENT TYPES — INDEX ROWS ────────────────────────────────────── */}
      <section className="bg-paper py-24 lg:py-32">
        <div
          className="mx-auto max-w-[1440px]"
          style={{ paddingLeft: "max(5vw, 20px)", paddingRight: "max(5vw, 20px)" }}
        >
          <p className="mb-3 font-sans text-[11px] font-medium uppercase tracking-[0.16em] text-ink/40">
            What We Host
          </p>
          <h2 className="mb-16 font-serif text-[clamp(1.9rem,1.3rem+2vw,2.9rem)] font-light leading-[1.1] tracking-[-0.02em] text-ink">
            For every occasion.
          </h2>

          <div className="divide-y divide-ink/10">
            {EVENT_TYPES.map((type, i) => (
              <div
                key={type.name}
                className="grid grid-cols-1 gap-2 py-7 sm:grid-cols-12 sm:items-baseline sm:gap-8"
              >
                <span className="font-sans text-[11px] font-medium text-ink/30 sm:col-span-1">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="font-serif text-[1.4rem] font-light text-ink sm:col-span-4">
                  {type.name}
                </h3>
                <p className="max-w-md font-sans text-[14px] leading-relaxed text-ink/55 sm:col-span-7">
                  {type.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── VENUE FEATURES ─────────────────────────────────────────────── */}
      <section className="bg-forest py-24 lg:py-32">
        <div
          className="mx-auto max-w-[1440px]"
          style={{ paddingLeft: "max(5vw, 20px)", paddingRight: "max(5vw, 20px)" }}
        >
          <div className="grid grid-cols-1 gap-16 lg:grid-cols-2">
            <div>
              <p className="mb-3 font-sans text-[11px] font-medium uppercase tracking-[0.16em] text-cream/40">
                The Venue
              </p>
              <h2 className="mb-6 font-serif text-[clamp(1.9rem,1.3rem+2vw,2.9rem)] font-light leading-[1.1] tracking-[-0.02em] text-cream">
                Everything in one place.
              </h2>
              <p className="mb-12 max-w-sm font-sans text-[15px] leading-relaxed text-cream/55">
                Gazebos and outdoor seating, a resident DJ and dance floor, and scenic spots for
                your photos, all part of hosting with us.
              </p>
              <div className="divide-y divide-white-soft/10">
                {VENUE_FEATURES.map((feature, i) => (
                  <div key={feature} className="flex items-center gap-6 py-4">
                    <span className="font-sans text-[11px] font-medium text-cream/25">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="font-sans text-[15px] text-cream/80">{feature}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* photo placeholder — no real Damview event photos yet */}
            <div
              className="flex items-center justify-center"
              style={{ background: "rgb(22 41 29 / 40%)", minHeight: "400px" }}
            >
              <span className="px-6 text-center font-sans text-[11px] font-medium uppercase tracking-[0.14em] text-cream/25">
                Photo needed: Damview events and functions
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* ── ENQUIRY ────────────────────────────────────────────────────── */}
      <section className="bg-cream py-24 lg:py-32">
        <div
          className="mx-auto max-w-[1440px]"
          style={{ paddingLeft: "max(5vw, 20px)", paddingRight: "max(5vw, 20px)" }}
        >
          <div className="grid grid-cols-1 gap-16 lg:grid-cols-2">
            <div>
              <p className="mb-3 font-sans text-[11px] font-medium uppercase tracking-[0.16em] text-ink/40">
                Request a Quotation
              </p>
              <h2 className="mb-6 font-serif text-[clamp(1.9rem,1.3rem+2vw,2.9rem)] font-light leading-[1.1] tracking-[-0.02em] text-ink">
                Tell us about your event.
              </h2>
              <p className="font-sans text-[15px] leading-relaxed text-ink/55">
                Share a few details and we will send you a custom quotation on WhatsApp.
              </p>
            </div>

            <EventEnquiry
              eventTypes={EVENT_TYPES.map((e) => e.name)}
              whatsappNumber={CONTACT_NUMBERS.primary}
            />
          </div>
        </div>
      </section>
    </>
  );
}
