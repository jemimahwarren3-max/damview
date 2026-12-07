import type { Metadata } from "next";
import Image from "next/image";
import { SITE_NAME, SITE_URL, CONTACT_NUMBERS } from "@/lib/constants";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { ActivitiesEnquiry } from "@/components/activities/ActivitiesEnquiry";

export const metadata: Metadata = {
  title: "Outdoor Activities in Chitungwiza — Quad Bikes, Boat Cruises & More | Damview Resort",
  description:
    "Quad bikes, horse riding, zip lines, trampolines, pool tables and boat cruises at Damview Resort, Chitungwiza. Activities from $3 per person.",
  openGraph: {
    title: `Outdoor Activities in Chitungwiza | ${SITE_NAME}`,
    description:
      "Quad bikes, horse riding, zip lines, trampolines, pool tables and boat cruises. From $3 per person at Damview Resort.",
    url: `${SITE_URL}/activities`,
  },
  alternates: { canonical: `${SITE_URL}/activities` },
};

// Real Damview photos
const HAS_PHOTO = {
  "boat-cruise": "/images/activities/real/boats.jpg",
  "pool-tables": "/images/activities/real/pool-tables.jpg",
  "soccer-field": "/images/activities/real/soccer-field.jpg",
} as Record<string, string>;

const DAMSIDE = [
  { id: "boat-cruise",  name: "Boat Cruise",  desc: "A scenic cruise along the water — a relaxed way to see Damview from the dam itself.", price: "$5 per person" },
  { id: "pedal-boats",  name: "Pedal Boats",  desc: "Paddle yourself out onto the water. A favourite for families and groups.", price: "$3 per person" },
];

const RECREATIONAL = [
  { id: "quad-biking",  name: "Quad Biking",  desc: "Off-road quad trails around the resort grounds.", price: "$3 per person" },
  { id: "horse-riding", name: "Horse Riding", desc: "Guided horse rides, suited to first-timers and experienced riders alike.", price: "$3 per person" },
  { id: "zip-line",     name: "Zip Line",     desc: "A zip line ride across the resort grounds.", price: "$3 per person" },
  { id: "trampolines",  name: "Trampolines",  desc: "A bounce area for the kids, and the kids at heart.", price: "$3 per person" },
  { id: "pool-tables",  name: "Pool Tables",  desc: "Pool tables and recreational games at the bar.", price: "$3 per person" },
  { id: "soccer-field", name: "Soccer Field", desc: "An open field for a proper game — bring your own team or join one already playing.", price: "$3 per person" },
];

const SPORTS_ACADEMY = {
  schedule: "Every Saturday, 8am to 12pm",
  ages: "U6, U8, U11, U14, U17",
  registration: 10,
  subscription: 15,
  whatsapp: "263775943501",
  location: "242 Guzha Seke Road, Chitungwiza",
};

function PhotoOrPlaceholder({ id, name, className }: { id: string; name: string; className: string }) {
  const src = HAS_PHOTO[id];
  if (src) {
    return (
      <div className={`relative overflow-hidden ${className}`}>
        <Image src={src} alt={name} fill className="object-cover" />
      </div>
    );
  }
  return (
    <div className={`flex items-center justify-center ${className}`} style={{ background: "rgb(22 41 29 / 8%)" }}>
      <span className="px-4 text-center font-sans text-[11px] font-medium uppercase tracking-[0.14em] text-ink/30">
        Photo needed: {name}
      </span>
    </div>
  );
}

export default function ActivitiesPage() {
  const allActivities = [...DAMSIDE, ...RECREATIONAL];
  const galleryIds = allActivities.filter((a) => HAS_PHOTO[a.id]);

  return (
    <>
      {/* ── HERO ───────────────────────────────────────────────────────── */}
      <section className="relative h-[70vh] min-h-[480px] overflow-hidden bg-ink">
        <Image
          src="/images/activities/real/boats.jpg"
          alt="Boat cruise on the Damview dam"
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
              Recreational Activities
            </p>
            <h1 className="font-serif text-[clamp(2.5rem,2rem+3vw,5rem)] font-light leading-[1.05] tracking-[-0.02em] text-cream">
              Find your fun.
            </h1>
            <p className="mt-4 font-serif text-[1.1rem] font-light italic text-cream/70">
              From quad bikes to boat cruises, something for every age, every visit.
            </p>
          </div>
        </div>
      </section>

      {/* ── DAMSIDE ────────────────────────────────────────────────────── */}
      <section className="bg-paper py-24 lg:py-32">
        <div
          className="mx-auto max-w-[1440px]"
          style={{ paddingLeft: "max(5vw, 20px)", paddingRight: "max(5vw, 20px)" }}
        >
          <p className="mb-3 font-sans text-[11px] font-medium uppercase tracking-[0.16em] text-ink/40">
            On the Water
          </p>
          <h2 className="mb-16 font-serif text-[clamp(1.9rem,1.3rem+2vw,2.9rem)] font-light leading-[1.1] tracking-[-0.02em] text-ink">
            Damside activities.
          </h2>

          <div className="divide-y divide-ink/10">
            {DAMSIDE.map((act, i) => (
              <div key={act.id} className="grid grid-cols-1 gap-8 py-12 lg:grid-cols-12 lg:gap-16">
                <div className={`lg:col-span-6 ${i % 2 === 1 ? "lg:order-2" : ""}`}>
                  <PhotoOrPlaceholder id={act.id} name={act.name} className="aspect-[4/3] w-full" />
                </div>
                <div className={`flex flex-col justify-center lg:col-span-6 ${i % 2 === 1 ? "lg:order-1" : ""}`}>
                  <span className="mb-3 font-sans text-[11px] font-medium text-ink/30">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="font-serif text-[2rem] font-light leading-[1.1] text-ink">{act.name}</h3>
                  <p className="mt-4 max-w-sm font-sans text-[15px] leading-relaxed text-ink/60">{act.desc}</p>
                  <p className="mt-4 font-sans text-[14px] font-medium text-forest">{act.price}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── RECREATIONAL ───────────────────────────────────────────────── */}
      <section className="bg-cream py-24 lg:py-32">
        <div
          className="mx-auto max-w-[1440px]"
          style={{ paddingLeft: "max(5vw, 20px)", paddingRight: "max(5vw, 20px)" }}
        >
          <p className="mb-3 font-sans text-[11px] font-medium uppercase tracking-[0.16em] text-ink/40">
            On the Ground
          </p>
          <h2 className="mb-16 font-serif text-[clamp(1.9rem,1.3rem+2vw,2.9rem)] font-light leading-[1.1] tracking-[-0.02em] text-ink">
            Recreational activities.
          </h2>

          <div className="divide-y divide-ink/10">
            {RECREATIONAL.map((act, i) => (
              <div key={act.id} className="grid grid-cols-1 gap-8 py-12 lg:grid-cols-12 lg:gap-16">
                <div className={`lg:col-span-6 ${i % 2 === 1 ? "lg:order-2" : ""}`}>
                  <PhotoOrPlaceholder id={act.id} name={act.name} className="aspect-[4/3] w-full" />
                </div>
                <div className={`flex flex-col justify-center lg:col-span-6 ${i % 2 === 1 ? "lg:order-1" : ""}`}>
                  <span className="mb-3 font-sans text-[11px] font-medium text-ink/30">
                    {String(DAMSIDE.length + i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="font-serif text-[2rem] font-light leading-[1.1] text-ink">{act.name}</h3>
                  <p className="mt-4 max-w-sm font-sans text-[15px] leading-relaxed text-ink/60">{act.desc}</p>
                  <p className="mt-4 font-sans text-[14px] font-medium text-forest">{act.price}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── SCROLL-SNAP GALLERY ────────────────────────────────────────── */}
      {galleryIds.length > 0 && (
        <section className="bg-paper py-16 lg:py-20">
          <div
            className="mx-auto mb-8 max-w-[1440px]"
            style={{ paddingLeft: "max(5vw, 20px)", paddingRight: "max(5vw, 20px)" }}
          >
            <p className="font-sans text-[11px] font-medium uppercase tracking-[0.16em] text-ink/40">
              Activity Photos
            </p>
          </div>
          <div
            className="flex snap-x snap-mandatory gap-3 overflow-x-auto pb-4"
            style={{ paddingLeft: "max(5vw, 20px)", paddingRight: "max(5vw, 20px)" }}
          >
            {galleryIds.map((act) => (
              <div
                key={act.id}
                className="relative h-72 w-[80vw] shrink-0 snap-start overflow-hidden sm:w-[55vw] lg:w-[40vw]"
              >
                <Image
                  src={HAS_PHOTO[act.id]}
                  alt={act.name}
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-ink/30" />
                <span className="absolute bottom-5 left-5 font-serif text-lg font-light text-cream">
                  {act.name}
                </span>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* ── SPORTS ACADEMY ─────────────────────────────────────────────── */}
      <section className="bg-ink py-24 lg:py-32">
        <div
          className="mx-auto max-w-[1440px]"
          style={{ paddingLeft: "max(5vw, 20px)", paddingRight: "max(5vw, 20px)" }}
        >
          <p className="mb-3 font-sans text-[11px] font-medium uppercase tracking-[0.16em] text-cream/40">
            Damview Sports Academy
          </p>
          <h2 className="mb-6 font-serif text-[clamp(1.9rem,1.3rem+2vw,2.9rem)] font-light leading-[1.1] tracking-[-0.02em] text-cream">
            Building talent. Building futures.
          </h2>
          <p className="mb-12 max-w-lg font-sans text-[15px] leading-relaxed text-cream/60">
            A kids&apos; football academy on-site at Damview, open to boys and girls of all skill
            levels.
          </p>

          <div className="mb-12 divide-y divide-white-soft/10">
            {[
              ["Schedule", SPORTS_ACADEMY.schedule],
              ["Age groups", SPORTS_ACADEMY.ages],
              ["Registration", `$${SPORTS_ACADEMY.registration} once-off`],
              ["Monthly subscription", `$${SPORTS_ACADEMY.subscription} per month`],
              ["Location", SPORTS_ACADEMY.location],
            ].map(([label, value]) => (
              <div key={label} className="flex flex-col gap-1 py-5 sm:flex-row sm:items-center sm:justify-between">
                <span className="font-sans text-[11px] font-medium uppercase tracking-[0.14em] text-cream/35">{label}</span>
                <span className="font-sans text-[15px] text-cream/80">{value}</span>
              </div>
            ))}
          </div>

          <a
            href={buildWhatsAppUrl(
              SPORTS_ACADEMY.whatsapp,
              "Hi, I'd like to enquire about the Damview Sports Academy for my child."
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block bg-cream px-8 py-4 font-sans text-[13px] font-medium uppercase tracking-[0.1em] text-ink transition-colors hover:bg-white"
          >
            Enquire about the Academy
          </a>
        </div>
      </section>

      {/* ── ENQUIRY ────────────────────────────────────────────────────── */}
      <section className="bg-forest py-24 lg:py-32">
        <div
          className="mx-auto max-w-[1440px]"
          style={{ paddingLeft: "max(5vw, 20px)", paddingRight: "max(5vw, 20px)" }}
        >
          <div className="grid grid-cols-1 gap-16 lg:grid-cols-2">
            <div>
              <p className="mb-3 font-sans text-[11px] font-medium uppercase tracking-[0.16em] text-cream/40">
                Ask Us
              </p>
              <h2 className="mb-6 font-serif text-[clamp(1.9rem,1.3rem+2vw,2.9rem)] font-light leading-[1.1] tracking-[-0.02em] text-cream">
                Ask about an activity.
              </h2>
              <p className="font-sans text-[15px] leading-relaxed text-cream/60">
                We will open a WhatsApp chat with your message ready to send.
              </p>
            </div>
            <ActivitiesEnquiry
              activities={allActivities.map((a) => a.name)}
              whatsappNumber={CONTACT_NUMBERS.primary}
            />
          </div>
        </div>
      </section>
    </>
  );
}
