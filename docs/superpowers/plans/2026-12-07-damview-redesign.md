# Damview Resort Full-Site Redesign — Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Apply a cohesive gold/cream/charcoal design system with arch-top image cards across the entire public-facing site.

**Architecture:** Update design tokens in `globals.css`, add `rounded-arch` utility, then propagate changes through shared components (`PageHero`, `SectionHeading`) which cascade to all inner pages automatically, then explicitly update `HomepageClient.tsx` and any inner-page images using `rounded-sm`.

**Tech Stack:** Next.js 16, Tailwind v4 (CSS-first config in `globals.css`), GSAP + Lenis, Canva MCP connector.

**Spec:** `docs/superpowers/specs/2026-12-07-damview-redesign-design.md`

## Global Constraints

- Tailwind v4 — config lives in `globals.css` via `@theme inline` and `:root`; no `tailwind.config.ts`
- All `dv-*` color tokens are defined in `:root` and exposed via `--color-dv-*` in `@theme inline`
- `export const instant = false` on dynamic pages — do not touch
- `cacheComponents: true` in `next.config.ts` — `dynamic = "force-dynamic"` is forbidden
- Build must pass: `pnpm build` after every task
- No new pages, no content changes, no changes to `/order` or `/admin` routes
- Keep GSAP + Lenis in `HomepageClient.tsx`

## Review Focus

1. **`rounded-arch` on full-bleed images**: arch radius on `Image fill` inside a `relative overflow-hidden` container works correctly only when the radius is on the container, not the Image itself — confirm every arch usage wraps correctly.
2. **`--dv-gold` change ripple**: `SectionHeading` eyebrow, `events/page.tsx` script font line, any other `text-dv-gold` usage must look good with the new `#d4af37` value.
3. **`PageHero` min-height with arch**: arch bottom border-radius on a `min-h-[380px]` section needs `overflow-hidden` on the section itself to clip the image correctly.
4. **HomepageClient arch card row on mobile**: 3-column → 1-column stacking — each card needs explicit `h-[36rem]` on mobile, not just desktop.
5. **Canva async jobs**: `create-design` returns a job id; must poll `get-create-design-async-job` until complete before exporting.

---

### Task 1: Design tokens + arch utility (globals.css)

**Files:**
- Modify: `app/globals.css` lines 79–90 (`:root` block) and lines 7–77 (`@theme inline`)

**Interfaces:**
- Produces: `rounded-arch` utility class, updated `--dv-gold` (#d4af37), updated `--color-sunset-500` (#d4af37), `--dv-sunshine` (#e8d472)

- [ ] **Step 1: Update `--dv-gold` in `:root`**

In `app/globals.css`, change:
```css
--dv-gold: #e5a05b;
```
to:
```css
--dv-gold: #d4af37;
```

- [ ] **Step 2: Update `--dv-sunshine` in `:root`**

Change:
```css
--dv-sunshine: #e6c77d;
```
to:
```css
--dv-sunshine: #e8d472;
```

- [ ] **Step 3: Harmonize `--color-sunset-500` in `@theme inline`**

Change:
```css
--color-sunset-500: #c8923a;
```
to:
```css
--color-sunset-500: #d4af37;
```

- [ ] **Step 4: Add `rounded-arch` utility after the `@theme inline` block**

After the closing `}` of `@theme inline`, add:
```css
@utility rounded-arch {
  border-radius: 999px 999px 20px 20px;
}
```

- [ ] **Step 5: Verify dev server shows no CSS errors** (`pnpm dev` — check terminal for Tailwind compile errors)

---

### Task 2: PageHero — arch + gold eyebrow treatment

**Files:**
- Modify: `components/shared/PageHero.tsx`

**Interfaces:**
- Consumes: `rounded-arch` utility (Task 1)
- Produces: arch-top hero section usable by all 12 inner pages

- [ ] **Step 1: Add arch + increased height to the hero section**

Replace:
```tsx
<section className="relative flex min-h-[380px] items-end">
  <Image src={image} alt={title} fill priority className="object-cover" />
```
with:
```tsx
<section className="relative flex min-h-[480px] items-end overflow-hidden">
  <Image src={image} alt={title} fill priority className="object-cover" />
```

- [ ] **Step 2: Refine eyebrow — gold line + dot treatment**

Replace:
```tsx
<span className="font-promo text-sm tracking-widest text-dv-sunshine">{eyebrow}</span>
```
with:
```tsx
<div className="flex items-center gap-3">
  <span className="h-px w-8 bg-dv-gold opacity-80" />
  <span className="font-promo text-sm tracking-widest text-dv-gold uppercase">{eyebrow}</span>
</div>
```

- [ ] **Step 3: Verify all inner pages render correctly in browser** (`/accommodation`, `/gym`, `/restaurant`, `/events` — spot-check that hero is taller and eyebrow has gold line)

---

### Task 3: HomepageClient — arch experience cards + gold system

**Files:**
- Modify: `components/home/HomepageClient.tsx`

**Interfaces:**
- Consumes: `rounded-arch` utility (Task 1), updated `sunset-500` → now gold

- [ ] **Step 1: Rework experience section from bento grid to 3 equal arch cards**

Replace the `EXPERIENCES` array `span`/`h` fields — remove them and add uniform sizing. Replace the grid section (`{/* ══ EXPERIENCE BENTO GRID ══ */}`) with:

```tsx
{/* ══ EXPERIENCES ══════════════════════════════════════════════════════ */}
<section className="bg-green-900 py-24 lg:py-36">
  <div className="mx-auto max-w-7xl px-6 lg:px-12">
    <div className="mb-14">
      <div className="mb-5 flex items-center gap-3">
        <span className="h-px w-10 bg-sunset-500" />
        <span className="text-[0.7rem] font-semibold uppercase tracking-[0.35em] text-cream-100/70">
          The Damview Experience
        </span>
      </div>
      <h2 data-reveal className="max-w-2xl font-serif text-3xl font-light leading-[1.12] text-cream-50 text-balance sm:text-4xl lg:text-[2.9rem]">
        There's more to enjoy at Damview.
      </h2>
    </div>
    <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
      {[
        {
          title: "Relax",
          copy: "Swimming, peaceful outdoor spaces, comfortable lodges and time away from everyday routines.",
          img: "/images/resort/damview-pool.jpg",
          href: "/accommodation",
        },
        {
          title: "Explore",
          copy: "Boat cruises, pedal boats, quad bikes and outdoor activities on and off the water.",
          img: "/images/activities/real/boats.jpg",
          href: "/activities",
        },
        {
          title: "Celebrate",
          copy: "Good food, drinks, entertainment and memorable occasions with friends and family.",
          img: "/images/resort/damview-water-2.jpg",
          href: "/events",
        },
      ].map((exp) => (
        <Link
          key={exp.title}
          href={exp.href}
          data-reveal
          className="group relative h-[36rem] overflow-hidden rounded-arch bg-green-800"
        >
          <Image
            src={exp.img}
            alt={exp.title}
            fill
            className="object-cover transition-transform duration-[1.3s] ease-out group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-green-900/90 via-green-900/20 to-transparent" />
          <div className="relative flex h-full flex-col justify-end p-7">
            <h3 className="font-serif text-3xl font-medium text-cream-50">{exp.title}</h3>
            <p className="mt-2.5 text-sm leading-relaxed text-cream-100/80">{exp.copy}</p>
            <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-sunset-500 opacity-0 transition-all duration-500 group-hover:translate-x-1 group-hover:opacity-100">
              Discover <ArrowUpRight size={14} />
            </span>
          </div>
        </Link>
      ))}
    </div>
  </div>
</section>
```
(Remove the old `EXPERIENCES` const and its `no`, `span`, `h` fields.)

- [ ] **Step 2: Replace `bg-sunset-500` decorative lines with `bg-sunset-500` (unchanged — now resolves to gold via Task 1)**

Confirm sunset-500 is used in: intro section label line, bento heading label, accommodation label, dining label, gym label, activities label, events label, gallery label, contact label. These all automatically get the gold color from Task 1 token change — no code change needed here. Verify visually.

- [ ] **Step 3: Update ghost button in hero to gold border style**

Replace:
```tsx
className="inline-flex items-center justify-center whitespace-nowrap rounded-full border border-white/50 px-7 py-3 text-xs font-bold uppercase tracking-[0.18em] text-white backdrop-blur-sm transition-all hover:border-white hover:bg-white/10"
```
with:
```tsx
className="inline-flex items-center justify-center whitespace-nowrap rounded-full border border-sunset-500/70 px-7 py-3 text-xs font-bold uppercase tracking-[0.18em] text-white backdrop-blur-sm transition-all hover:border-sunset-500 hover:bg-sunset-500/10"
```

- [ ] **Step 4: Apply arch-top to activity shots**

Replace each activity shot container:
```tsx
className="group relative h-72 overflow-hidden rounded-sm lg:h-96"
```
with:
```tsx
className="group relative h-72 overflow-hidden rounded-arch lg:h-96"
```

- [ ] **Step 5: Verify homepage in browser — arch cards render correctly, gold accent lines show, ghost button has gold border**

---

### Task 4: Inner page feature images — arch treatment

**Files:**
- Modify: `app/(website)/restaurant/page.tsx`
- Modify: `app/(website)/events/page.tsx`
- Modify: `app/(website)/accommodation/page.tsx`

**Interfaces:**
- Consumes: `rounded-arch` utility (Task 1)

- [ ] **Step 1: restaurant/page.tsx — arch on sticky left image**

Find: `className="relative aspect-[4/5] w-full overflow-hidden rounded-sm"`
Replace with: `className="relative aspect-[4/5] w-full overflow-hidden rounded-arch"`

- [ ] **Step 2: events/page.tsx — arch on showcase cards**

Find all instances of `className={...rounded-sm...}` in the SHOWCASE grid. Replace `rounded-sm` with `rounded-arch` on those container divs.

- [ ] **Step 3: accommodation/page.tsx — arch on the room photo grid images**

The 3 room shot containers use `overflow-hidden rounded-sm`. Replace `rounded-sm` with `rounded-arch` on those wrappers.

- [ ] **Step 4: Verify `/restaurant`, `/events`, `/accommodation` in browser — arch images visible**

---

### Task 5: SiteHeader + SiteFooter gold accents

**Files:**
- Modify: `components/shared/SiteHeader.tsx`
- Modify: `components/shared/SiteFooter.tsx`

- [ ] **Step 1: SiteHeader — gold ring on "Make a Booking" button when scrolled**

Find the scrolled state button class:
```tsx
scrolled ? "bg-green-800 text-cream-50 hover:bg-green-700" : "bg-cream-50 text-green-900 hover:bg-white"
```
Replace with:
```tsx
scrolled ? "bg-green-800 text-cream-50 ring-1 ring-sunset-500/30 hover:bg-green-700" : "bg-cream-50 text-green-900 hover:bg-white"
```

- [ ] **Step 2: SiteFooter — add thin gold divider above copyright**

Find the footer copyright area and add `<div className="mb-6 h-px bg-sunset-500/30" />` immediately before it.

- [ ] **Step 3: Verify header and footer in browser**

---

### Task 6: Canva brand assets

**Files:**
- No code files modified
- Deliverables: exported PNG/URLs for brand assets

- [ ] **Step 1: Create brand color palette tile in Canva**

Use `mcp__claude_ai_Canva__create-design` with a square format (800×800px), containing 5 color swatches for: `#d4af37` (Gold), `#173d2b` (Forest), `#f4ebdd` (Cream), `#292b23` (Black), `#f9f7f1` (Ivory). Label each with its name and hex. Title: "Damview Brand Palette".

- [ ] **Step 2: Poll `get-create-design-async-job` until complete**

- [ ] **Step 3: Create wordmark lockup — dark-on-cream variant**

Use `mcp__claude_ai_Canva__create-design` with landscape format (1200×400px). "DAMVIEW RESORT" in a serif font, wide letter-spacing, `#173d2b` on `#f9f7f1` background, with a thin gold `#d4af37` horizontal rule below the wordmark.

- [ ] **Step 4: Create wordmark lockup — light-on-dark variant**

Same layout, `#f9f7f1` text on `#173d2b` background.

- [ ] **Step 5: Create 4 Instagram post templates (1080×1080)**

One per service: Pool & Swim, Accommodation, Restaurant, Gym. Each: hero photo area (arch-top shape), service name in serif, gold accent line, "Damview Resort · Chitungwiza" in small caps at bottom. Use `autofill-design` with Damview photos where possible.

- [ ] **Step 6: Create Facebook cover (851×315)**

Sunset photo background, "DAMVIEW RESORT" wordmark centered, tagline "GOOD TIMES. GREAT VIEWS. UNFORGETTABLE MOMENTS." in small tracking-widest text.

- [ ] **Step 7: Export all designs and share URLs with user**

---

### Task 7: Build verification

**Files:**
- No changes

- [ ] **Step 1: Run production build**

```bash
pnpm build
```
Expected: no errors, all routes compile successfully.

- [ ] **Step 2: Confirm dynamic routes still work**

Check that `/order/[roomNumber]`, `/order/table/[tableNumber]`, and `/blog/[slug]` routes appear in the build output without errors.

- [ ] **Step 3: Commit all changes**

```bash
git add app/globals.css components/shared/PageHero.tsx components/shared/SectionHeading.tsx components/shared/SiteHeader.tsx components/shared/SiteFooter.tsx components/home/HomepageClient.tsx app/(website)/restaurant/page.tsx app/(website)/events/page.tsx app/(website)/accommodation/page.tsx
git commit -m "redesign: gold design system, arch-top cards, premium visual identity across full site

Co-Authored-By: Claude Sonnet 4.6 <noreply@anthropic.com>"
```
