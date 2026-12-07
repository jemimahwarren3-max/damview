import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CalendarDays } from "lucide-react";
import { PageHero } from "@/components/shared/PageHero";
import { Container } from "@/components/shared/Container";
import { getPublishedPosts } from "@/lib/data/blog";
import { SITE_NAME, SITE_URL } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Blog - News & Stories from Damview Resort",
  description:
    "News, stories and updates from Damview Resort in Chitungwiza, Zimbabwe. Events, promotions, activities and what's happening on the water.",
  openGraph: {
    title: `Blog - News & Stories from Damview Resort | ${SITE_NAME}`,
    description:
      "News, stories and updates from Damview Resort in Chitungwiza, Zimbabwe. Events, promotions, activities and what's happening on the water.",
    url: "/blog",
  },
  alternates: { canonical: `${SITE_URL}/blog` },
};

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

export default async function BlogPage() {
  const posts = await getPublishedPosts();

  return (
    <>
      <PageHero
        eyebrow="Blog"
        title="News & Stories."
        subtitle="What's happening at Damview Resort."
        image="https://images.pexels.com/photos/137569/pexels-photo-137569.jpeg?auto=compress&cs=tinysrgb&w=1600"
      />

      <section className="py-20">
        <Container>
          {posts.length === 0 ? (
            <p className="text-center text-muted-foreground py-12">No posts yet. Check back soon.</p>
          ) : (
            <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {posts.map((post) => (
                <Link
                  key={post.id}
                  href={`/blog/${post.slug}`}
                  className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-card transition-shadow hover:shadow-md"
                >
                  {post.coverImage && (
                    <div className="relative aspect-[16/9] overflow-hidden">
                      <Image
                        src={post.coverImage}
                        alt={post.title}
                        fill
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>
                  )}
                  <div className="flex flex-1 flex-col p-6">
                    <span className="text-xs font-semibold uppercase tracking-widest text-dv-gold">
                      {post.category}
                    </span>
                    <h2 className="mt-2 font-serif text-xl text-dv-forest leading-snug">
                      {post.title}
                    </h2>
                    <p className="mt-2 flex-1 text-sm text-muted-foreground leading-relaxed">
                      {post.excerpt}
                    </p>
                    <div className="mt-4 flex items-center justify-between">
                      <span className="flex items-center gap-1.5 text-xs text-muted-foreground">
                        <CalendarDays size={12} />
                        {formatDate(post.publishedAt ?? post.createdAt)}
                      </span>
                      <span className="inline-flex items-center gap-1 text-xs font-semibold text-dv-pool">
                        Read more <ArrowRight size={12} />
                      </span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </Container>
      </section>
    </>
  );
}