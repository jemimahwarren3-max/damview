import type { Metadata } from "next";
import { CONTACT_NUMBERS, LOCATION, SITE_NAME, ENTRANCE_FEE, SOCIAL_LINKS, SITE_URL, LOCAL_BUSINESS } from "@/lib/constants";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { FacebookIcon } from "@/components/shared/FacebookIcon";
import { GeneralEnquiry } from "@/components/contact/GeneralEnquiry";

export const metadata: Metadata = {
  title: "Contact Damview Resort — Chitungwiza, Zimbabwe",
  description:
    "Contact Damview Resort in Chikwanha, Chitungwiza: call or WhatsApp 077 444 6001, open 24 hours along Seke Road next to Zuva Service Station. Entrance from $2.",
  openGraph: {
    title: `Contact Damview Resort — Chitungwiza, Zimbabwe | ${SITE_NAME}`,
    description:
      "Contact Damview Resort in Chikwanha, Chitungwiza: call or WhatsApp 077 444 6001, open 24 hours along Seke Road. Entrance from $2.",
    url: `${SITE_URL}/contact`,
  },
  alternates: { canonical: `${SITE_URL}/contact` },
};

export default function ContactPage() {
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
    sameAs: [SOCIAL_LINKS.facebook],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* ── HEADER ────────────────────────────────────────────────────────── */}
      <section className="bg-paper pb-0 pt-[120px] lg:pt-[160px]">
        <div
          className="mx-auto max-w-[1440px]"
          style={{ paddingLeft: "max(5vw, 20px)", paddingRight: "max(5vw, 20px)" }}
        >
          <p className="mb-3 font-sans text-[11px] font-medium uppercase tracking-[0.16em] text-ink/40">
            Contact
          </p>
          <h1 className="mb-16 font-serif text-[clamp(2.5rem,2rem+3vw,5rem)] font-light leading-[1.05] tracking-[-0.02em] text-ink">
            Come find us.
          </h1>
        </div>
      </section>

      {/* ── SPLIT: DETAILS + ENQUIRY ───────────────────────────────────────── */}
      <section className="bg-paper pb-24 lg:pb-32">
        <div
          className="mx-auto max-w-[1440px]"
          style={{ paddingLeft: "max(5vw, 20px)", paddingRight: "max(5vw, 20px)" }}
        >
          <div className="grid grid-cols-1 gap-20 lg:grid-cols-2">

            {/* contact details */}
            <div>
              <p className="mb-3 font-sans text-[11px] font-medium uppercase tracking-[0.16em] text-ink/40">
                Get In Touch
              </p>
              <h2 className="mb-10 font-serif text-[clamp(1.9rem,1.3rem+2vw,2.9rem)] font-light leading-[1.1] tracking-[-0.02em] text-ink">
                Call, WhatsApp or drop by.
              </h2>

              <div className="mb-10 flex flex-col gap-3">
                {[
                  { number: CONTACT_NUMBERS.primary, display: "077 444 6001", label: "Main" },
                  { number: CONTACT_NUMBERS.secondary, display: "077 444 6004", label: "WhatsApp" },
                ].map(({ number, display, label }) => (
                  <a
                    key={number}
                    href={buildWhatsAppUrl(number, "Hi, I would like to enquire about Damview Resort.")}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between border border-ink/12 bg-cream px-5 py-4 transition-colors hover:border-ink/40 hover:bg-white-soft"
                  >
                    <div>
                      <span className="font-sans text-[11px] font-medium uppercase tracking-[0.12em] text-ink/35">{label}</span>
                      <p className="mt-0.5 font-serif text-[1.5rem] font-light text-ink">{display}</p>
                    </div>
                    <span className="font-sans text-[11px] font-medium uppercase tracking-[0.12em] text-ink/40">
                      WhatsApp
                    </span>
                  </a>
                ))}
              </div>

              <div className="divide-y divide-ink/10">
                <div className="flex justify-between py-5">
                  <span className="font-sans text-[12px] font-medium uppercase tracking-[0.12em] text-ink/40">Address</span>
                  <span className="max-w-[55%] text-right font-sans text-[14px] text-ink/70">
                    Chikwanha, Seke Road, next to Zuva Service Station, Chitungwiza
                  </span>
                </div>
                <div className="flex justify-between py-5">
                  <span className="font-sans text-[12px] font-medium uppercase tracking-[0.12em] text-ink/40">Hours</span>
                  <span className="font-sans text-[14px] text-ink/70">Open 24 hours, every day</span>
                </div>
                <div className="flex justify-between py-5">
                  <span className="font-sans text-[12px] font-medium uppercase tracking-[0.12em] text-ink/40">Entrance</span>
                  <span className="font-sans text-[14px] text-ink/70">
                    ${ENTRANCE_FEE.weekday} weekdays &middot; ${ENTRANCE_FEE.weekend} weekends
                  </span>
                </div>
                <div className="flex justify-between py-5">
                  <span className="font-sans text-[12px] font-medium uppercase tracking-[0.12em] text-ink/40">Facebook</span>
                  <a
                    href={SOCIAL_LINKS.facebook}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 font-sans text-[14px] text-ink/70 underline underline-offset-2 hover:text-ink"
                  >
                    <FacebookIcon size={14} />
                    Damview Chitown
                  </a>
                </div>
              </div>
            </div>

            {/* general enquiry */}
            <div>
              <p className="mb-3 font-sans text-[11px] font-medium uppercase tracking-[0.16em] text-ink/40">
                Send a Message
              </p>
              <h2 className="mb-10 font-serif text-[clamp(1.9rem,1.3rem+2vw,2.9rem)] font-light leading-[1.1] tracking-[-0.02em] text-ink">
                What can we help with?
              </h2>
              <GeneralEnquiry whatsappNumber={CONTACT_NUMBERS.primary} />
            </div>

          </div>
        </div>
      </section>

      {/* ── MAP ───────────────────────────────────────────────────────────── */}
      <div className="h-[380px] w-full border-t border-ink/10">
        <iframe
          title="Damview Resort location"
          src={`https://maps.google.com/maps?q=${encodeURIComponent(LOCATION)}&z=15&output=embed`}
          className="h-full w-full"
          loading="lazy"
        />
      </div>
    </>
  );
}
