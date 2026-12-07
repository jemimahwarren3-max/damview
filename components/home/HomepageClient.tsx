"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ArrowDown,
  ArrowUpRight,
  MapPin,
  MessageCircle,
  Phone,
  Clock,
  Navigation,
  CalendarCheck,
} from "lucide-react";
import {
  LOCATION,
  CONTACT_NUMBERS,
  ENTRANCE_FEE,
  SOCIAL_LINKS,
  EVENT_CATEGORIES,
  LODGE_HOURLY_RATE,
} from "@/lib/constants";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

function FacebookIcon({ size = 17 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M22 12a10 10 0 1 0-11.56 9.88v-6.99H7.9V12h2.54V9.8c0-2.5 1.49-3.89 3.78-3.89 1.1 0 2.24.2 2.24.2v2.46h-1.26c-1.24 0-1.63.77-1.63 1.56V12h2.78l-.44 2.89h-2.34v6.99A10 10 0 0 0 22 12Z" />
    </svg>
  );
}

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

      // Hero slow parallax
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

      // Simple fade-up reveals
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
      {/* ══ HERO ══════════════════════════════════════════════════════════════ */}
      <section className="relative h-[calc(100svh-5rem)] min-h-[560px] overflow-hidden bg-green-900">
        <div
          ref={heroRef}
          className="absolute inset-0 scale-110"
          style={{ willChange: "transform" }}
        >
          <Image
            src="/images/resort/damview-dam-sunset.png"
            alt="Golden sunset over the Damview dam, Chitungwiza"
            fill
            priority
            className="object-cover object-center"
            sizes="100vw"
          />
        </div>

        {/* gradient — open in the middle so photo shows, darker top+bottom */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(to bottom, rgba(10,20,10,0.55) 0%, rgba(10,20,10,0.05) 40%, rgba(10,20,10,0.05) 60%, rgba(10,20,10,0.65) 100%)",
          }}
        />

        {/* Centered title */}
        <div className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center">
          <p className="mb-6 text-[0.65rem] font-semibold uppercase tracking-[0.38em] text-white/70">
            Chitungwiza · Zimbabwe · Resort &amp; Dam
          </p>
          <h1
            className="font-serif font-light text-white"
            style={{
              fontSize: "clamp(5rem, 18vw, 15rem)",
              lineHeight: 1,
              letterSpacing: "-0.02em",
              textShadow: "0 4px 60px rgba(0,0,0,0.3)",
            }}
          >
            Damview
          </h1>
          <p className="mt-6 max-w-3xl text-[0.65rem] font-semibold uppercase tracking-[0.2em] text-white/90 sm:text-xs sm:tracking-[0.28em]">
            GOOD TIMES. GREAT VIEWS. UNFORGETTABLE MOMENTS.
          </p>
        </div>

        {/* Bottom CTAs */}
        <div className="absolute bottom-10 left-0 right-0 flex flex-col items-center gap-4">
          <div className="flex w-full max-w-xs flex-col gap-3 px-6 sm:w-auto sm:max-w-none sm:flex-row sm:px-0">
            <Link
              href="/accommodation"
              className="inline-flex items-center justify-center whitespace-nowrap rounded-full bg-cream-50 px-7 py-3 text-xs font-bold uppercase tracking-[0.18em] text-green-900 backdrop-blur-sm transition-all hover:bg-white"
            >
              Book a Stay
            </Link>
            <Link
              href="/about"
              className="inline-flex items-center justify-center whitespace-nowrap rounded-full border border-white/50 px-7 py-3 text-xs font-bold uppercase tracking-[0.18em] text-white backdrop-blur-sm transition-all hover:border-white hover:bg-white/10"
            >
              Explore Damview
            </Link>
          </div>
          <div className="flex flex-col items-center gap-1 opacity-60">
            <span className="text-[0.55rem] uppercase tracking-[0.3em] text-white">Scroll</span>
            <ArrowDown size={14} className="animate-bounce text-white" />
          </div>
        </div>
      </section>

      {/* ══ INTRO ══════════════════════════════════════════════════════════════ */}
      <section id="about" className="bg-cream-50 py-24 lg:py-36">
        <div className="mx-auto max-w-7xl px-6 lg:px-12">
          <div className="mb-6 flex items-center gap-3">
            <span className="h-px w-10 bg-sunset-500" />
            <span className="text-[0.7rem] font-semibold uppercase tracking-[0.28em] text-green-700">
              Welcome to Damview
            </span>
          </div>

          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-5">
              <h2 data-reveal className="font-serif text-3xl font-light leading-[1.12] text-green-900 text-balance sm:text-4xl lg:text-[2.9rem]">
                Your place to unwind, connect and enjoy.
              </h2>
              <p data-reveal className="mt-7 text-[1.02rem] leading-[1.75] text-charcoal/75">
                Whether you&apos;re visiting for a relaxing afternoon, spending time with family,
                enjoying an outing with friends or planning a special occasion, Damview brings
                together the experiences that make time well spent.
              </p>
              <div data-reveal className="mt-8 flex flex-wrap gap-x-10 gap-y-4">
                {[
                  ["24/7", "Open every day"],
                  ["6+", "Outdoor activities"],
                  ["4", "Accommodation blocks"],
                ].map(([n, l]) => (
                  <div key={l}>
                    <div className="font-serif text-3xl font-medium text-green-800">{n}</div>
                    <div className="mt-1 text-xs uppercase tracking-wide text-charcoal/55">{l}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-7">
              <div data-reveal className="relative h-80 overflow-hidden rounded-sm lg:h-[34rem]">
                <Image
                  src="/images/resort/pool-damside.jpg"
                  alt="The pool and pavilion at Damview Resort"
                  fill
                  className="object-cover transition-transform duration-[1.2s] hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-green-900/70 via-transparent to-transparent" />
                <p className="absolute bottom-6 left-6 right-6 font-serif text-xl font-light text-cream-50 sm:text-2xl">
                  &quot;Good times, great views, right here in Chitungwiza.&quot;
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ══ EXPERIENCE BENTO GRID ══════════════════════════════════════════════ */}
      <section className="bg-green-900 py-24 lg:py-36">
        <div className="mx-auto max-w-7xl px-6 lg:px-12">
          <div className="mb-14">
            <div className="mb-5 flex items-center gap-3">
              <span className="h-px w-10 bg-sunset-500" />
              <span className="text-[0.7rem] font-semibold uppercase tracking-[0.28em] text-cream-100/70">
                The Damview Experience
              </span>
            </div>
            <h2 data-reveal className="max-w-2xl font-serif text-3xl font-light leading-[1.12] text-cream-50 text-balance sm:text-4xl lg:text-[2.9rem]">
              There&apos;s more to enjoy at Damview.
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-4 lg:grid-cols-12 lg:grid-rows-2">
            {EXPERIENCES.map((exp) => (
              <Link
                key={exp.no}
                href={exp.href}
                data-reveal
                className={`group relative overflow-hidden rounded-sm bg-green-800 ${exp.span} ${exp.h}`}
              >
                <Image
                  src={exp.img}
                  alt={exp.title}
                  fill
                  className="object-cover transition-transform duration-[1.3s] ease-out group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-green-900/90 via-green-900/30 to-transparent" />
                <div className="relative flex h-full flex-col justify-end p-7 lg:p-8">
                  <span className="mb-2 font-serif text-sm font-light tracking-widest text-cream-100/70">{exp.no}</span>
                  <h3 className="font-serif text-2xl font-medium text-cream-50 lg:text-3xl">{exp.title}</h3>
                  <p className="mt-2.5 max-w-sm text-sm leading-relaxed text-cream-100/80">{exp.copy}</p>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-sunset-500 opacity-0 transition-all duration-500 group-hover:translate-x-1 group-hover:opacity-100">
                    Discover <ArrowUpRight size={14} />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ══ ACCOMMODATION ══════════════════════════════════════════════════════ */}
      <section id="accommodation" className="bg-cream-100 py-24 lg:py-36">
        <div className="mx-auto max-w-7xl px-6 lg:px-12">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-5">
              <div className="mb-5 flex items-center gap-3">
                <span className="h-px w-10 bg-sunset-500" />
                <span className="text-[0.7rem] font-semibold uppercase tracking-[0.28em] text-green-700">
                  Accommodation
                </span>
              </div>
              <h2 data-reveal className="font-serif text-3xl font-light leading-[1.12] text-green-900 text-balance sm:text-4xl lg:text-[2.9rem]">
                Find Your Stay.
              </h2>
              <p data-reveal className="mt-6 text-[1.02rem] leading-[1.75] text-charcoal/75">
                From $25 for 12 hours or ${LODGE_HOURLY_RATE} an hour, across our Garden Rooms
                (A Block), Poolside Rooms (B Block), Premier Rooms (F Block) and Riverside Rooms
                (R Block). A welcoming place to unwind, whether it&apos;s a short break or an overnight visit.
              </p>
              <Link
                href="/accommodation"
                data-reveal
                className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-green-800 transition-colors hover:text-green-600"
              >
                <span className="underline underline-offset-4">Explore Accommodation</span>
                <ArrowRight size={15} />
              </Link>
            </div>

            <div className="lg:col-span-7">
              <div className="grid grid-cols-2 gap-4">
                <div data-reveal className="col-span-2 overflow-hidden rounded-sm">
                  <Image
                    src={ROOM_SHOTS[0]}
                    alt="A Damview lodge room"
                    width={1280}
                    height={500}
                    className="h-64 w-full object-cover object-[center_30%] transition-transform duration-[1.2s] hover:scale-105 sm:h-72"
                  />
                </div>
                <div data-reveal className="overflow-hidden rounded-sm">
                  <Image
                    src={ROOM_SHOTS[1]}
                    alt="A Damview lodge room"
                    width={640}
                    height={400}
                    className="h-52 w-full object-cover object-[center_25%] transition-transform duration-[1.2s] hover:scale-105"
                  />
                </div>
                <div data-reveal className="overflow-hidden rounded-sm">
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

      {/* ══ DINING ═════════════════════════════════════════════════════════════ */}
      <section id="dining" className="bg-cream-50 py-24 lg:py-36">
        <div className="mx-auto max-w-7xl px-6 lg:px-12">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="order-2 lg:order-1 lg:col-span-7">
              <div className="grid grid-cols-2 gap-4">
                {DINING_SHOTS.map((src) => (
                  <div key={src} data-reveal className="overflow-hidden rounded-sm">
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
              <div className="mb-5 flex items-center gap-3">
                <span className="h-px w-10 bg-sunset-500" />
                <span className="text-[0.7rem] font-semibold uppercase tracking-[0.28em] text-green-700">
                  Bar &amp; Restaurant
                </span>
              </div>
              <h2 data-reveal className="font-serif text-3xl font-light leading-[1.12] text-green-900 text-balance sm:text-4xl lg:text-[2.9rem]">
                Dam Food Bar.
              </h2>
              <p data-reveal className="mt-6 text-[1.02rem] leading-[1.75] text-charcoal/75">
                Fully stocked bars, wine specials and a braai that doesn&apos;t stop. Try the Rib Burger,
                1/4 Chicken &amp; Chips, Sadza &amp; Chicken, and more.
              </p>
              <Link
                href="/restaurant"
                data-reveal
                className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-green-800 transition-colors hover:text-green-600"
              >
                <span className="underline underline-offset-4">See Menu</span>
                <ArrowRight size={15} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ══ GYM ════════════════════════════════════════════════════════════════ */}
      <section id="gym" className="bg-cream-100 py-24 lg:py-36">
        <div className="mx-auto max-w-7xl px-6 lg:px-12">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-5">
              <div className="mb-5 flex items-center gap-3">
                <span className="h-px w-10 bg-sunset-500" />
                <span className="text-[0.7rem] font-semibold uppercase tracking-[0.28em] text-green-700">
                  Damview&apos;s Fitness Club
                </span>
              </div>
              <h2 data-reveal className="font-serif text-3xl font-light leading-[1.12] text-green-900 text-balance sm:text-4xl lg:text-[2.9rem]">
                More than a gym. It&apos;s a lifestyle.
              </h2>
              <p data-reveal className="mt-6 text-[1.02rem] leading-[1.75] text-charcoal/75">
                Standard membership from $30/month, with Premium add-ons for pool access and
                guest entry. Open 24 hours a day.
              </p>
              <Link
                href="/gym"
                data-reveal
                className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-green-800 transition-colors hover:text-green-600"
              >
                <span className="underline underline-offset-4">See Gym Memberships</span>
                <ArrowRight size={15} />
              </Link>
            </div>
            <div data-reveal className="lg:col-span-7">
              <div className="relative h-72 overflow-hidden rounded-sm sm:h-96">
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

      {/* ══ ACTIVITIES ══════════════════════════════════════════════════════════ */}
      <section id="activities" className="bg-green-900 py-24 lg:py-36">
        <div className="mx-auto max-w-7xl px-6 lg:px-12">
          <div className="mb-14 flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-end">
            <div>
              <div className="mb-5 flex items-center gap-3">
                <span className="h-px w-10 bg-sunset-500" />
                <span className="text-[0.7rem] font-semibold uppercase tracking-[0.28em] text-cream-100/70">
                  Recreational Activities
                </span>
              </div>
              <h2 data-reveal className="max-w-2xl font-serif text-3xl font-light leading-[1.12] text-cream-50 text-balance sm:text-4xl lg:text-[2.9rem]">
                Find your fun.
              </h2>
            </div>
            <Link
              href="/activities"
              className="inline-flex items-center gap-2 text-sm font-semibold text-sunset-500 hover:text-sunset-400"
            >
              <span className="underline underline-offset-4">See all activities</span>
              <ArrowRight size={15} />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            {ACTIVITY_SHOTS.map((activity) => (
              <div
                key={activity.label}
                data-reveal
                className="group relative h-72 overflow-hidden rounded-sm lg:h-96"
              >
                <Image
                  src={activity.img}
                  alt={activity.label}
                  fill
                  className="object-cover transition-transform duration-[1.3s] ease-out group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-green-900/80 via-green-900/10 to-transparent" />
                <span className="absolute bottom-5 left-5 font-serif text-xl text-cream-50">
                  {activity.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══ EVENTS ══════════════════════════════════════════════════════════════ */}
      <section id="events" className="relative py-24 lg:py-36">
        <Image
          src="/images/resort/damview-water-3.jpg"
          alt="Sunset at the Damview dam"
          fill
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-green-900/80" />
        <div className="relative mx-auto max-w-7xl px-6 lg:px-12">
          <div className="flex flex-col items-center gap-5 text-center">
            <div className="mb-1 flex items-center gap-3">
              <span className="h-px w-10 bg-sunset-500" />
              <span className="text-[0.7rem] font-semibold uppercase tracking-[0.28em] text-cream-100/70">
                Events &amp; Celebrations
              </span>
              <span className="h-px w-10 bg-sunset-500" />
            </div>
            <h2 data-reveal className="font-serif text-3xl font-light text-cream-50 text-balance sm:text-4xl lg:text-[2.9rem]">
              Damview isn&apos;t just a place to visit.
              <br />It&apos;s a place to celebrate.
            </h2>
            <p data-reveal className="max-w-lg text-sm leading-relaxed text-cream-100/80">
              Our pool, gazebos, bars and open grounds set the scene for your celebration.
              Weddings, birthdays, graduations, corporate events and private parties. Make your
              celebration your own at Damview.
            </p>
            <div data-reveal className="flex flex-wrap justify-center gap-2">
              {EVENT_CATEGORIES.map((category) => (
                <span
                  key={category}
                  className="rounded-full border border-cream-50/35 px-4 py-1.5 text-sm text-cream-50"
                >
                  {category}
                </span>
              ))}
            </div>
            <Link
              href="/events"
              data-reveal
              className="mt-3 inline-flex items-center gap-2 rounded-full bg-cream-50 px-7 py-3.5 text-sm font-semibold text-green-900 transition-all duration-300 hover:bg-white hover:shadow-xl"
            >
              Plan Your Event <ArrowUpRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* ══ GALLERY ══════════════════════════════════════════════════════════════ */}
      <section className="bg-cream-50 py-24 lg:py-36">
        <div className="mx-auto max-w-7xl px-6 lg:px-12">
          <div className="mb-14 text-center">
            <div data-reveal className="mx-auto mb-5 flex w-fit items-center gap-3">
              <span className="h-px w-10 bg-sunset-500" />
              <span className="text-[0.7rem] font-semibold uppercase tracking-[0.28em] text-green-700">Gallery</span>
              <span className="h-px w-10 bg-sunset-500" />
            </div>
            <h2 data-reveal className="font-serif text-3xl font-light leading-[1.12] text-green-900 text-balance sm:text-4xl lg:text-[2.9rem]">
              A glimpse of Damview.
            </h2>
          </div>

          <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
            {GALLERY_ITEMS.map((item) => (
              <figure
                key={item.image}
                data-reveal
                className="group relative aspect-square overflow-hidden rounded-sm"
              >
                <Image
                  src={item.image}
                  alt={item.caption}
                  fill
                  className="object-cover transition-transform duration-[1.3s] ease-out group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-green-900/0 transition-colors duration-500 group-hover:bg-green-900/15" />
                <figcaption className="absolute inset-x-0 bottom-0 bg-green-900/60 px-2 py-1.5 text-center text-xs font-medium text-cream-50">
                  {item.caption}
                </figcaption>
              </figure>
            ))}
          </div>
          <div className="mt-8 text-center">
            <Link
              href="/gallery"
              className="inline-flex items-center gap-2 text-sm font-semibold text-green-800 hover:text-green-600"
            >
              <span className="underline underline-offset-4">See the full gallery &amp; reviews</span>
              <ArrowRight size={15} />
            </Link>
          </div>
        </div>
      </section>

      {/* ══ LOCATION & CONTACT ════════════════════════════════════════════════ */}
      <section id="contact" className="relative overflow-hidden bg-green-900">
        <div className="absolute inset-0">
          <Image
            src="/images/resort/damview-water-2.jpg"
            alt=""
            fill
            className="object-cover opacity-25"
            aria-hidden="true"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-green-900/80 via-green-900/70 to-green-900/90" />
        </div>

        <div className="relative mx-auto max-w-7xl px-6 py-24 lg:px-12 lg:py-36">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-20">
            <div>
              <div data-reveal className="mb-5 flex items-center gap-3">
                <span className="h-px w-10 bg-sunset-500" />
                <span className="text-[0.7rem] font-semibold uppercase tracking-[0.28em] text-cream-100/70">
                  Visit Damview
                </span>
              </div>
              <h2 data-reveal className="font-serif text-3xl font-light leading-[1.1] text-cream-50 text-balance sm:text-4xl lg:text-[3.4rem]">
                Your next good day<br />starts here.
              </h2>
              <p data-reveal className="mt-6 max-w-md text-lg leading-relaxed text-cream-100/80">
                Come through, bring your people and experience Damview.
              </p>
              <div data-reveal className="mt-9 flex flex-col gap-3 sm:flex-row">
                <a
                  href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(LOCATION)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-cream-50 px-7 py-3.5 text-sm font-semibold text-green-900 transition-all hover:bg-white hover:shadow-xl"
                >
                  <Navigation size={16} />
                  Get Directions
                </a>
                <a
                  href={buildWhatsAppUrl(CONTACT_NUMBERS.secondary, "Hi, I'd like to enquire about Damview Resort.")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-cream-50/40 bg-green-900/20 px-7 py-3.5 text-sm font-semibold text-cream-50 backdrop-blur-sm hover:border-cream-50/80 hover:bg-green-800/50"
                >
                  <MessageCircle size={16} />
                  Make a Booking
                </a>
              </div>
            </div>

            <div data-reveal>
              <div className="rounded-sm border border-cream-50/15 bg-cream-50/[0.06] p-7 backdrop-blur-md lg:p-9">
                <div className="mb-7 flex items-start gap-4 border-b border-cream-50/15 pb-7">
                  <MapPin size={20} className="mt-0.5 shrink-0 text-sunset-500" />
                  <div>
                    <div className="text-xs uppercase tracking-[0.18em] text-cream-100/60">Location</div>
                    <p className="mt-1.5 text-sm leading-relaxed text-cream-50">{LOCATION}</p>
                  </div>
                </div>
                <ul className="space-y-5">
                  <li className="flex items-center gap-4">
                    <Phone size={18} className="shrink-0 text-sunset-500" />
                    <a href={`tel:+${CONTACT_NUMBERS.primary}`} className="text-sm text-cream-50 hover:text-sunset-500">
                      077 444 6001
                    </a>
                  </li>
                  <li className="flex items-center gap-4">
                    <MessageCircle size={18} className="shrink-0 text-sunset-500" />
                    <a
                      href={buildWhatsAppUrl(CONTACT_NUMBERS.secondary, "Hi, I'd like to enquire about Damview Resort.")}
                      target="_blank" rel="noopener noreferrer"
                      className="text-sm text-cream-50 hover:text-sunset-500"
                    >
                      WhatsApp 077 444 6004
                    </a>
                  </li>
                  <li className="flex items-center gap-4">
                    <Clock size={18} className="shrink-0 text-sunset-500" />
                    <span className="text-sm text-cream-50">Open 24 hours, every day</span>
                  </li>
                  <li className="flex items-center gap-4">
                    <CalendarCheck size={18} className="shrink-0 text-sunset-500" />
                    <span className="text-sm text-cream-50">
                      Entrance ${ENTRANCE_FEE.weekday} weekdays, ${ENTRANCE_FEE.weekend} weekends &amp; holidays
                    </span>
                  </li>
                  <li className="flex items-center gap-4">
                    <span className="shrink-0 text-sunset-500"><FacebookIcon size={18} /></span>
                    <a
                      href={SOCIAL_LINKS.facebook}
                      target="_blank" rel="noopener noreferrer"
                      className="text-sm text-cream-50 hover:text-sunset-500"
                    >
                      Follow us on Facebook
                    </a>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <div data-reveal className="mt-12 overflow-hidden rounded-sm border border-cream-50/15">
            <iframe
              title="Damview Resort on Google Maps"
              src={`https://www.google.com/maps?q=${encodeURIComponent(LOCATION)}&output=embed`}
              width="100%"
              height="360"
              style={{ border: 0 }}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </section>
    </>
  );
}
