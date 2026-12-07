import type { Metadata } from "next";
import Link from "next/link";
import { ChevronDown } from "lucide-react";
import { PageHero } from "@/components/shared/PageHero";
import { Container } from "@/components/shared/Container";
import { SITE_NAME, SITE_URL, LOCATION, ENTRANCE_FEE, CONTACT_NUMBERS } from "@/lib/constants";

export const metadata: Metadata = {
  title: "FAQ - Frequently Asked Questions about Damview Resort",
  description:
    "Answers to common questions about Damview Resort in Chitungwiza: entrance fees, accommodation, activities, gym membership, events and how to find us.",
  openGraph: {
    title: `FAQ - Frequently Asked Questions | ${SITE_NAME}`,
    description:
      "Answers to common questions about Damview Resort in Chitungwiza: entrance fees, accommodation, activities, gym membership, events and how to find us.",
    url: "/faq",
  },
  alternates: { canonical: `${SITE_URL}/faq` },
};

const FAQS = [
  {
    question: "Where is Damview Resort located?",
    answer:
      "Damview Resort is located in Chikwanha, Chitungwiza, Zimbabwe. The full address is: Damview, along Seke Road, next to Zuva Service Station, Chitungwiza. It is easily accessible from Harare via the Seke Road route.",
  },
  {
    question: "What are the opening hours of Damview Resort?",
    answer:
      "Damview Resort is open 24 hours a day, 7 days a week, 365 days a year. The gym, accommodation and facilities are available at all hours.",
  },
  {
    question: "What is the entrance fee at Damview Resort?",
    answer: `Entrance to Damview Resort costs $${ENTRANCE_FEE.weekday} per person on weekdays, and $${ENTRANCE_FEE.weekend} per person on weekends and public holidays. This fee covers access to the pool, grounds and gym facilities.`,
  },
  {
    question: "What activities are available at Damview Resort?",
    answer:
      "Damview Resort offers a wide range of activities: swimming pool, boat cruises from $5 per person, pedal boats from $3 per person, quad biking, horse riding, zip lines, trampolines, pool tables, a 24/7 gym and a soccer field. There is also a kids' football academy (Damview Sports Academy) every Saturday from 8am to 12pm.",
  },
  {
    question: "How do I book accommodation at Damview Resort?",
    answer:
      "Lodges at Damview Resort can be booked through the accommodation page on this website. You can submit an enquiry directly and the team will confirm your booking by WhatsApp. Day rates start from $25 for a 12-hour stay, and an hourly rate of $5 per hour (minimum 2 hours) is also available.",
  },
  {
    question: "How much does accommodation cost at Damview Resort?",
    answer:
      "Lodge rates start from $25 per 12-hour day stay. An hourly rate of $5 per hour is available for stays under 12 hours, with a minimum of 2 hours. Rates vary by room block — visit the accommodation page for a full list of current prices.",
  },
  {
    question: "Does Damview Resort have a gym?",
    answer:
      "Yes. Damview's Fitness Club is open 24 hours a day. Standard membership costs from $30 per month, plus a one-time $10 joining fee for new members. Premium and Premium Plus add-on tiers are available. The gym offers 11 workout classes including Zumba, Spin, Yoga, HIIT and Aqua Aerobics.",
  },
  {
    question: "Can I hire a venue at Damview Resort for an event?",
    answer:
      "Yes. Damview Resort hosts birthdays, graduations, weddings, family gatherings, private parties and corporate events. The venue includes gazebos, outdoor seating, a resident DJ and dance floor, and scenic spots for photography beside the dam. Submit an event enquiry on the events page to request a custom quotation.",
  },
  {
    question: "Does Damview Resort have a bar and restaurant?",
    answer:
      "Yes. The Dam Food Bar at Damview Resort offers a fully stocked bar with regular wine specials, a butchery with fresh cuts for the braai, a braai stand and charcoal from $10, and a food menu. Ask on WhatsApp for today's specials.",
  },
  {
    question: "How do I contact Damview Resort?",
    answer: `You can reach Damview Resort by calling or WhatsApp on 077 444 6001 or 077 444 6004. You can also send an enquiry through the contact page on this website. The resort is located at: ${LOCATION}.`,
  },
  {
    question: "Is Damview Resort suitable for families with children?",
    answer:
      "Yes. Damview Resort has activities for all ages: a swimming pool, trampolines, pool tables, horse riding, quad bikes and zip lines for kids and teenagers, plus a Damview Sports Academy (kids' football) every Saturday. There are also relaxed waterfront areas, gazebos and restaurant facilities for the whole family.",
  },
  {
    question: "How far is Damview Resort from Harare?",
    answer:
      "Damview Resort in Chitungwiza is approximately 25–30 kilometres from central Harare, accessible via the Seke Road. It is a short drive from most parts of Harare and the greater Chitungwiza area.",
  },
];

export default function FAQPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQS.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <PageHero
        eyebrow="FAQ"
        title="Frequently Asked Questions."
        subtitle="Everything you need to know before you visit."
        image="https://images.pexels.com/photos/137569/pexels-photo-137569.jpeg?auto=compress&cs=tinysrgb&w=1600"
      />

      <section className="py-20">
        <Container className="max-w-3xl">
          <div className="divide-y divide-border">
            {FAQS.map((faq) => (
              <details key={faq.question} className="group py-5">
                <summary className="flex cursor-pointer list-none items-start justify-between gap-4">
                  <h2 className="font-serif text-lg text-dv-forest">{faq.question}</h2>
                  <ChevronDown
                    size={20}
                    className="mt-0.5 shrink-0 text-dv-gold transition-transform group-open:rotate-180"
                  />
                </summary>
                <p className="mt-3 text-dv-black/75 leading-relaxed">{faq.answer}</p>
              </details>
            ))}
          </div>

          <div className="mt-16 rounded-2xl bg-dv-cream p-8 text-center">
            <p className="font-serif text-xl text-dv-forest">
              Still have a question?
            </p>
            <p className="mt-2 text-sm text-dv-black/70">
              Our team is available 24/7. Call or WhatsApp us directly.
            </p>
            <div className="mt-4 flex flex-wrap justify-center gap-3">
              <Link
                href={`https://wa.me/${CONTACT_NUMBERS.primary}?text=Hi%2C+I+have+a+question+about+Damview+Resort.`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-dv-forest px-6 py-3 text-sm font-semibold text-dv-ivory hover:bg-dv-pool"
              >
                WhatsApp 077 444 6001
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-full border border-dv-forest px-6 py-3 text-sm font-semibold text-dv-forest hover:bg-dv-forest hover:text-dv-ivory"
              >
                Contact page
              </Link>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}