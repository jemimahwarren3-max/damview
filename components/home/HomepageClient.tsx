"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  LOCATION,
  CONTACT_NUMBERS,
  ENTRANCE_FEE,
  SOCIAL_LINKS,
  EVENT_CATEGORIES,
} from "@/lib/constants";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { WaterLetters } from "@/components/WaterLetters";

// ─── data ────────────────────────────────────────────────────────────────────

const EXPERIENCES = [
  {
    no: "01",
    title: "Relax",
    copy: "Swimming, peaceful outdoor spaces, comfortable lodges and time away from everyday routines.",
    img: "/images/resort/damview-pool.jpg",
    href: "/accommodation",
    span: "lg:col-span-7 lg:row-span-2",
    h: "h-[26rem] lg:h-full",
  },
  {
    no: "02",
    title: "Explore",
    copy: "Boat cruises, pedal boats, quad bikes and outdoor activities on and off the water.",
    img: "/images/activities/real/boats.jpg",
    href: "/activities",
    span: "lg:col-span-5",
    h: "h-72 lg:h-80",
  },
  {
    no: "03",
    title: "Celebrate",
    copy: "Good food, drinks, entertainment and memorable occasions with friends and family.",
    img: "/images/resort/damview-water-2.jpg",
    href: "/events",
    span: "lg:col-span-5",
    h: "h-72 lg:h-80",
  },
] as const;

const ROOM_SHOTS = [
  "/images/accommodation/real/room-3.jpg",
  "/images/accommodation/real/room-1.jpg",
  "/images/accommodation/real/room-4.jpg",
];

const DINING_SHOTS = [
  "/images/restaurant/real/exterior.jpg",
  "/images/restaurant/real/interior.jpg",
];

const ACTIVITY_SHOTS = [
  { img: "/images/activities/real/boats.jpg", label: "Boat cruises" },
  { img: "/images/activities/real/soccer-field.jpg", label: "Football pitch" },
  { img: "/images/activities/real/pool-tables.jpg", label: "Pool tables" },
];

const GALLERY_ITEMS = [
  { caption: "Our rooms", image: "/images/accommodation/real/room-1.jpg" },
  { caption: "The pool", image: "/images/resort/damview-pool.jpg" },
  { caption: "On the water", image: "/images/resort/damview-water-1.jpg" },
  { caption: "Pool tables", image: "/images/activities/real/pool-tables.jpg" },
  { caption: "Our rooms", image: "/images/accommodation/real/room-2.jpg" },
  { caption: "Sunset on the dam", image: "/images/resort/damview-water-2.jpg" },
  { caption: "Our rooms", image: "/images/accommodation/real/room-4.jpg" },
  { caption: "Dam Food Bar", image: "/images/restaurant/real/interior.jpg" },
];

// ─── component ───────────────────────────────────────────────────────────────

export default function HomepageClient() {
  const heroRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    Promise.all([
      import("gsap").then((m) => m.gsap ?? m.default),
      import("gsap/ScrollTrigger").then((m) => m.ScrollTrigger ?? m.default),
      import("lenis").then((m) => m.default),
    ]).then(([gsap, ScrollTrigger, Lenis]) => {
      gsap.registerPlugin(ScrollTrigger);

      const lenis = new Lenis({ lerp: 0.08, smoothWheel: true });
      lenis.on("scroll", ScrollTrigger.update);
      gsap.ticker.add((t) => lenis.raf(t * 1000));
      gsap.ticker.lagSmoothing(0);

      if (reduced) return;

      if (heroRef.current) {
        gsap.to(heroRef.current, {
          y: "20%",
          ease: "none",
          scrollTrigger: {
            trigger: heroRef.current.parentElement,
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        });
      }

      gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((el) => {
        gsap.fromTo(
          el,
          { opacity: 0, y: 32 },
          {
            opacity: 1,
            y: 0,
            duration: 0.9,
            ease: "power3.out",
            scrollTrigger: {
              trigger: el,
              start: "top 90%",
              toggleActions: "play none none none",
            },
          }
        );
      });

      return () => {
        lenis.destroy();
        ScrollTrigger.getAll().forEach((t) => t.kill());
      };
    });
  }, []);

  return (
    <>
      {/* ══ HERO ════════════════════════════════════════════════════════════ */}
      <section className="relative h-[100svh] min-h-[560px] overflow-hidden bg-ink">
        <div ref={heroRef} className="absolute inset-0 scale-110" style={{ willChange: "transform" }}>
          <Image
            src="/images/resort/damview-dam-sunset.png"
            alt="Golden sunset over the Damview dam, Chitungwiza"
            fill
            priority
            className="object-cover object-center"
            sizes="100vw"
          />
        </div>

        {/* solid dark overlay — no gradient */}
        <div className="absolute inset-0 bg-ink/35" />

        {/* centered title */}
        <div className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center">
          <p className="mb-6 font-sans text-[11px] font-medium uppercase tracking-[0.32em] text-white/60">
            Chitungwiza · Zimbabwe
          </p>
          <h1
            className="font-serif font-light text-white"
            style={{
              fontSize: "clamp(5rem, 18vw, 15rem)",
              lineHeight: 1,
              letterSpacing: "-0.02em",
            }}
          >
            Damview
          </h1>
          <p className="mt-6 font-sans text-[11px] font-medium uppercase tracking-[0.28em] text-white/80">
            Good times. Great views. Unforgettable moments.
          </p>
        </div>

        {/* bottom CTAs */}
        <div className="absolute bottom-10 left-0 right-0 flex flex-col items-center gap-6">
          <div className="flex flex-col items-center gap-3 sm:flex-row">
            <Link
              href="/accommodation"
              className="inline-block bg-cream px-8 py-3.5 font-sans text-[13px] font-medium uppercase tracking-[0.1em] text-ink transition-colors hover:bg-white"
            >
              Book a Stay
            </Link>
            <Link
              href="/about"
              className="inline-block border border-white/50 px-8 py-3.5 font-sans text-[13px] font-medium uppercase tracking-[0.1em] text-white transition-colors hover:border-white hover:bg-white/10"
            >
              Explore Damview
            </Link>
          </div>
          <div className="flex flex-col items-center gap-1 opacity-50">
            <span className="font-sans text-[10px] uppercase tracking-[0.3em] text-white">Scroll</span>
            <svg width="12" height="12" viewBox="0 0 12 12" fill="none" className="animate-bounce text-white" aria-hidden="true">
              <path d="M6 1v10M1 6l5 5 5-5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
        </div>
      </section>

      {/* ══ WELCOME ═════════════════════════════════════════════════════════ */}
      <section className="bg-paper py-24 lg:py-36">
        <div
          className="mx-auto max-w-[1440px]"
          style={{ paddingLeft: "max(5vw, 20px)", paddingRight: "max(5vw, 20px)" }}
        >
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-5">
              <WaterLetters
                text="Welcome to Damview"
                as="h2"
                className="font-serif text-[clamp(2.25rem,1.6rem+2.2vw,2.9rem)] font-light leading-[1.08] tracking-[-0.02em] text-ink"
              />
              <p
                data-reveal
                className="mt-5 font-serif text-[1.1rem] font-light italic leading-relaxed text-ink/60"
              >
                Your place to unwind, connect and enjoy.
              </p>
              <p data-reveal className="mt-7 max-w-sm text-[1rem] leading-relaxed text-ink/70">
                Whether you are visiting for a relaxing afternoon, spending time with family,
                enjoying an outing with friends or planning a special occasion, Damview brings
                together the experiences that make time well spent.
              </p>
              <div data-reveal className="mt-10 flex flex-wrap gap-x-10 gap-y-5">
                {[
                  ["24/7", "Open every day"],
                  ["6+", "Outdoor activities"],
                  ["4", "Accommodation blocks"],
                ].map(([n, l]) => (
                  <div key={l}>
                    <div className="font-serif text-[2.5rem] font-light leading-none text-forest">{n}</div>
                    <div className="mt-1 font-sans text-[11px] uppercase tracking-[0.14em] text-ink/40">{l}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-7">
              <div data-reveal className="relative h-80 overflow-hidden lg:h-[36rem]">
                <Image
                  src="/images/resort/pool-damside.jpg"
                  alt="The pool and pavilion at Damview Resort"
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-ink/40" />
                <p className="absolute bottom-6 left-6 right-6 font-serif text-xl font-light italic text-cream lg:text-2xl">
                  Good times, great views, right here in Chitungwiza.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ══ EXPERIENCE PANELS ═══════════════════════════════════════════════ */}
      <section className="bg-forest py-24 lg:py-36">
        <div
          className="mx-auto max-w-[1440px]"
          style={{ paddingLeft: "max(5vw, 20px)", paddingRight: "max(5vw, 20px)" }}
        >
          <div className="mb-14">
            <p className="mb-4 font-sans text-[11px] font-medium uppercase tracking-[0.16em] text-cream/40">
              The Damview Experience
            </p>
            <h2
              data-reveal
              className="max-w-2xl font-serif text-[clamp(2rem,1.4rem+2vw,2.9rem)] font-light leading-[1.1] tracking-[-0.02em] text-cream text-balance"
            >
              There is more to enjoy at Damview.
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-4 lg:grid-cols-12 lg:grid-rows-2">
            {EXPERIENCES.map((exp) => (
              <Link
                key={exp.no}
                href={exp.href}
                data-reveal
                className={`group relative overflow-hidden bg-ink ${exp.span} ${exp.h}`}
              >
                <Image
                  src={exp.img}
                  alt={exp.title}
                  fill
                  className="object-cover transition-transform duration-[1.3s] ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-ink/50" />
                <div className="relative flex h-full flex-col justify-end p-7 lg:p-8">
                  <span className="mb-2 font-sans text-[11px] font-medium text-cream/35">{exp.no}</span>
                  <h3 className="font-serif text-[2rem] font-light text-cream lg:text-[2.5rem]">{exp.title}</h3>
                  <p className="mt-3 max-w-sm font-sans text-[14px] leading-relaxed text-cream/70">{exp.copy}</p>
                  <span className="mt-5 inline-block font-sans text-[12px] font-medium uppercase tracking-[0.12em] text-cream/0 transition-all duration-500 group-hover:text-cream/80">
                    Discover &rarr;
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ══ ACCOMMODATION ═══════════════════════════════════════════════════ */}
      <section className="bg-cream py-24 lg:py-36">
        <div
          className="mx-auto max-w-[1440px]"
          style={{ paddingLeft: "max(5vw, 20px)", paddingRight: "max(5vw, 20px)" }}
        >
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-5">
              <p className="mb-4 font-sans text-[11px] font-medium uppercase tracking-[0.16em] text-ink/40">
                Accommodation
              </p>
              <h2
                data-reveal
                className="font-serif text-[clamp(2rem,1.4rem+2vw,2.9rem)] font-light leading-[1.1] tracking-[-0.02em] text-ink text-balance"
              >
                Find your stay.
              </h2>
              <p data-reveal className="mt-6 max-w-sm text-[1rem] leading-relaxed text-ink/70">
                Four accommodation blocks from $25 per 12-hour stay or $5 per hour. Garden Rooms,
                Poolside Rooms, Premier Rooms and Riverside Rooms. A welcoming place to unwind,
                whether it is a short break or an overnight visit.
              </p>
              <Link
                href="/accommodation"
                data-reveal
                className="mt-8 inline-block border border-ink px-7 py-3 font-sans text-[13px] font-medium uppercase tracking-[0.1em] text-ink transition-colors hover:bg-ink hover:text-cream"
              >
                Explore Accommodation
              </Link>
            </div>

            <div className="lg:col-span-7">
              <div className="grid grid-cols-2 gap-3">
                <div data-reveal className="col-span-2 overflow-hidden">
                  <Image
                    src={ROOM_SHOTS[0]}
                    alt="A Damview lodge room"
                    width={1280}
                    height={500}
                    className="h-64 w-full object-cover object-[center_30%] transition-transform duration-[1.2s] hover:scale-105 sm:h-72"
                  />
                </div>
                <div data-reveal className="overflow-hidden">
                  <Image
                    src={ROOM_SHOTS[1]}
                    alt="A Damview lodge room"
                    width={640}
                    height={400}
                    className="h-52 w-full object-cover object-[center_25%] transition-transform duration-[1.2s] hover:scale-105"
                  />
                </div>
                <div data-reveal className="overflow-hidden">
                  <Image
                    src={ROOM_SHOTS[2]}
                    alt="A Damview lodge room"
                    width={640}
                    height={400}
                    className="h-52 w-full object-cover object-[center_20%] transition-transform duration-[1.2s] hover:scale-105"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ══ FOOD ════════════════════════════════════════════════════════════ */}
      <section className="bg-paper py-24 lg:py-36">
        <div
          className="mx-auto max-w-[1440px]"
          style={{ paddingLeft: "max(5vw, 20px)", paddingRight: "max(5vw, 20px)" }}
        >
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="order-2 lg:order-1 lg:col-span-7">
              <div className="grid grid-cols-2 gap-3">
                {DINING_SHOTS.map((src) => (
                  <div key={src} data-reveal className="overflow-hidden">
                    <Image
                      src={src}
                      alt="Dam Food Bar"
                      width={700}
                      height={560}
                      className="h-64 w-full object-cover transition-transform duration-[1.2s] hover:scale-105"
                    />
                  </div>
                ))}
              </div>
            </div>
            <div className="order-1 lg:order-2 lg:col-span-5">
              <p className="mb-4 font-sans text-[11px] font-medium uppercase tracking-[0.16em] text-ink/40">
                Bar and Restaurant
              </p>
              <h2
                data-reveal
                className="font-serif text-[clamp(2rem,1.4rem+2vw,2.9rem)] font-light leading-[1.1] tracking-[-0.02em] text-ink text-balance"
              >
                Dam Food Bar.
              </h2>
              <p data-reveal className="mt-6 max-w-sm text-[1rem] leading-relaxed text-ink/70">
                Fully stocked bars, wine specials and a braai that does not stop. Try the Rib
                Burger, 1/4 Chicken and Chips, Sadza and Chicken, and more.
              </p>
              <Link
                href="/restaurant"
                data-reveal
                className="mt-8 inline-block border border-ink px-7 py-3 font-sans text-[13px] font-medium uppercase tracking-[0.1em] text-ink transition-colors hover:bg-ink hover:text-cream"
              >
                See Menu
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ══ FITNESS ═════════════════════════════════════════════════════════ */}
      <section className="bg-cream py-24 lg:py-36">
        <div
          className="mx-auto max-w-[1440px]"
          style={{ paddingLeft: "max(5vw, 20px)", paddingRight: "max(5vw, 20px)" }}
        >
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-5">
              <p className="mb-4 font-sans text-[11px] font-medium uppercase tracking-[0.16em] text-ink/40">
                Damview Fitness Club
              </p>
              <h2
                data-reveal
                className="font-serif text-[clamp(2rem,1.4rem+2vw,2.9rem)] font-light leading-[1.1] tracking-[-0.02em] text-ink text-balance"
              >
                More than a gym. It is a lifestyle.
              </h2>
              <p data-reveal className="mt-6 max-w-sm text-[1rem] leading-relaxed text-ink/70">
                Standard membership from $30 per month, with Premium add-ons for pool access and
                guest entry. Open 24 hours a day.
              </p>
              <Link
                href="/gym"
                data-reveal
                className="mt-8 inline-block border border-ink px-7 py-3 font-sans text-[13px] font-medium uppercase tracking-[0.1em] text-ink transition-colors hover:bg-ink hover:text-cream"
              >
                See Gym Memberships
              </Link>
            </div>
            <div data-reveal className="lg:col-span-7">
              <div className="relative h-72 overflow-hidden sm:h-96">
                <Image
                  src="/images/gym/real/gym-1.jpg"
                  alt="Damview Fitness Club"
                  fill
                  className="object-cover transition-transform duration-[1.2s] hover:scale-105"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ══ ACTIVITIES ══════════════════════════════════════════════════════ */}
      <section className="bg-forest py-24 lg:py-36">
        <div
          className="mx-auto max-w-[1440px]"
          style={{ paddingLeft: "max(5vw, 20px)", paddingRight: "max(5vw, 20px)" }}
        >
          <div className="mb-14 flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-end">
            <div>
              <p className="mb-4 font-sans text-[11px] font-medium uppercase tracking-[0.16em] text-cream/40">
                Recreational Activities
              </p>
              <h2
                data-reveal
                className="max-w-2xl font-serif text-[clamp(2rem,1.4rem+2vw,2.9rem)] font-light leading-[1.1] tracking-[-0.02em] text-cream text-balance"
              >
                Find your fun.
              </h2>
            </div>
            <Link
              href="/activities"
              className="font-sans text-[13px] font-medium uppercase tracking-[0.1em] text-cream/60 underline underline-offset-4 transition-colors hover:text-cream"
            >
              See all activities
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            {ACTIVITY_SHOTS.map((activity) => (
              <div
                key={activity.label}
                data-reveal
                className="group relative h-72 overflow-hidden bg-ink lg:h-96"
              >
                <Image
                  src={activity.img}
                  alt={activity.label}
                  fill
                  className="object-cover transition-transform duration-[1.3s] ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-ink/40" />
                <span className="absolute bottom-5 left-5 font-serif text-xl font-light text-cream">
                  {activity.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══ EVENTS ══════════════════════════════════════════════════════════ */}
      <section className="relative overflow-hidden py-32 lg:py-48">
        <Image
          src="/images/resort/damview-water-3.jpg"
          alt="Sunset at the Damview dam"
          fill
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-ink/70" />
        <div
          className="relative mx-auto max-w-[1440px]"
          style={{ paddingLeft: "max(5vw, 20px)", paddingRight: "max(5vw, 20px)" }}
        >
          <div className="flex flex-col items-center gap-5 text-center">
            <p className="font-sans text-[11px] font-medium uppercase tracking-[0.16em] text-cream/40">
              Events and Celebrations
            </p>
            <h2
              data-reveal
              className="font-serif text-[clamp(2rem,1.4rem+2.5vw,3.5rem)] font-light leading-[1.08] tracking-[-0.02em] text-cream text-balance"
            >
              Damview is not just a place to visit.
              <br />It is a place to celebrate.
            </h2>
            <p data-reveal className="max-w-lg font-sans text-[15px] leading-relaxed text-cream/70">
              Our pool, gazebos, bars and open grounds set the scene for your celebration.
              Weddings, birthdays, graduations, corporate events and private parties.
            </p>
            <div data-reveal className="flex flex-wrap justify-center gap-2">
              {EVENT_CATEGORIES.map((category) => (
                <span
                  key={category}
                  className="border border-cream/25 px-4 py-1.5 font-sans text-[13px] text-cream/80"
                >
                  {category}
                </span>
              ))}
            </div>
            <Link
              href="/events"
              data-reveal
              className="mt-3 inline-block bg-cream px-9 py-4 font-sans text-[13px] font-medium uppercase tracking-[0.1em] text-ink transition-colors hover:bg-white"
            >
              Plan Your Event
            </Link>
          </div>
        </div>
      </section>

      {/* ══ GALLERY ═════════════════════════════════════════════════════════ */}
      <section className="bg-paper py-24 lg:py-36">
        <div
          className="mx-auto max-w-[1440px]"
          style={{ paddingLeft: "max(5vw, 20px)", paddingRight: "max(5vw, 20px)" }}
        >
          <div className="mb-14">
            <p className="mb-4 font-sans text-[11px] font-medium uppercase tracking-[0.16em] text-ink/40">
              Gallery
            </p>
            <h2
              data-reveal
              className="font-serif text-[clamp(2rem,1.4rem+2vw,2.9rem)] font-light leading-[1.1] tracking-[-0.02em] text-ink text-balance"
            >
              A glimpse of Damview.
            </h2>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {GALLERY_ITEMS.map((item) => (
              <figure key={item.image} data-reveal className="group relative aspect-square overflow-hidden">
                <Image
                  src={item.image}
                  alt={item.caption}
                  fill
                  className="object-cover transition-transform duration-[1.3s] ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-ink/0 transition-colors duration-500 group-hover:bg-ink/20" />
                <figcaption className="absolute inset-x-0 bottom-0 bg-ink/60 px-2 py-1.5 text-center font-sans text-[12px] text-cream">
                  {item.caption}
                </figcaption>
              </figure>
            ))}
          </div>
          <div className="mt-8">
            <Link
              href="/gallery"
              className="font-sans text-[13px] font-medium uppercase tracking-[0.1em] text-ink/60 underline underline-offset-4 transition-colors hover:text-ink"
            >
              See the full gallery
            </Link>
          </div>
        </div>
      </section>

      {/* ══ VISIT ═══════════════════════════════════════════════════════════ */}
      <section className="bg-forest py-24 lg:py-36">
        <div
          className="mx-auto max-w-[1440px]"
          style={{ paddingLeft: "max(5vw, 20px)", paddingRight: "max(5vw, 20px)" }}
        >
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-20">
            <div>
              <p className="mb-4 font-sans text-[11px] font-medium uppercase tracking-[0.16em] text-cream/40">
                Visit Damview
              </p>
              <h2
                data-reveal
                className="font-serif text-[clamp(2.5rem,1.5rem+3vw,4rem)] font-light leading-[1.05] tracking-[-0.02em] text-cream text-balance"
              >
                Your next good day starts here.
              </h2>
              <p data-reveal className="mt-6 max-w-md font-serif text-[1.2rem] font-light italic text-cream/70">
                Come through, bring your people and experience Damview.
              </p>
              <div data-reveal className="mt-10 flex flex-col gap-3 sm:flex-row">
                <a
                  href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(LOCATION)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block bg-cream px-8 py-4 font-sans text-[13px] font-medium uppercase tracking-[0.1em] text-ink transition-colors hover:bg-white"
                >
                  Get Directions
                </a>
                <a
                  href={buildWhatsAppUrl(CONTACT_NUMBERS.secondary, "Hi, I'd like to enquire about Damview Resort.")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block border border-cream/30 px-8 py-4 font-sans text-[13px] font-medium uppercase tracking-[0.1em] text-cream transition-colors hover:border-cream hover:bg-cream/10"
                >
                  Chat on WhatsApp
                </a>
              </div>
            </div>

            <div data-reveal className="space-y-6">
              <div className="border-t border-white-soft/10 pt-6">
                <p className="mb-1 font-sans text-[11px] font-medium uppercase tracking-[0.16em] text-cream/40">Address</p>
                <p className="text-[15px] text-cream/80">{LOCATION}</p>
              </div>
              <div className="border-t border-white-soft/10 pt-6">
                <p className="mb-1 font-sans text-[11px] font-medium uppercase tracking-[0.16em] text-cream/40">Hours</p>
                <p className="text-[15px] text-cream/80">Open 24 hours, every day</p>
              </div>
              <div className="border-t border-white-soft/10 pt-6">
                <p className="mb-1 font-sans text-[11px] font-medium uppercase tracking-[0.16em] text-cream/40">Entrance</p>
                <p className="text-[15px] text-cream/80">
                  ${ENTRANCE_FEE.weekday} weekdays &middot; ${ENTRANCE_FEE.weekend} weekends and public holidays
                </p>
              </div>
              <div className="border-t border-white-soft/10 pt-6">
                <p className="mb-1 font-sans text-[11px] font-medium uppercase tracking-[0.16em] text-cream/40">Phone</p>
                <a href="tel:+263774446001" className="text-[15px] text-cream/80 transition-colors hover:text-cream">077 444 6001</a>
              </div>
              <div className="border-t border-white-soft/10 pt-6">
                <p className="mb-1 font-sans text-[11px] font-medium uppercase tracking-[0.16em] text-cream/40">Facebook</p>
                <a
                  href={SOCIAL_LINKS.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[15px] text-cream/80 transition-colors hover:text-cream"
                >
                  facebook.com/damviewchitown
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
