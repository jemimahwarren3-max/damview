"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

/**
 * Mounted once in the website layout.
 * 1. Page entrance: main content fades up on every route change.
 * 2. Scroll reveal: any element with [data-reveal] fades up when it enters the viewport.
 * Uses GSAP when available; falls back to plain CSS class toggle.
 */
export function RevealInit() {
  const pathname = usePathname();

  useEffect(() => {
    if (typeof window === "undefined") return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // ── 1. Page entrance ────────────────────────────────────────────────
    const main = document.getElementById("main-content");

    if (main && !reduced) {
      // set initial state
      main.style.opacity = "0";
      main.style.transform = "translateY(18px)";
      main.style.transition = "none";

      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          main.style.transition = "opacity 0.55s ease, transform 0.55s ease";
          main.style.opacity = "1";
          main.style.transform = "translateY(0)";
        });
      });
    } else if (main) {
      main.style.opacity = "";
      main.style.transform = "";
    }

    // ── 2. Scroll reveal ────────────────────────────────────────────────
    const revealEls = Array.from(
      document.querySelectorAll<HTMLElement>("[data-reveal]")
    );
    if (revealEls.length === 0) return;

    if (!("IntersectionObserver" in window)) {
      revealEls.forEach((el) => {
        el.style.opacity = "1";
        el.style.transform = "none";
      });
      return;
    }

    // prep initial hidden state
    if (!reduced) {
      revealEls.forEach((el) => {
        el.style.opacity = "0";
        el.style.transform = "translateY(28px)";
        el.style.transition = "none";
      });
    }

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry, idx) => {
          if (!entry.isIntersecting) return;
          const el = entry.target as HTMLElement;
          const delay = Number(el.dataset.revealDelay ?? idx * 60);
          if (!reduced) {
            setTimeout(() => {
              el.style.transition = "opacity 0.6s ease, transform 0.6s ease";
              el.style.opacity = "1";
              el.style.transform = "translateY(0)";
            }, delay);
          }
          io.unobserve(el);
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -6% 0px" }
    );

    revealEls.forEach((el) => io.observe(el));

    return () => {
      io.disconnect();
      revealEls.forEach((el) => {
        el.style.opacity = "";
        el.style.transform = "";
        el.style.transition = "";
      });
    };
  }, [pathname]);

  return null;
}
