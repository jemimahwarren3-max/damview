# Damview Resort — Full-Site Redesign (Design System B)

**Date:** 2026-12-07  
**Status:** Approved

---

## Intent & Why

The current site works well technically but reads as "resort template." The goal is a premium, editorial resort identity — the kind of look that makes someone in Harare feel like Damview is the right choice before they read a single word. The user has real photos, a working product, and wants the site to match the quality of the place.

---

## Goals

- Introduce a cohesive gold/cream/charcoal design system across every public page
- Replace generic rounded corners with arch-top image cards as the site's visual signature
- Canva generates a shareable brand kit + 4 social post templates
- All public pages use the same design language (accommodation, restaurant, gym, events, damside, activities, gallery, about, contact, blog, faq)
- No regressions to the production build — existing routes, SEO metadata, and structured data stay intact

## Non-Goals

- Changing content, copy, or business logic
- Redesigning the `/order` or `/admin` routes (internal tools)
- Creating new pages
- Replacing real photos with generated images

## Anti-Goals

- Anything that breaks the cacheComponents / instant=false setup
- Removing the GSAP + Lenis smooth scroll (keep it, extend it)
- Making the site feel cold or generic-luxury — it should feel warm and local

---

## Approaches Considered

| | A — Reskin | **B — New system + rebuild (chosen)** | C — Full overhaul |
|---|---|---|---|
| Scope | Colors + corners only | New tokens + arch cards + inner page restyling | Full new layouts |
| Risk | Low | Medium | High |
| Impact | Moderate | High | Very high |
| Time | 1 day | 2-3 days | 1+ week |

**Why B:** Delivers the arch-card signature and gold design system that creates a premium identity, while building on the working foundation rather than rewriting it.

---

## Design System

### Color Tokens (Tailwind additions to existing palette)

| Token | Hex | Use |
|---|---|---|
| `gold-400` | `#d4af37` | Primary accent, button outlines, decorative lines |
| `gold-300` | `#e8cc6a` | Hover state for gold elements |
| `cream-50` (exists) | `#f7f1e8` | Light background (kept) |
| `charcoal` (exists) | `#222222` | Body text (kept) |
| `forest` | `#1a2e1a` | Deep dark sections (replaces raw green-900 in components) |

The existing `cream-50`, `charcoal`, `green-900`, and `sunset-500` tokens stay — gold is added as the premium accent and replaces the sunset-orange decorative elements.

### Arch-Top Card Shape

```css
border-radius: 999px 999px 20px 20px;
```

Applied to: experience cards, service feature images, inner page hero images. Not applied to: contact info panels, map embeds, photo grids (keep square/rectangle for contrast).

### Typography

- Keep existing Cormorant Garamond (or similar serif) for headings
- Increase tracking on section labels from `0.28em` to `0.35em`  
- Section numbers use gold `#d4af37`

### Buttons

- **Primary:** cream/white fill, forest-green text, `rounded-full` (keep)
- **Secondary:** thin gold border `border-gold-400`, transparent background, cream text — replaces the current `border-white/50` ghost button

### Decorative Lines

- Replace `bg-sunset-500` horizontal rule lines with `bg-gold-400`

---

## What Changes Where

### Tailwind Config (`tailwind.config.ts`)
Add `gold` color scale and `forest` to extend the existing palette.

### Global CSS
Add CSS custom properties for `--gold` and `--forest` as fallbacks.

### HomepageClient.tsx
- Experience bento grid → 3 tall arch-top cards in a row (mobile: single column)
- Section label lines: sunset → gold
- Secondary CTA button in hero: add gold border style
- Activity shots: arch-top cards instead of square

### Inner page components (accommodation, restaurant, gym, events, damside, activities)
- Hero/feature images: add arch-top border-radius
- Section label accent lines: sunset → gold
- Body text color: use `text-charcoal` token consistently

### Header/Nav
- Active link underline: gold
- Logo accent (if any): gold

### Footer
- Decorative line: gold

### Canva (via connector)
Deliverables:
1. Brand color palette tile (cream, gold, forest, charcoal) — PNG for download
2. "DAMVIEW RESORT" wordmark lockup — white-on-dark and dark-on-cream variants
3. 4 × Instagram post templates (pool, accommodation, restaurant, gym) using arch-top card shape and gold accents
4. Facebook cover template

---

## Builder Notes

- `tailwind.config.ts` — extend colors, do not replace
- `globals.css` — add `--gold: #d4af37` and `--forest: #1a2e1a` as CSS vars
- Replace `bg-sunset-500` with `bg-gold-400` only on decorative lines (the horizontal rule marks) — not on CTA buttons or the scroll arrow
- The arch-top `border-radius` is a utility class: add `rounded-arch` to Tailwind config pointing to `999px 999px 20px 20px`
- Inner pages: scan for `rounded-sm` on feature/hero images and replace with `rounded-arch`
- Keep `export const instant = false` on all dynamic pages — do not touch
- Run `pnpm build` after to verify no regressions

