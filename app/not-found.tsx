import Link from "next/link";
import { SITE_NAME } from "@/lib/constants";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col bg-paper">
      {/* top bar — matches the site's header height */}
      <div className="h-[72px] bg-paper" aria-hidden="true" />

      <main
        id="main-content"
        className="flex flex-1 flex-col items-start justify-center"
        style={{ paddingLeft: "max(5vw, 20px)", paddingRight: "max(5vw, 20px)" }}
      >
        <div className="mx-auto w-full max-w-[1440px] py-32">
          <p className="mb-4 font-sans text-[11px] font-medium uppercase tracking-[0.16em] text-ink/35">
            404
          </p>
          <h1 className="mb-6 font-serif text-[clamp(2.25rem,1.6rem+3vw,5rem)] font-light leading-[1.05] tracking-[-0.02em] text-ink">
            Page not found.
          </h1>
          <p className="mb-12 max-w-sm font-sans text-[15px] leading-relaxed text-ink/55">
            The page you are looking for has moved or does not exist. Head back to the
            home page or use the links below.
          </p>

          <div className="flex flex-wrap gap-4">
            <Link
              href="/"
              className="bg-forest px-8 py-4 font-sans text-[13px] font-medium uppercase tracking-[0.1em] text-cream transition-colors hover:bg-ink"
            >
              Go Home
            </Link>
            <Link
              href="/visit"
              className="border border-ink/20 px-8 py-4 font-sans text-[13px] font-medium uppercase tracking-[0.1em] text-ink transition-colors hover:border-ink hover:bg-ink hover:text-cream"
            >
              Visit Info
            </Link>
          </div>

          <div className="mt-24 border-t border-ink/10 pt-8">
            <p className="font-sans text-[12px] text-ink/30">{SITE_NAME}</p>
          </div>
        </div>
      </main>
    </div>
  );
}
