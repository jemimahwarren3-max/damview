import type { Metadata } from "next";
import Image from "next/image";
import { getGymPackages, GYM_IMAGE } from "@/lib/data/gym";
import { SITE_NAME, SITE_URL, LOCAL_BUSINESS, CONTACT_NUMBERS } from "@/lib/constants";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { GymEnquiry } from "@/components/gym/GymEnquiry";

const WORKOUT_CLASSES = [
  "Zumba",
  "Aerobics",
  "Board Stepping",
  "Kata Box",
  "Spin Class",
  "Functional Training",
  "Yoga",
  "Aqua Aerobics",
  "Cardio",
  "Auto Boxing",
  "HIIT Marathon",
];

const GYM_PHOTOS = [
  "/images/gym/real/gym-1.jpg",
  "/images/gym/real/gym-2.jpg",
  "/images/gym/real/gym-3.jpg",
];

export const metadata: Metadata = {
  title: "24-Hour Gym in Chitungwiza — Memberships From $30 | Damview Fitness Club",
  description:
    "Damview Fitness Club: 24-hour gym in Chitungwiza. Full equipment, 11 workout classes, memberships from $30 per month on Seke Road, Chikwanha.",
  openGraph: {
    title: `24-Hour Gym in Chitungwiza — Memberships From $30 | ${SITE_NAME}`,
    description:
      "Damview Fitness Club: 24-hour gym in Chitungwiza. Full equipment, 11 workout classes, memberships from $30 per month.",
    url: `${SITE_URL}/gym`,
  },
  alternates: { canonical: `${SITE_URL}/gym` },
};

export default async function GymPage() {
  const gymPackages = await getGymPackages();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": ["SportsActivityLocation", "HealthClub"],
    "@id": `${SITE_URL}/gym#service`,
    name: "Damview Fitness Club",
    description:
      "24-hour gym in Chitungwiza. Memberships from $30 per month with 11 workout classes. At Damview Resort on Seke Road, Chikwanha.",
    url: `${SITE_URL}/gym`,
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
          src={GYM_IMAGE}
          alt="Inside Damview Fitness Club"
          fill
          priority
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-ink/55" />
        <div
          className="absolute inset-0 flex flex-col justify-end pb-16"
          style={{ paddingLeft: "max(5vw, 20px)", paddingRight: "max(5vw, 20px)" }}
        >
          <div className="mx-auto w-full max-w-[1440px]">
            <p className="mb-3 font-sans text-[11px] font-medium uppercase tracking-[0.16em] text-cream/50">
              Damview Fitness Club
            </p>
            <h1 className="font-serif text-[clamp(2.5rem,2rem+3vw,5rem)] font-light leading-[1.05] tracking-[-0.02em] text-cream">
              More than a gym.
            </h1>
            <p className="mt-4 font-serif text-[1.1rem] font-light italic text-cream/70">
              Open 24 hours, every day.
            </p>
          </div>
        </div>
      </section>

      {/* ── MEMBERSHIPS ────────────────────────────────────────────────── */}
      <section className="bg-ink py-24 lg:py-32">
        <div
          className="mx-auto max-w-[1440px]"
          style={{ paddingLeft: "max(5vw, 20px)", paddingRight: "max(5vw, 20px)" }}
        >
          <p className="mb-3 font-sans text-[11px] font-medium uppercase tracking-[0.16em] text-cream/40">
            Membership
          </p>
          <h2 className="mb-4 font-serif text-[clamp(1.9rem,1.3rem+2vw,2.9rem)] font-light leading-[1.1] tracking-[-0.02em] text-cream">
            Pick the tier that fits your lifestyle.
          </h2>
          <p className="mb-16 max-w-lg font-sans text-[15px] leading-relaxed text-cream/50">
            Premium and Premium Plus are monthly add-ons on top of Standard, not separate
            memberships. A one-time $10 joining fee applies for new members.
          </p>

          {/* three-column membership table */}
          <div className="grid grid-cols-1 divide-y divide-white-soft/10 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
            {gymPackages.map((pkg, i) => (
              <div
                key={pkg.id}
                className={`py-10 sm:px-10 sm:first:pl-0 sm:last:pr-0 ${
                  i === 0 ? "" : "border-t border-white-soft/10 sm:border-t-0"
                }`}
              >
                <p className="mb-1 font-sans text-[11px] font-medium uppercase tracking-[0.14em] text-cream/35">
                  {i === 0 ? "Base" : `Add-on ${i}`}
                </p>
                <h3 className="font-serif text-[1.5rem] font-light text-cream">
                  {i === 0 ? "Standard" : i === 1 ? "Premium" : "Premium Plus"}
                </h3>
                <p className="mt-2 font-sans text-[1.4rem] font-light tabular-nums text-moss">
                  {pkg.price != null ? `$${pkg.price}` : "TBC"}
                  <span className="ml-1 font-sans text-[13px] text-cream/35">/ month</span>
                </p>
                <ul className="mt-6 space-y-3">
                  {pkg.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-3">
                      <span className="mt-1.5 h-1 w-1 shrink-0 bg-moss" />
                      <span className="font-sans text-[14px] leading-relaxed text-cream/65">
                        {feature}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── PHOTOS ─────────────────────────────────────────────────────── */}
      <section className="bg-paper py-24 lg:py-32">
        <div
          className="mx-auto max-w-[1440px]"
          style={{ paddingLeft: "max(5vw, 20px)", paddingRight: "max(5vw, 20px)" }}
        >
          <p className="mb-3 font-sans text-[11px] font-medium uppercase tracking-[0.16em] text-ink/40">
            See For Yourself
          </p>
          <h2 className="mb-14 font-serif text-[clamp(1.9rem,1.3rem+2vw,2.9rem)] font-light leading-[1.1] tracking-[-0.02em] text-ink">
            Inside our gym.
          </h2>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            {GYM_PHOTOS.map((src) => (
              <div key={src} className="relative aspect-[4/3] overflow-hidden">
                <Image
                  src={src}
                  alt="Inside Damview Fitness Club"
                  fill
                  className="object-cover transition-transform duration-[1.2s] hover:scale-105"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CLASSES ────────────────────────────────────────────────────── */}
      <section className="bg-cream py-24 lg:py-32">
        <div
          className="mx-auto max-w-[1440px]"
          style={{ paddingLeft: "max(5vw, 20px)", paddingRight: "max(5vw, 20px)" }}
        >
          <p className="mb-3 font-sans text-[11px] font-medium uppercase tracking-[0.16em] text-ink/40">
            Workout Services
          </p>
          <h2 className="mb-12 font-serif text-[clamp(1.9rem,1.3rem+2vw,2.9rem)] font-light leading-[1.1] tracking-[-0.02em] text-ink">
            Classes included with membership.
          </h2>
          <div className="divide-y divide-ink/8">
            {WORKOUT_CLASSES.map((cls, i) => (
              <div key={cls} className="flex items-center gap-6 py-4">
                <span className="w-6 font-sans text-[11px] font-medium text-ink/30">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="font-sans text-[16px] text-ink">{cls}</span>
              </div>
            ))}
          </div>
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
                Membership Enquiry
              </p>
              <h2 className="mb-6 font-serif text-[clamp(1.9rem,1.3rem+2vw,2.9rem)] font-light leading-[1.1] tracking-[-0.02em] text-cream">
                Ask about a membership.
              </h2>
              <p className="font-sans text-[15px] leading-relaxed text-cream/60">
                We will open a WhatsApp chat with your enquiry ready to send.
              </p>
              <div className="mt-10 space-y-4 border-t border-white-soft/10 pt-10">
                {gymPackages.map((pkg, i) => (
                  <div key={pkg.id} className="flex items-center justify-between">
                    <span className="font-sans text-[14px] text-cream/60">
                      {i === 0 ? "Standard" : i === 1 ? "Premium add-on" : "Premium Plus add-on"}
                    </span>
                    <span className="font-sans text-[14px] font-medium text-cream">
                      {pkg.price != null ? `$${pkg.price} / month` : "TBC"}
                    </span>
                  </div>
                ))}
                <div className="flex items-center justify-between pt-2">
                  <span className="font-sans text-[14px] text-cream/60">Joining fee (once-off)</span>
                  <span className="font-sans text-[14px] font-medium text-cream">$10</span>
                </div>
              </div>
            </div>

            <GymEnquiry
              packages={gymPackages.map((p, i) => ({
                id: p.id,
                label: i === 0 ? "Standard ($30/month)" : i === 1 ? "Premium add-on ($15/month)" : "Premium Plus add-on ($10/month)",
              }))}
              whatsappNumber={CONTACT_NUMBERS.primary}
            />
          </div>
        </div>
      </section>
    </>
  );
}
