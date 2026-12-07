import Image from "next/image";
import { Container } from "@/components/shared/Container";

interface PageHeroProps {
  eyebrow: string;
  title: string;
  subtitle?: string;
  image: string;
}

export function PageHero({ eyebrow, title, subtitle, image }: PageHeroProps) {
  return (
    <section className="relative flex min-h-[520px] items-end overflow-hidden">
      <Image src={image} alt={title} fill priority className="object-cover" />
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(180deg, rgba(23,61,43,0.25) 0%, rgba(15,24,18,0.92) 100%)",
        }}
      />
      <Container className="relative flex flex-col gap-4 pt-36 pb-14">
        <div className="flex items-center gap-3">
          <span className="h-px w-8 bg-dv-gold opacity-80" />
          <span className="font-promo text-sm tracking-[0.3em] text-dv-gold uppercase">{eyebrow}</span>
        </div>
        <h1 className="max-w-2xl font-serif text-4xl text-dv-ivory sm:text-5xl lg:text-6xl">{title}</h1>
        {subtitle && <p className="max-w-xl text-base leading-relaxed text-dv-cream/85">{subtitle}</p>}
      </Container>
    </section>
  );
}
