import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, CalendarDays } from "lucide-react";
import { notFound } from "next/navigation";
import { Container } from "@/components/shared/Container";
import { getPostBySlug } from "@/lib/data/blog";
import { SITE_NAME, SITE_URL } from "@/lib/constants";

export const instant = false;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPostBySlug(slug);
  // notFound() here, not only in the page, so a missing post answers 404
  // before any HTML streams instead of a 200 page with no content.
  if (!post) notFound();
  return {
    title: post.title,
    description: post.excerpt,
    openGraph: {
      title: `${post.title} | ${SITE_NAME}`,
      description: post.excerpt,
      url: `/blog/${post.slug}`,
      type: "article",
      publishedTime: post.publishedAt ?? post.createdAt,
      ...(post.coverImage
        ? { images: [{ url: post.coverImage, alt: post.title }] }
        : {}),
    },
    alternates: { canonical: `${SITE_URL}/blog/${post.slug}` },
  };
}

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = await getPostBySlug(slug);
  if (!post) notFound();

  const paragraphs = post.content.split(/\n\n+/).filter(Boolean);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.excerpt,
    datePublished: post.publishedAt ?? post.createdAt,
    dateModified: post.publishedAt ?? post.createdAt,
    author: {
      "@type": "Organization",
      name: "Damview Resort",
      url: SITE_URL,
    },
    publisher: {
      "@type": "Organization",
      name: "Damview Resort",
      url: SITE_URL,
    },
    url: `${SITE_URL}/blog/${post.slug}`,
    ...(post.coverImage
      ? {
          image: post.coverImage.startsWith("http")
            ? post.coverImage
            : `${SITE_URL}${post.coverImage}`,
        }
      : {}),
  };

  return (
    <article>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {post.coverImage ? (
        <div className="relative h-[420px] w-full overflow-hidden sm:h-[520px]">
          <Image
            src={post.coverImage}
            alt={post.title}
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-dv-forest/60" />
          <div className="absolute inset-0 flex items-end">
            <Container className="pb-12">
              <span className="font-promo text-sm tracking-widest text-dv-gold uppercase">
                {post.category}
              </span>
              <h1 className="mt-2 max-w-2xl font-serif text-3xl text-dv-ivory sm:text-5xl">
                {post.title}
              </h1>
              <p className="mt-3 flex items-center gap-1.5 text-sm text-dv-cream/80">
                <CalendarDays size={14} />
                {formatDate(post.publishedAt ?? post.createdAt)}
              </p>
            </Container>
          </div>
        </div>
      ) : (
        <div className="bg-dv-forest py-20">
          <Container>
            <span className="font-promo text-sm tracking-widest text-dv-gold uppercase">
              {post.category}
            </span>
            <h1 className="mt-2 max-w-2xl font-serif text-3xl text-dv-ivory sm:text-5xl">
              {post.title}
            </h1>
            <p className="mt-3 flex items-center gap-1.5 text-sm text-dv-cream/80">
              <CalendarDays size={14} />
              {formatDate(post.publishedAt ?? post.createdAt)}
            </p>
          </Container>
        </div>
      )}

      <section className="py-16">
        <Container className="max-w-2xl">
          <p className="font-serif text-lg text-dv-forest/80 leading-relaxed italic">
            {post.excerpt}
          </p>
          <div className="mt-8 space-y-5">
            {paragraphs.map((p, i) => (
              <p key={i} className="text-dv-black/80 leading-relaxed">
                {p}
              </p>
            ))}
          </div>
          <div className="mt-12 border-t border-border pt-8">
            <Link
              href="/blog"
              className="inline-flex items-center gap-2 text-sm font-semibold text-dv-forest hover:underline"
            >
              <ArrowLeft size={14} /> Back to Blog
            </Link>
          </div>
        </Container>
      </section>
    </article>
  );
}