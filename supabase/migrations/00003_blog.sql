-- ================================================================
-- DAMVIEW RESORT — BLOG
-- ================================================================

create table blog_posts (
  id          uuid primary key default gen_random_uuid(),
  slug        text not null unique,
  title       text not null,
  excerpt     text not null,
  content     text not null,
  cover_image text,
  category    text not null default 'news',
  published   boolean not null default false,
  published_at timestamptz,
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now()
);

-- Auto-update updated_at
create or replace function update_updated_at_column()
returns trigger language plpgsql as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

create trigger blog_posts_updated_at
  before update on blog_posts
  for each row execute procedure update_updated_at_column();

-- Only published posts are visible publicly
alter table blog_posts enable row level security;

create policy "Published posts are visible to everyone"
  on blog_posts for select
  using (published = true);

create policy "Admins can do everything"
  on blog_posts for all
  using (auth.role() = 'authenticated');
