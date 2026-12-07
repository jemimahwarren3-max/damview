import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  LOCATION,
  SITE_NAME,
  ENTRANCE_FEE,
  SITE_URL,
  LOCAL_BUSINESS,
  CONTACT_NUMBERS,
  SOCIAL_LINKS,
} from "@/lib/constants";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

export const metadata: Metadata = {
  title: "About Damview Resort — Dam-Side Escape in Chitungwiza",
  description:
    "Damview Resort is Chitungwiza's dam-side social escape in Chikwanha. Pool, gym, restaurant, lodges, boat cruises and outdoor activities from $2 entrance.",
  openGraph: {
    title: `About Damview Resort — Dam-Side Escape in Chitungwiza | ${SITE_NAME}`,
    description:
      "Damview Resort is Chitungwiza's dam-side social escape in Chikwanha. Pool, gym, restaurant, lodges, boat cruises and outdoor activities from $2 entrance.",
    url: `${SITE_URL}/about`,
  },
  alternates: { canonical: `${SITE_URL}/about` },
};

const ON_SITE = [
  "Swimming pool and waterfront",
  "Gym, open 24/7",
  "Fully stocked bar",
  "Dam Food Bar: butchery and braai",
  "Quad bikes, horse riding, zip line",
  "Boat cruises",
  "Soccer field",
  "Lodges and accommodation",
  "Trampoline and pool tables",
  "Resident DJ and dance floor",
  "Weddings and functions venue",
  "Scenic photo spots",
];

const REASONS = [
  {
    num: "01",
    title: "One entrance. A full day.",
    body: "A single entrance fee opens the pool, the gym, the games and the grounds. No extra tickets.",
  },
  {
    num: "02",
    title: "Built for everyone.",
    body: "Trampolines for the kids, quad bikes for the adventurous, a gazebo for the ones who want to sit and watch the water.",
  },
  {
    num: "03",
    title: "It doesn't feel like Chitungwiza.",
    body: "Minutes from Seke Road, but once you are by the water you would never know. That is the point.",
  },
];

export default function AboutPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Resort",
    "@id": `${SITE_URL}#resort`,
    name: SITE_NAME,
    description:
      "Dam-side resort and social escape in Chikwanha, Chitungwiza. Pool, gym, restaurant, lodges, boat cruises, outdoor activities and event venue.",
    url: SITE_URL,
    telephone: LOCAL_BUSINESS.telephone,
    address: LOCAL_BUSINESS.address,
    geo: LOCAL_BUSINESS.geo,
    hasMap: LOCAL_BUSINESS.hasMap,
    openingHours: LOCAL_BUSINESS.openingHours,
    sameAs: [SOCIAL_LINKS.facebook],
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
          src="/images/activities/real/boats.jpg"
          alt="Damview Resort dam and waterfront"
          fill
          priority
          className="object-cover object-center"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-ink/50" />
        <div
          className="absolute inset-0 flex flex-col justify-end pb-16"
          style={{ paddingLeft: "max(5vw, 20px)", paddingRight: "max(5vw, 20px)" }}
        >
          <div className="mx-auto w-full max-w-[1440px]">
            <p className="mb-3 font-sans text-[11px] font-medium uppercase tracking-[0.16em] text-cream/50">
              About Damview
            </p>
            <h1 className="max-w-3xl font-serif text-[clamp(2.25rem,1.5rem+3vw,4.5rem)] font-light leading-[1.05] tracking-[-0.02em] text-cream text-balance">
              The dam was always here. We just made it somewhere worth staying.
            </h1>
          </div>
        </div>
      </section>

      {/* ── STORY ──────────────────────────────────────────────────────── */}
      <section className="bg-paper py-24 lg:py-32">
        <div
          className="mx-auto max-w-[1440px]"
          style={{ paddingLeft: "max(5vw, 20px)", paddingRight: "max(5vw, 20px)" }}
        >
          <div className="grid grid-cols-1 gap-16 lg:grid-cols-2 lg:items-center">
            <div>
              <p data-reveal className="mb-3 font-sans text-[11px] font-medium uppercase tracking-[0.16em] text-ink/40">
                Our Story
              </p>
              <h2 data-reveal data-reveal-delay="80" className="mb-8 font-serif text-[clamp(1.9rem,1.3rem+2vw,2.9rem)] font-light leading-[1.1] tracking-[-0.02em] text-ink">
                Chitungwiza's water, the way locals have always used it.
              </h2>
              <div className="space-y-5 font-sans text-[15px] leading-relaxed text-ink/60">
                <p>
                  Long before anyone called it a resort, this stretch of dam country in Chikwanha
                  was where Chitungwiza came to fish, braai and cool off on a hot Sunday. Damview
                  grew out of that same spirit.
                </p>
                <p>
                  A proper pool, cold drinks and somewhere comfortable to sit, right along Seke Road
                  next to Zuva Service Station. We added the gym, the lodges, the boat cruises and
                  the activities, but the reason people come is still the same: good water, good
                  food, good company.
                </p>
              </div>
            </div>

            <div
              className="relative aspect-[4/3] w-full overflow-hidden"
              style={{ background: "rgb(22 41 29 / 8%)" }}
            >
              <Image
                src="/images/resort/damview-pool.jpg"
                alt="Damview Resort swimming pool"
                fill
                className="object-cover"
                sizes="(max-width:1024px) 100vw, 50vw"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ── ON-SITE OVERVIEW ───────────────────────────────────────────── */}
      <section className="bg-ink py-24 lg:py-32">
        <div
          className="mx-auto max-w-[1440px]"
          style={{ paddingLeft: "max(5vw, 20px)", paddingRight: "max(5vw, 20px)" }}
        >
          <p className="mb-3 font-sans text-[11px] font-medium uppercase tracking-[0.16em] text-cream/40">
            On Site
          </p>
          <h2 className="mb-14 font-serif text-[clamp(1.9rem,1.3rem+2vw,2.9rem)] font-light leading-[1.1] tracking-[-0.02em] text-cream">
            Everything you need, nowhere you need to be.
          </h2>

          <div className="grid grid-cols-1 gap-0 divide-y divide-white-soft/8 sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-3">
            {ON_SITE.map((item, i) => (
              <div
                key={item}
                className="flex items-center gap-5 py-5 sm:border-b sm:border-white-soft/8"
              >
                <span className="font-sans text-[11px] font-medium text-cream/25">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="font-sans text-[14px] text-cream/75">{item}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── WHY DAMVIEW ────────────────────────────────────────────────── */}
      <section className="bg-cream py-24 lg:py-32">
        <div
          className="mx-auto max-w-[1440px]"
          style={{ paddingLeft: "max(5vw, 20px)", paddingRight: "max(5vw, 20px)" }}
        >
          <p className="mb-3 font-sans text-[11px] font-medium uppercase tracking-[0.16em] text-ink/40">
            Why Damview
          </p>
          <h2 className="mb-16 font-serif text-[clamp(1.9rem,1.3rem+2vw,2.9rem)] font-light leading-[1.1] tracking-[-0.02em] text-ink">
            Reasons people keep coming back.
          </h2>

          <div className="grid grid-cols-1 gap-0 divide-y divide-ink/10 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
            {REASONS.map((r) => (
              <div key={r.num} className="py-10 sm:px-10 sm:first:pl-0 sm:last:pr-0">
                <span className="font-serif text-[3rem] font-light leading-none text-ink/15">
                  {r.num}
                </span>
                <h3 className="mt-5 mb-3 font-serif text-[1.3rem] font-light leading-[1.2] text-ink">
                  {r.title}
                </h3>
                <p className="font-sans text-[14px] leading-relaxed text-ink/55">{r.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── LOCATION + CTA ─────────────────────────────────────────────── */}
      <section className="bg-forest py-24 lg:py-32">
        <div
          className="mx-auto max-w-[1440px]"
          style={{ paddingLeft: "max(5vw, 20px)", paddingRight: "max(5vw, 20px)" }}
        >
          <div className="grid grid-cols-1 gap-16 lg:grid-cols-2">
            <div>
              <p className="mb-3 font-sans text-[11px] font-medium uppercase tracking-[0.16em] text-cream/40">
                Find Us
              </p>
              <h2 className="mb-8 font-serif text-[clamp(1.9rem,1.3rem+2vw,2.9rem)] font-light leading-[1.1] tracking-[-0.02em] text-cream">
                Right where Chitungwiza already comes to unwind.
              </h2>
              <p className="mb-8 font-sans text-[15px] leading-relaxed text-cream/60">
                {LOCATION}. Open 24 hours, every day.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link
                  href="/visit"
                  className="bg-cream px-8 py-4 font-sans text-[13px] font-medium uppercase tracking-[0.1em] text-ink transition-colors hover:bg-white-soft"
                >
                  Visit Info
                </Link>
                <a
                  href={buildWhatsAppUrl(CONTACT_NUMBERS.primary, "Hi, I would like to find out more about Damview Resort.")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="border border-cream/30 px-8 py-4 font-sans text-[13px] font-medium uppercase tracking-[0.1em] text-cream transition-colors hover:border-cream hover:bg-cream/10"
                >
                  WhatsApp Us
                </a>
              </div>
            </div>

            <div className="divide-y divide-white-soft/10">
              <div className="flex justify-between py-5">
                <span className="font-sans text-[13px] text-cream/40 uppercase tracking-[0.1em]">Entrance</span>
                <span className="font-sans text-[14px] text-cream/80">
                  ${ENTRANCE_FEE.weekday} weekdays &middot; ${ENTRANCE_FEE.weekend} weekends
                </span>
              </div>
              <div className="flex justify-between py-5">
                <span className="font-sans text-[13px] text-cream/40 uppercase tracking-[0.1em]">Hours</span>
                <span className="font-sans text-[14px] text-cream/80">Open 24 hours</span>
              </div>
              <div className="flex justify-between py-5">
                <span className="font-sans text-[13px] text-cream/40 uppercase tracking-[0.1em]">Location</span>
                <span className="font-sans text-[14px] text-cream/80 text-right max-w-[220px]">
                  Seke Road, Chikwanha, Chitungwiza
                </span>
              </div>
              <div className="flex justify-between py-5">
                <span className="font-sans text-[13px] text-cream/40 uppercase tracking-[0.1em]">Facebook</span>
                <a
                  href={SOCIAL_LINKS.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-sans text-[14px] text-cream/80 underline underline-offset-2 hover:text-cream"
                >
                  Damview Chitown
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
