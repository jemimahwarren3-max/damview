"use client";
import { useLayoutEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

type Props = {
  text: string;
  className?: string;
  as?: "h1" | "h2" | "h3" | "p";
  start?: string;
  end?: string;
};

export function WaterLetters({ text, className, as: Tag = "h2", start = "top 80%", end = "bottom 35%" }: Props) {
  const ref = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const root = ref.current;
    if (!root) return;
    const letters = root.querySelectorAll<HTMLSpanElement>("[data-letter]");
    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: root,
          start,
          end,
          scrub: 0.6,
        },
      });

      tl.fromTo(
        letters,
        { yPercent: 0, scaleY: 1, transformOrigin: "50% 100%" },
        {
          keyframes: [
            { yPercent: -60, scaleY: 1.08, duration: 0.5, ease: "sine.out" },
            { yPercent: 0, scaleY: 0.94, duration: 0.35, ease: "sine.in" },
            { yPercent: 0, scaleY: 1, duration: 0.15, ease: "sine.out" },
          ],
          stagger: 0.12,
          ease: "none",
        }
      );
    });

    return () => mm.revert();
  }, []);

  return (
    <Tag ref={ref as React.RefObject<HTMLHeadingElement>} className={className} aria-label={text}>
      {text.split("").map((char, i) => (
        <span
          key={i}
          data-letter
          aria-hidden="true"
          className="inline-block whitespace-pre will-change-transform"
        >
          {char}
        </span>
      ))}
    </Tag>
  );
}
