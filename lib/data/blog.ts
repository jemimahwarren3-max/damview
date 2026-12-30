import type { BlogPost } from "@/types/blog";
import { getSupabaseClient } from "@/lib/supabase/client";
import { SITE_POSTS } from "@/lib/data/blog-posts";

/** Posts from the code plus posts from the admin dashboard, newest first. */
function mergePosts(dbPosts: BlogPost[]): BlogPost[] {
  const dbSlugs = new Set(dbPosts.map((p) => p.slug));
  return [...dbPosts, ...SITE_POSTS.filter((p) => !dbSlugs.has(p.slug))].sort(
    (a, b) =>
      new Date(b.publishedAt ?? b.createdAt).getTime() -
      new Date(a.publishedAt ?? a.createdAt).getTime(),
  );
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function blogTable(supabase: any) {
  return (supabase as any).from("blog_posts");
}

export async function getPublishedPosts(): Promise<BlogPost[]> {
  "use cache";
  const supabase = getSupabaseClient();
  if (!supabase) return mergePosts([]);

  const { data, error } = await blogTable(supabase)
    .select("id, slug, title, excerpt, content, cover_image, category, published, published_at, created_at")
    .eq("published", true)
    .order("published_at", { ascending: false });
  if (error || !data) return mergePosts([]);

  return mergePosts((data as Record<string, unknown>[]).map(mapPost));
}

export async function getPostBySlug(slug: string): Promise<BlogPost | null> {
  "use cache";
  const sitePost = SITE_POSTS.find((p) => p.slug === slug) ?? null;
  const supabase = getSupabaseClient();
  if (!supabase) return sitePost;

  const { data, error } = await blogTable(supabase)
    .select("id, slug, title, excerpt, content, cover_image, category, published, published_at, created_at")
    .eq("slug", slug)
    .eq("published", true)
    .maybeSingle();
  // Every post the blog page lists must open here too. Otherwise /blog links
  // to a page that renders empty with a 200 status, which Google reports as
  // a soft 404.
  if (error || !data) return sitePost;

  return mapPost(data as Record<string, unknown>);
}

export async function getAllPostSlugs(): Promise<string[]> {
  "use cache";
  const siteSlugs = SITE_POSTS.map((p) => p.slug);
  const supabase = getSupabaseClient();
  if (!supabase) return siteSlugs;

  const { data } = await blogTable(supabase)
    .select("slug")
    .eq("published", true);
  const dbSlugs = ((data ?? []) as { slug: string }[]).map((r) => r.slug);
  // Keep the sitemap in step with the blog page.
  return Array.from(new Set([...dbSlugs, ...siteSlugs]));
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