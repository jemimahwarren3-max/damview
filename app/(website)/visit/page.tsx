import type { Metadata } from "next";
import Link from "next/link";
import { LOCATION, CONTACT_NUMBERS, SOCIAL_LINKS, SITE_URL, ENTRANCE_FEE, LOCAL_BUSINESS, SITE_NAME } from "@/lib/constants";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

export const metadata: Metadata = {
  title: "Visit Damview Resort — Directions, Hours & Entrance",
  description:
    "Plan your visit to Damview Resort in Chitungwiza. Address, opening hours, entrance fees, phone numbers, WhatsApp and directions.",
  alternates: { canonical: `${SITE_URL}/visit` },
};

const DIRECTIONS_URL =
  "https://www.google.com/maps/search/?api=1&query=Damview%2C%20Chikwanha%2C%20along%20Seke%20Road%2C%20next%20to%20Zuva%20Service%20Station%2C%20Chitungwiza";

export default function VisitPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": `${SITE_URL}#local`,
    name: SITE_NAME,
    url: SITE_URL,
    telephone: LOCAL_BUSINESS.telephone,
    address: LOCAL_BUSINESS.address,
    geo: LOCAL_BUSINESS.geo,
    openingHours: LOCAL_BUSINESS.openingHours,
    hasMap: LOCAL_BUSINESS.hasMap,
    areaServed: LOCAL_BUSINESS.areaServed,
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
    <div className="bg-paper text-ink">
      <section className="pt-[120px] pb-20 lg:pt-[160px] lg:pb-32">
        <div
          className="mx-auto max-w-[1440px]"
          style={{ paddingLeft: "max(5vw, 20px)", paddingRight: "max(5vw, 20px)" }}
        >
          <p className="mb-4 font-sans text-[12px] font-medium uppercase tracking-[0.16em] text-ink/50">
            Find Us
          </p>
          <h1 className="mb-6 max-w-2xl font-serif text-[clamp(2.25rem,1.6rem+2.2vw,2.9rem)] font-light leading-[1.08] tracking-[-0.02em] text-balance">
            Your next good day starts here.
          </h1>
          <p className="mb-16 max-w-xl font-serif text-[1.25rem] font-light italic leading-relaxed text-ink/70 lg:text-[1.5rem]">
            Come through, bring your people and experience Damview.
          </p>

          <div className="grid grid-cols-1 gap-12 lg:grid-cols-2">
            <div className="space-y-8">
              <div>
                <p className="mb-2 font-sans text-[11px] font-medium uppercase tracking-[0.16em] text-ink/40">
                  Address
                </p>
                <p className="text-[18px] leading-relaxed">{LOCATION}</p>
              </div>

              <div>
                <p className="mb-2 font-sans text-[11px] font-medium uppercase tracking-[0.16em] text-ink/40">
                  Hours
                </p>
                <p className="text-[18px]">Open 24 hours, every day</p>
              </div>

              <div>
                <p className="mb-2 font-sans text-[11px] font-medium uppercase tracking-[0.16em] text-ink/40">
                  Entrance
                </p>
                <p className="text-[18px]">
                  ${ENTRANCE_FEE.weekday} weekdays &middot; ${ENTRANCE_FEE.weekend} weekends and public holidays
                </p>
              </div>

              <div>
                <p className="mb-2 font-sans text-[11px] font-medium uppercase tracking-[0.16em] text-ink/40">
                  Phone
                </p>
                <a href="tel:+263774446001" className="block text-[18px] hover:text-moss">
                  077 444 6001
                </a>
              </div>

              <div>
                <p className="mb-2 font-sans text-[11px] font-medium uppercase tracking-[0.16em] text-ink/40">
                  WhatsApp
                </p>
                <a
                  href={buildWhatsAppUrl(
                    CONTACT_NUMBERS.secondary,
                    "Hi, I'd like to enquire about Damview Resort."
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block text-[18px] hover:text-moss"
                >
                  077 444 6004
                </a>
              </div>

              <div>
                <p className="mb-2 font-sans text-[11px] font-medium uppercase tracking-[0.16em] text-ink/40">
                  Facebook
                </p>
                <a
                  href={SOCIAL_LINKS.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block text-[18px] hover:text-moss"
                >
                  facebook.com/damviewchitown
                </a>
              </div>
            </div>

            <div className="flex flex-col gap-4 lg:items-start">
              <a
                href={DIRECTIONS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block bg-forest px-8 py-4 font-sans text-[15px] font-medium tracking-[0.04em] text-cream transition-colors hover:bg-moss"
              >
                Get Directions
              </a>
              <a
                href={buildWhatsAppUrl(
                  CONTACT_NUMBERS.secondary,
                  "Hi, I'd like to enquire about Damview Resort."
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block border border-ink px-8 py-4 font-sans text-[15px] font-medium tracking-[0.04em] text-ink transition-colors hover:bg-ink hover:text-cream"
              >
                Chat on WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
    </>
  );
}
