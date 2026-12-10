# Handoff Spec: New Year Season Theme (homepage hero + site garland)

Source: commit `b0ec1c0` · Stack: Next.js 14 (App Router, static), Tailwind 3, CSS-only motion, no client JS.

## Overview

For a set date window every year, the public site gets a light festive dressing: a thin bead garland at the top of every page, and on the homepage hero falling snow, hanging baubles, two fir trees and a "Happy New Year" badge in place of the usual brand badge.

**Constraints that drive every decision below:**
- **No redeploy to switch it on or off.** Pages are statically rendered, so the switch happens in the browser from the visitor's clock, before first paint. This means no flash of the wrong state.
- **The brand stays as it is.** Cyan accent, buttons and links don't change. Festive gold and red appear only on the ornaments.
- **Cheap.** Inline SVG and CSS gradients only, no images, no JS. Animations change only `transform` and `opacity`, so they run on the compositor.
- **Decoration only.** Nothing is interactive or focusable, and nothing carries meaning except the badge text.

## Activation mechanism

| Item | Spec |
|------|------|
| Config | `NEW_YEAR` in `lib/content/site.ts`: `{ year: 2027, from: "2026-12-01T00:00:00+08:00", to: "2027-01-15T00:00:00+08:00" }`, in Ulaanbaatar time |
| Window | `from` ≤ now < `to` (start inclusive, end exclusive) |
| Switch | An inline script in `app/[lang]/layout.tsx` runs before paint and sets `<html data-sn-season="ny">`. The timestamps are baked in at build time. |
| Scope | Public `[lang]` routes only. `/admin` has its own layout and is never decorated. |
| Show/hide classes | `.sn-ny` is hidden by default. It shows as `inline-flex` when the season is on, or as `block` on a `div`. `.sn-ny-off` is hidden when the season is on. |

To add seasonal content anywhere: put `sn-ny` on it, and `sn-ny-off` on whatever it replaces. Don't render the two conditionally in React, because the server can't know the visitor's date.

## Layout

The hero (`HomeHero`) is **always dark** (it has the `.dark` class, background `#070F19`). Its padding is `pt-[calc(5rem+4.5rem)]` / `pb-[calc(4rem+7rem)]`, and at `lg` `pt-[calc(5rem+6rem)]` / `pb-[calc(4rem+9rem)]`. It is pulled up under the 80px (`h-20`) fixed navbar.

The layers inside the hero `<section>`, back to front, all `absolute inset-0`, `overflow-hidden`, `pointer-events-none`, `aria-hidden`:
1. The brand glow (existing)
2. The shield watermark `.sn-mark` (existing)
3. **The snow layers** (`.sn-snow-a`, `.sn-snow-b`)
4. **`<NewYearDecor />`**: baubles and fir trees
5. The content: `.container-x relative`. It comes later in the DOM, so it stacks above the decor. Don't add a z-index to the decor.

## Design tokens used

| Token | Value | Usage |
|-------|-------|-------|
| `--ny-gold` (light) | `212 160 23` (#D4A017) | Ornaments on light surfaces |
| `--ny-gold` (dark) | `245 196 81` (#F5C451) | Ornaments in the hero and in dark mode. **This is the value the hero uses.** |
| `--ny-red` (light / dark) | `200 40 57` / `255 107 120` | Baubles and tree lights |
| `brand.light` | #00C2FF | Third ornament colour, tree garland. ⚠ Hard-coded as `#00C2FF` in the code. Should be the token. |
| `text-label-md` | 0.75rem / 1.2 / 0.03em / 600 | Badge text |
| `text-slate-300` | #CBD5E1 | Badge text colour, and also the bauble cap fill |
| Tree greens | #0E5A45 / #0B4A39 / #093D2F, trunk #3B2A1E | Fir tree tiers, top to bottom. Local to the SVG, not tokens. |

The `--ny-*` tokens exist only while the season is on. Use them as `rgb(var(--ny-gold))` or `rgb(var(--ny-gold) / α)`.

## Components

| Component | Variant | Props | Notes |
|-----------|---------|-------|-------|
| Garland | — | — | `body::before`, `position: fixed`, top, full width, **6px** tall, `z-index: 60` (above the navbar's `z-50`). Repeating 54px tile with 2px-radius beads at x = 6 / 24 / 42px in gold / #00C2FF / #fff. Shows on every public page. |
| Season badge | `.sn-ny` (replaces `.sn-ny-off`) | — | Live countdown (`components/home/new-year-countdown.tsx`, the only client JS in the season theme): ticks every second, digits in gold. Same pill as the default badge: `rounded-full`, `border-white/10`, `bg-white/[0.04]`, `py-1.5 pl-1.5 pr-4`, `gap-2`. Leading 24px (`h-6 w-6`) circle `.sn-ny-icon` with background gold at 18% and a gold 14px (`h-3.5`) lucide `Snowflake`. The copy is in the table below. |
| `Bauble` | 6 instances | `len` (string px), `r` (radius px), `c` (colour) | SVG `(2r+4) × (len+2r+6)`. 1px string in white at 25%, 6×5 cap `#CBD5E1` with `rx 1`, a ball, and a highlight at 0.28r with opacity 0.55. |
| `FirTree` | left / right | `className` | viewBox `0 0 100 190`. Three tiers, a trunk, a gold star, three cyan garland swoops (stroke 1.5, opacity 0.45), and 10 lights (r 2.6) that twinkle with staggered delays. |
| Snow | `a` (near), `b` (far) | — | Tiled radial-gradient dots. Layer **a**: 260px tile, 4 flakes (1.2–2px), opacity 0.55. Layer **b**: 420px tile, 3 flakes (2.2–3px), opacity 0.3, `blur(0.6px)`. Each layer is one tile taller than the hero, so the loop is seamless. |

**Bauble placement.** The row sits at `top-20`, just under the navbar, with each bauble positioned by `left %`:

| # | left | len | r | colour | sway delay |
|---|------|-----|---|--------|-----------|
| 1 | 7% | 70 | 11 | gold | 0s |
| 2 | 15% | 120 | 8 | cyan | −1.2s |
| 3 | 23% | 46 | 7 | red | −2.1s |
| 4 | 77% | 54 | 7 | cyan | −0.6s |
| 5 | 85% | 110 | 10 | gold | −1.7s |
| 6 | 93% | 64 | 8 | red | −2.6s |

The baubles stay in the outer 25% on each side, so the centred headline is never covered.

## Copy

| Locale | Default badge (`.sn-ny-off`) | Season badge (`.sn-ny`) |
|--------|-----------------------------|-------------------------|
| mn | Shield Nirun · Хамгаалалтын технологи | Шинэ он гарахад {d} өдөр {hh:mm:ss} → Jan 1 00:00 (UB) хойш: Шинэ оны мэнд хүргэе! · {year} |
| en | Shield Nirun · Security technology | New Year {year} in {d}d {hh:mm:ss} → after Jan 1 00:00 (UB): Happy New Year {year} |

`{year}` comes from `NEW_YEAR.year`. The badge is a single line and must not wrap or truncate. The MN string (~28 characters) is the longest. Text, icon, gap and padding together make a pill about 265px wide. At 320px the container leaves only 280px (`px-5`), so the margin is thin: verify on a real device, and if it wraps, drop the "· {year}" suffix below `sm`.

## States and interactions

| Element | State | Behavior |
|---------|-------|----------|
| Whole theme | In window | `data-sn-season="ny"` is set, and everything below is visible |
| Whole theme | Outside window | Nothing renders visibly. The markup stays in the HTML (a few KB) with `display: none`. |
| Whole theme | JS disabled | The flag is never set, so the default look shows. This is the intended graceful fallback. |
| Whole theme | Tab left open across `to` | The decor stays until the next navigation or reload. Acceptable. |
| All decor | Hover / click / focus | None. `pointer-events-none`, so everything underneath stays clickable. |
| Badge | — | Static, not a link |

## Responsive behavior

Tailwind default breakpoints: `sm` 640, `md` 768, `lg` 1024.

| Breakpoint | Baubles | Left tree | Right tree | Snow / garland / badge |
|------------|---------|-----------|------------|------------------------|
| < 640 | hidden | `h-28` (112px), `left-[2%]`, `bottom-16`, opacity 0.9 | hidden | shown |
| 640–767 | shown | same | hidden | shown |
| 768–1023 | shown | `h-56` (224px) | `h-44` (176px), `right-[3%]`, opacity 0.75 | shown |
| ≥ 1024 | shown | `h-72` (288px), `left-[5%]` | `h-52` (208px), `right-[7%]` | shown |

**Why:** on phones the hero copy and CTAs take the full width. Baubles would hang over the headline, and two trees would crowd the buttons. One small tree in the bottom padding (176px) keeps the festive cue without covering content. The trees are deliberately unequal sizes and opacities, so the scene doesn't look mirrored or stiff.

## Animation / motion

| Element | Trigger | Animation | Duration | Easing |
|---------|---------|-----------|----------|--------|
| Snow layer a | Always (loop) | `translateY` −260px → 0 | 14s | linear, infinite |
| Snow layer b | Always (loop) | `translateY` −420px → 0 | 22s | linear, infinite |
| Bauble | Always (loop) | `rotate` −4° ↔ 4°, pivoting at the top of the string (`transform-origin: 50% 0`) | 4.5s | ease-in-out, infinite. Negative delays put the baubles out of phase. |
| Tree lights | Always (loop) | opacity 1 → 0.35 → 1 | 2.4s | ease-in-out, infinite. Delay is `-(i × 0.37) mod 2.4`s. |
| Season badge | Page load | the existing `sn-fade`: fades in from 8px higher | 0.6s | `cubic-bezier(0.22, 1, 0.36, 1)` |

The two snow layers move at different speeds, which gives a parallax effect. Only `transform` and `opacity` animate, and the snow layers have `will-change: transform`.

**Reduced motion:** every loop is declared only inside `@media (prefers-reduced-motion: no-preference)`. With reduced motion, the snow, baubles and lights render as a still picture. Don't move these animations out of that media query.

## Edge cases

- **Yearly rollover.** `NEW_YEAR.year`, `from` and `to` are hard-coded. Next season needs a one-line edit and a deploy. *Recommendation:* derive the window from the current year, e.g. Dec 1 – Jan 15 every year, with `year` worked out from the date.
- **Wrong visitor clock / time zone.** The comparison uses absolute epoch time (+08:00 is baked in), so time zones are handled correctly. A visitor whose device clock is wrong sees the wrong state. This is accepted.
- **Missing data.** None; everything is static.
- **Slow connections.** Nothing to load: no images or fonts are added, and the badge fades in with the rest of the hero.
- **Very short viewport / landscape phone.** The left tree uses `bottom-16` inside the hero's bottom padding. QA at 375×667 and 667×375 to confirm it doesn't touch the CTA row.
- **Garland vs. navbar.** At `z-60` the garland covers the top 6px of the navbar and any mobile menu. It is `pointer-events-none`, so it never blocks taps. Check it doesn't clip a focus ring along the top edge.
- **Light theme pages.** Only the garland appears outside the hero. Its white bead has low contrast on the light navbar (#F8F9FF). Acceptable as decoration, but a design call is needed if it reads as a gap.

## Accessibility notes

- **Focus order:** unchanged. The theme adds no focusable elements.
- **ARIA:** both decor containers and the tree SVGs are `aria-hidden`, and so is the badge's `Snowflake` icon. The badge text *is* read aloud, and only one badge is in the accessibility tree at a time, because the other has `display: none`.
- **Screen reader announcement:** none, because nothing changes after load.
- **Contrast:** badge text `slate-300` on roughly #0D1620 is about 11:1 (passes AA). The gold icon on its 18% gold background is decorative.
- **Motion:** fully respects `prefers-reduced-motion` (see above). No flashing: the twinkle cycles every 2.4s and dips only to 0.35 opacity, well under the 3 flashes per second limit.
- **Keyboard:** not applicable.

## QA checklist

- [ ] Set the system clock before / inside / after the window and confirm the theme toggles without a flash
- [ ] `/` and `/en`: correct badge copy, with `{year}` rendered
- [ ] 320, 375, 640, 768, 1024, 1440 widths match the responsive table
- [ ] Reduced motion on: everything is still, nothing jumps
- [ ] JS disabled: the default badge shows and there is no decor
- [ ] `/admin`: no garland
- [ ] Lighthouse: no CLS regression, and no long tasks added
