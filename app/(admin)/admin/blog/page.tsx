"use client";

import { useEffect, useState } from "react";
import { Plus, Eye, EyeOff, Trash2, Loader2, X } from "lucide-react";
import { getSupabaseBrowserClient } from "@/lib/supabase/browser";
import toast from "react-hot-toast";

interface Post {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  cover_image: string | null;
  category: string;
  published: boolean;
  published_at: string | null;
  created_at: string;
}

function slugify(title: string) {
  return title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

const BLANK = {
  slug: "",
  title: "",
  excerpt: "",
  content: "",
  cover_image: null as string | null,
  category: "news",
  published: false,
};

// blog_posts is not in the generated Supabase types yet (pre-migration)
// eslint-disable-next-line @typescript-eslint/no-explicit-any
function blogTable(supabase: any) {
  return (supabase as any).from("blog_posts");
}

export default function AdminBlogPage() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState<string | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ ...BLANK });
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    const supabase = getSupabaseBrowserClient();
    if (!supabase) { setLoading(false); return; }
    blogTable(supabase)
      .select("*")
      .order("created_at", { ascending: false })
      .then(({ data }: { data: Post[] | null }) => {
        if (data) setPosts(data);
        setLoading(false);
      });
  }, []);

  const setTitle = (title: string) =>
    setForm((f) => ({ ...f, title, slug: f.slug || slugify(title) }));

  const togglePublished = async (post: Post) => {
    const supabase = getSupabaseBrowserClient();
    if (!supabase) return;
    setBusy(post.id);
    const published = !post.published;
    const { error } = await blogTable(supabase)
      .update({ published, published_at: published ? new Date().toISOString() : null })
      .eq("id", post.id);
    if (error) {
      toast.error(error.message);
    } else {
      setPosts((prev) =>
        prev.map((p) => (p.id === post.id ? { ...p, published } : p))
      );
      toast.success(published ? "Post published" : "Post unpublished");
    }
    setBusy(null);
  };

  const deletePost = async (id: string) => {
    const supabase = getSupabaseBrowserClient();
    if (!supabase) return;
    setBusy(id);
    const { error } = await blogTable(supabase).delete().eq("id", id);
    if (error) {
      toast.error(error.message);
    } else {
      setPosts((prev) => prev.filter((p) => p.id !== id));
      toast.success("Post deleted");
    }
    setBusy(null);
  };

  const savePost = async (e: React.FormEvent) => {
    e.preventDefault();
    const supabase = getSupabaseBrowserClient();
    if (!supabase) return;
    setSaving(true);
    const { data, error } = await blogTable(supabase)
      .insert({
        slug: form.slug || slugify(form.title),
        title: form.title,
        excerpt: form.excerpt,
        content: form.content,
        cover_image: form.cover_image || null,
        category: form.category,
        published: form.published,
        published_at: form.published ? new Date().toISOString() : null,
      })
      .select("*")
      .single();
    if (error) {
      toast.error(error.message);
    } else {
      setPosts((prev) => [data as Post, ...prev]);
      setForm({ ...BLANK });
      setShowForm(false);
      toast.success("Post created");
    }
    setSaving(false);
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="page-header flex items-center justify-between">
        <div>
          <h2 className="page-title">Blog</h2>
          <p className="page-subtitle">
            Create and manage blog posts. Published posts appear on the public /blog page.
          </p>
        </div>
        <button
          onClick={() => setShowForm((v) => !v)}
          className="flex items-center gap-2 rounded-full bg-neutral-900 px-5 py-2.5 text-sm font-semibold text-white hover:bg-neutral-700"
        >
          {showForm ? <X size={16} /> : <Plus size={16} />}
          {showForm ? "Cancel" : "New Post"}
        </button>
      </div>

      {showForm && (
        <form
          onSubmit={savePost}
          className="rounded-xl border border-neutral-200 bg-white p-6 space-y-4"
        >
          <h3 className="font-semibold text-neutral-900">New Post</h3>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="text-xs font-medium text-neutral-500">Title *</label>
              <input
                required
                value={form.title}
                onChange={(e) => setTitle(e.target.value)}
                className="mt-1 block w-full rounded-lg border border-neutral-200 px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="text-xs font-medium text-neutral-500">Slug</label>
              <input
                value={form.slug}
                onChange={(e) => setForm((f) => ({ ...f, slug: e.target.value }))}
                className="mt-1 block w-full rounded-lg border border-neutral-200 px-3 py-2 text-sm font-mono"
                placeholder="auto-generated from title"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="text-xs font-medium text-neutral-500">Category</label>
              <select
                value={form.category}
                onChange={(e) => setForm((f) => ({ ...f, category: e.target.value }))}
                className="mt-1 block w-full rounded-lg border border-neutral-200 px-3 py-2 text-sm"
              >
                {["news", "events", "promotions", "activities", "food-and-drink", "accommodation"].map((c) => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="text-xs font-medium text-neutral-500">Cover Image URL</label>
              <input
                value={form.cover_image ?? ""}
                onChange={(e) => setForm((f) => ({ ...f, cover_image: e.target.value || null }))}
                className="mt-1 block w-full rounded-lg border border-neutral-200 px-3 py-2 text-sm"
                placeholder="https://..."
              />
            </div>
          </div>

          <div>
            <label className="text-xs font-medium text-neutral-500">
              Excerpt * (shown on the blog listing and used as the meta description)
            </label>
            <textarea
              required
              rows={2}
              value={form.excerpt}
              onChange={(e) => setForm((f) => ({ ...f, excerpt: e.target.value }))}
              className="mt-1 block w-full rounded-lg border border-neutral-200 px-3 py-2 text-sm"
            />
          </div>

          <div>
            <label className="text-xs font-medium text-neutral-500">
              Content * (use blank lines between paragraphs)
            </label>
            <textarea
              required
              rows={8}
              value={form.content}
              onChange={(e) => setForm((f) => ({ ...f, content: e.target.value }))}
              className="mt-1 block w-full rounded-lg border border-neutral-200 px-3 py-2 text-sm"
            />
          </div>

          <div className="flex items-center gap-3 pt-2">
            <label className="flex items-center gap-2 text-sm">
              <input
                type="checkbox"
                checked={form.published}
                onChange={(e) => setForm((f) => ({ ...f, published: e.target.checked }))}
                className="rounded"
              />
              Publish immediately
            </label>
            <button
              type="submit"
              disabled={saving}
              className="ml-auto flex items-center gap-2 rounded-full bg-neutral-900 px-6 py-2.5 text-sm font-semibold text-white disabled:opacity-50"
            >
              {saving && <Loader2 size={14} className="animate-spin" />}
              Save Post
            </button>
          </div>
        </form>
      )}

      {loading && (
        <div className="flex justify-center py-12">
          <Loader2 className="h-8 w-8 animate-spin text-neutral-300" />
        </div>
      )}

      {!loading && posts.length === 0 && (
        <div className="rounded-xl border border-neutral-200 bg-white p-8 text-center text-sm text-neutral-500">
          No posts yet. Click &ldquo;New Post&rdquo; to create the first one.
        </div>
      )}

      <div className="space-y-3">
        {posts.map((post) => (
          <div
            key={post.id}
            className="flex items-start gap-4 rounded-xl border border-neutral-200 bg-white p-5"
          >
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2">
                <span
                  className={`inline-flex items-center rounded-full px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide ${
                    post.published
                      ? "bg-emerald-100 text-emerald-700"
                      : "bg-neutral-100 text-neutral-500"
                  }`}
                >
                  {post.published ? "Published" : "Draft"}
                </span>
                <span className="text-xs text-neutral-400">{post.category}</span>
              </div>
              <p className="mt-1 font-semibold text-neutral-900 truncate">{post.title}</p>
              <p className="mt-0.5 text-xs text-neutral-400 font-mono truncate">/blog/{post.slug}</p>
              <p className="mt-1 text-sm text-neutral-600 line-clamp-2">{post.excerpt}</p>
            </div>
            <div className="flex shrink-0 items-center gap-2">
              <button
                onClick={() => togglePublished(post)}
                disabled={busy === post.id}
                title={post.published ? "Unpublish" : "Publish"}
                className="flex items-center justify-center rounded-lg bg-neutral-100 p-2 text-neutral-500 hover:bg-neutral-200 disabled:opacity-50"
              >
                {busy === post.id ? (
                  <Loader2 size={16} className="animate-spin" />
                ) : post.published ? (
                  <EyeOff size={16} />
                ) : (
                  <Eye size={16} />
                )}
              </button>
              <button
                onClick={() => deletePost(post.id)}
                disabled={busy === post.id}
                className="flex items-center justify-center rounded-lg bg-red-50 p-2 text-red-500 hover:bg-red-100 disabled:opacity-50"
              >
                <Trash2 size={16} />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}