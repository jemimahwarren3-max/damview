import type { Metadata } from "next";
import { Fraunces, Inter, Bebas_Neue, Caveat } from "next/font/google";
import { SITE_NAME, SITE_URL, SOCIAL_LINKS, WEBSITE_NAV } from "@/lib/constants";
import ToastProvider from "@/components/ui/ToastProvider";
import "./globals.css";

const fraunces = Fraunces({
  variable: "--font-serif-display",
  subsets: ["latin"],
  weight: "variable",
  style: ["normal", "italic"],
  axes: ["opsz"],
});

const inter = Inter({
  variable: "--font-body",
  subsets: ["latin"],
});

const bebasNeue = Bebas_Neue({
  variable: "--font-promo",
  subsets: ["latin"],
  weight: "400",
});

const caveat = Caveat({
  variable: "--font-script",
  subsets: ["latin"],
});

const DESCRIPTION =
  "Damview Resort in Chitungwiza, Zimbabwe - lodges from $25, swimming pool, bar and restaurant, 24/7 gym, boat cruises, quad bikes and outdoor activities on the dam in Chikwanha. Entrance from $2.";
const SHARE_IMAGE = "/images/resort/damview-sunset.jpg";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Damview Resort | Chitungwiza, Zimbabwe",
    template: "%s | Damview Resort",
  },
  description: DESCRIPTION,
  keywords: [
    "Damview Resort",
    "resort Chitungwiza",
    "resort Zimbabwe",
    "accommodation Chitungwiza",
    "day resort Zimbabwe",
    "swimming pool Chitungwiza",
    "lodge Chikwanha",
    "outdoor activities Zimbabwe",
    "dam resort Harare",
    "Chikwanha resort",
  ],
  authors: [{ name: "Damview Resort" }],
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true },
  },
  openGraph: {
    title: "Damview Resort | Chitungwiza, Zimbabwe",
    description: DESCRIPTION,
    url: SITE_URL,
    siteName: SITE_NAME,
    images: [
      {
        url: SHARE_IMAGE,
        width: 1200,
        height: 630,
        alt: "Damview Resort at sunset - dam-side escape in Chitungwiza, Zimbabwe",
      },
    ],
    locale: "en_ZW",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Damview Resort | Chitungwiza, Zimbabwe",
    description: DESCRIPTION,
    images: [SHARE_IMAGE],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Resort",
        "@id": `${SITE_URL}/#resort`,
        name: "Damview Resort",
        description:
          "Dam-side resort in Chitungwiza, Zimbabwe featuring lodges, swimming pool, bar and restaurant, 24/7 gym, boat cruises and outdoor activities.",
        url: SITE_URL,
        telephone: "+263774446001",
        address: {
          "@type": "PostalAddress",
          streetAddress: "242 Guzha Seke Road, Chikwanha",
          addressLocality: "Chitungwiza",
          addressRegion: "Harare Province",
          addressCountry: "ZW",
        },
        openingHours: "Mo-Su 00:00-23:59",
        priceRange: "$$",
        currenciesAccepted: "USD",
        amenityFeature: [
          { "@type": "LocationFeatureSpecification", name: "Swimming Pool", value: true },
          { "@type": "LocationFeatureSpecification", name: "Bar & Restaurant", value: true },
          { "@type": "LocationFeatureSpecification", name: "Gym", value: true },
          { "@type": "LocationFeatureSpecification", name: "Boat Cruises", value: true },
          { "@type": "LocationFeatureSpecification", name: "Quad Bikes", value: true },
          { "@type": "LocationFeatureSpecification", name: "Events Venue", value: true },
          { "@type": "LocationFeatureSpecification", name: "Free Parking", value: true },
        ],
        sameAs: [SOCIAL_LINKS.facebook],
        image: `${SITE_URL}${SHARE_IMAGE}`,
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: SITE_URL,
        name: "Damview Resort",
        description: DESCRIPTION,
        publisher: { "@id": `${SITE_URL}/#resort` },
      },
      ...WEBSITE_NAV.filter((item) => item.href !== "/").map((item) => ({
        "@type": "SiteNavigationElement",
        name: item.label,
        url: `${SITE_URL}${item.href}`,
      })),
    ],
  };

  return (
    <html
      lang="en"
      className={`${fraunces.variable} ${inter.variable} ${bebasNeue.variable} ${caveat.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col font-sans">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <ToastProvider />
        {children}
      </body>
    </html>
  );
}
