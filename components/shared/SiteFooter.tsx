import Image from "next/image";
import { CONTACT_NUMBERS, LOCATION, SOCIAL_LINKS } from "@/lib/constants";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

const DIRECTIONS_URL =
  "https://www.google.com/maps/search/?api=1&query=Damview%2C%20Chikwanha%2C%20along%20Seke%20Road%2C%20next%20to%20Zuva%20Service%20Station%2C%20Chitungwiza";

export function SiteFooter() {
  return (
    <footer className="bg-forest text-cream">
      <div
        className="mx-auto max-w-[1440px] py-20 lg:py-24"
        style={{ paddingLeft: "max(5vw, 20px)", paddingRight: "max(5vw, 20px)" }}
      >
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Image
              src="/images/brand/logo-light.png"
              alt="Damview Resort logo"
              width={140}
              height={47}
              className="h-8 w-auto"
            />
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-cream/70">{LOCATION}</p>
            <p className="mt-1 text-sm text-cream/70">Open 24 hours, every day</p>
          </div>

          <div className="lg:col-span-4">
            <p className="mb-4 font-sans text-[11px] font-medium uppercase tracking-[0.16em] text-cream/40">
              Contact
            </p>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="tel:+263774446001" className="text-cream/80 transition-colors hover:text-cream">
                  077 444 6001
                </a>
              </li>
              <li>
                <a
                  href={buildWhatsAppUrl(
                    CONTACT_NUMBERS.secondary,
                    "Hi, I'd like to enquire about Damview Resort."
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-cream/80 transition-colors hover:text-cream"
                >
                  077 444 6004 (WhatsApp)
                </a>
              </li>
              <li>
                <a
                  href={SOCIAL_LINKS.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-cream/80 transition-colors hover:text-cream"
                >
                  Facebook
                </a>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-3">
            <a
              href={DIRECTIONS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block border border-cream/25 px-6 py-3 text-sm font-medium text-cream transition-colors hover:border-cream hover:bg-cream/5"
            >
              Get Directions
            </a>
          </div>
        </div>

        <div className="mt-16 h-px bg-white-soft/10" />
        <p className="mt-6 text-xs text-cream/35">&copy; 2026 Damview Resort. All rights reserved.</p>
      </div>
    </footer>
  );
}
