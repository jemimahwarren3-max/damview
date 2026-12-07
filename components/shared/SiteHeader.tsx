"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { CONTACT_NUMBERS } from "@/lib/constants";

const NAV_ITEMS = [
  { no: "01", label: "Accommodation", href: "/accommodation" },
  { no: "02", label: "Activities", href: "/activities" },
  { no: "03", label: "Dam Food Bar", href: "/restaurant" },
  { no: "04", label: "Fitness Club", href: "/gym" },
  { no: "05", label: "Events", href: "/events" },
  { no: "06", label: "Gallery", href: "/gallery" },
  { no: "07", label: "About", href: "/about" },
];

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const menuBtnRef = useRef<HTMLButtonElement>(null);
  const firstLinkRef = useRef<HTMLAnchorElement>(null);
  const pathname = usePathname();

  useEffect(() => { setOpen(false); }, [pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const frame = requestAnimationFrame(() => { firstLinkRef.current?.focus(); });
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        menuBtnRef.current?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      cancelAnimationFrame(frame);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  const close = () => {
    setOpen(false);
    menuBtnRef.current?.focus();
  };

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:bg-forest focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-cream"
      >
        Skip to content
      </a>

      <header
        className={`fixed inset-x-0 top-0 z-50 h-[72px] transition-colors duration-300 lg:h-[88px] ${
          scrolled ? "bg-paper" : "bg-transparent"
        }`}
      >
        <div
          className="mx-auto flex h-full max-w-[1440px] items-center justify-between"
          style={{ paddingLeft: "max(5vw, 20px)", paddingRight: "max(5vw, 20px)" }}
        >
          <Link href="/" aria-label="Damview Resort — homepage">
            <Image
              src={scrolled ? "/images/brand/logo-dark.png" : "/images/brand/logo-light.png"}
              alt="Damview Resort logo"
              width={140}
              height={47}
              className="h-7 w-auto lg:h-8"
              priority
            />
          </Link>

          <button
            ref={menuBtnRef}
            type="button"
            onClick={() => setOpen(true)}
            aria-expanded={open}
            aria-haspopup="dialog"
            className={`min-h-[44px] min-w-[44px] font-sans text-[14px] font-medium uppercase tracking-[0.12em] transition-colors ${
              scrolled ? "text-ink" : "text-cream"
            }`}
          >
            Menu
          </button>
        </div>
      </header>

      {/* Full-screen overlay */}
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Navigation"
        className="fixed inset-0 z-[60] overflow-y-auto bg-forest"
        style={{
          clipPath: open ? "inset(0 0 0% 0)" : "inset(0 0 100% 0)",
          transition: "clip-path 0.8s cubic-bezier(0.87, 0, 0.13, 1)",
          pointerEvents: open ? "all" : "none",
        }}
      >
        <div
          className="flex min-h-full flex-col"
          style={{ paddingLeft: "max(5vw, 20px)", paddingRight: "max(5vw, 20px)", paddingBottom: "2.5rem" }}
        >
          <div className="flex h-[72px] items-center justify-between lg:h-[88px]">
            <Link href="/" onClick={close} aria-label="Damview Resort — homepage">
              <Image
                src="/images/brand/logo-light.png"
                alt="Damview Resort logo"
                width={140}
                height={47}
                className="h-7 w-auto lg:h-8"
              />
            </Link>
            <button
              type="button"
              onClick={close}
              className="min-h-[44px] min-w-[44px] font-sans text-[14px] font-medium uppercase tracking-[0.12em] text-cream"
              aria-label="Close navigation"
            >
              Close
            </button>
          </div>

          <nav className="mt-4 flex-1 lg:mt-8" aria-label="Main navigation">
            <ul>
              {NAV_ITEMS.map((item, i) => (
                <li key={item.href}>
                  <Link
                    ref={i === 0 ? firstLinkRef : undefined}
                    href={item.href}
                    onClick={close}
                    className="flex items-baseline gap-5 border-t border-white-soft/10 py-4 font-serif text-[2.5rem] font-light leading-none text-cream transition-colors hover:text-moss focus-visible:text-moss lg:py-5 lg:text-[4rem]"
                    style={{ fontFamily: "var(--font-serif-display), Georgia, serif" }}
                  >
                    <span className="font-sans text-[11px] font-medium text-cream/35 lg:text-xs">
                      {item.no}
                    </span>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex flex-wrap items-center gap-x-8 gap-y-3 border-t border-white-soft/10 pt-6">
            <Link
              href="/visit"
              onClick={close}
              className="font-sans text-[13px] font-medium uppercase tracking-[0.12em] text-cream/60 transition-colors hover:text-cream"
            >
              Visit
            </Link>
            <a
              href="tel:+263774446001"
              className="font-sans text-[13px] font-medium text-cream/60 transition-colors hover:text-cream"
            >
              077 444 6001
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
