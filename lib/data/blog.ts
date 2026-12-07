import type { BlogPost } from "@/types/blog";
import { getSupabaseClient } from "@/lib/supabase/client";

const FALLBACK_POSTS: BlogPost[] = [
  {
    id: "sample-1",
    slug: "welcome-to-damview",
    title: "Welcome to Damview Resort",
    excerpt:
      "Damview Resort is Chitungwiza's dam-side escape — a place to swim, eat, relax and celebrate on the water in Chikwanha.",
    content:
      "Welcome to Damview Resort, Chitungwiza's favourite dam-side destination.\n\nSet along Seke Road in Chikwanha, Damview is built around the water. We have a full swimming pool, a bar and restaurant, 24/7 gym, lodges from $25 and a waterfront with boat cruises and pedal boats.\n\nEntrance starts from $2 on weekdays — that covers the pool, the gym and the grounds. No extra tickets.\n\nWe're open 24 hours, every day. Come find us next to Zuva Service Station on Seke Road.",
    coverImage:
      "https://images.pexels.com/photos/36567120/pexels-photo-36567120.jpeg?auto=compress&cs=tinysrgb&w=800",
    category: "news",
    published: true,
    publishedAt: new Date().toISOString(),
    createdAt: new Date().toISOString(),
  },
];

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function blogTable(supabase: any) {
  return (supabase as any).from("blog_posts");
}

export async function getPublishedPosts(): Promise<BlogPost[]> {
  "use cache";
  const supabase = getSupabaseClient();
  if (!supabase) return FALLBACK_POSTS;

  const { data, error } = await blogTable(supabase)
    .select("id, slug, title, excerpt, content, cover_image, category, published, published_at, created_at")
    .eq("published", true)
    .order("published_at", { ascending: false });
  if (error || !data?.length) return FALLBACK_POSTS;

  return (data as Record<string, unknown>[]).map(mapPost);
}

export async function getPostBySlug(slug: string): Promise<BlogPost | null> {
  "use cache";
  const supabase = getSupabaseClient();
  if (!supabase) return FALLBACK_POSTS.find((p) => p.slug === slug) ?? null;

  const { data, error } = await blogTable(supabase)
    .select("id, slug, title, excerpt, content, cover_image, category, published, published_at, created_at")
    .eq("slug", slug)
    .eq("published", true)
    .single();
  if (error || !data) return null;

  return mapPost(data as Record<string, unknown>);
}

export async function getAllPostSlugs(): Promise<string[]> {
  "use cache";
  const supabase = getSupabaseClient();
  if (!supabase) return FALLBACK_POSTS.map((p) => p.slug);

  const { data } = await blogTable(supabase)
    .select("slug")
    .eq("published", true);
  return ((data ?? []) as { slug: string }[]).map((r) => r.slug);
}

function mapPost(row: Record<string, unknown>): BlogPost {
  return {
    id: row.id as string,
    slug: row.slug as string,
    title: row.title as string,
    excerpt: row.excerpt as string,
    content: row.content as string,
    coverImage: (row.cover_image as string | null) ?? undefined,
    category: row.category as string,
    published: row.published as boolean,
    publishedAt: (row.published_at as string | null) ?? undefined,
    createdAt: row.created_at as string,
  };
}