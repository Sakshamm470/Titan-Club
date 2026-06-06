# Titan Fitness Pro — Build Plan

Premium dark-mode gym website, frontend-only, all 10 public pages, with the **Aggressive Luxury** design direction (Syne display + Inter body, grayscale photography, red accent) and the light/dark theme toggle already in place.

## Design system (src/styles.css)
- Dark default. Tokens in oklch.
- Palette: near-black bg, off-white fg, blood-red primary (`#E10600`-ish), graphite surfaces, gold-tinted muted accent.
- Fonts: Syne (display, headings), Inter (body). Loaded via Google Fonts in `__root.tsx`.
- Custom tokens: `--gradient-hero`, `--shadow-elegant`, `--shadow-glow`, transitions.
- Light theme variant tuned for contrast (cream bg, deep ink fg, same red).

## Routes (src/routes/)
1. `index.tsx` — Hero (animated gradient + grain, stats counter), featured classes, trainer preview, membership teaser, testimonials, CTA.
2. `about.tsx` — Story, mission, values, facility, team intro.
3. `services.tsx` — Personal training, group classes, nutrition, recovery.
4. `classes.tsx` — Class grid with filters (HIIT, Strength, Yoga, Boxing, etc.), schedule table.
5. `trainers.tsx` — Trainer cards with specialties, bios, social.
6. `membership.tsx` — Basic / Pro / Elite pricing cards with feature comparison.
7. `gallery.tsx` — Masonry image grid of facility.
8. `blog.tsx` — Article list (static mock posts, fitness tips).
9. `contact.tsx` — Form (name/email/message), map placeholder, hours, address.
10. `booking.tsx` — Booking form: type (PT / Consultation / Trial), date, time, trainer.

Each route gets its own `head()` with title, description, og:title/description/url, canonical.

## Shared components (src/components/)
- `Navbar.tsx` — Sticky, blurred, logo + links + ThemeToggle + "Join Now" CTA. Mobile drawer.
- `Footer.tsx` — Multi-column: brand, links, newsletter signup, social, copyright.
- `Hero.tsx` — Animated gradient/grain hero used on index.
- `StatsCounter.tsx` — Framer Motion animated number counters.
- `MembershipCard.tsx`, `TrainerCard.tsx`, `ClassCard.tsx`, `TestimonialCard.tsx`, `BlogCard.tsx`.
- `NewsletterForm.tsx` — Local toast confirmation (no backend).
- `BookingForm.tsx`, `ContactForm.tsx` — react-hook-form + zod, toast on submit.
- `SectionHeading.tsx` — Reusable eyebrow + title + lede.

## Animation
Framer Motion already available conceptually — install `motion`. Subtle fade-in-up on scroll, hover lifts on cards, counter tween, hero parallax grain.

## SEO & perf
- Per-route head() meta (title <60, desc <160), og tags, canonical (relative).
- Root JSON-LD `Organization` (Titan Fitness Pro, AU).
- `public/robots.txt` (allow all) and `public/sitemap.xml` with all 10 routes (relative-friendly placeholder base).
- Semantic HTML, single H1 per page, alt text on all images.
- Lazy-load gallery images.

## Imagery
Generate ~6 hero/section images via imagegen (grayscale gym photography aesthetic): hero, facility interior, trainer portraits (2-3), class action, equipment. Save to `src/assets/`.

## Dependencies to add
- `motion` (Framer Motion v11 successor package)
- (shadcn form/sonner/etc. assumed present in template)

## Out of scope (v1)
No backend, no auth, no DB, no real email send — forms show success toasts. Newsletter/booking/contact are UI-only.

## Technical notes
- All colors via semantic tokens; no hardcoded hex in components.
- ThemeToggle stays mounted in `__root.tsx`.
- Existing route shell (`__root.tsx`, `index.tsx`) updated, not replaced.
- Add Navbar + Footer into `__root.tsx` so they appear on every route around `<Outlet />`.
