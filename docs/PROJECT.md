# PROJECT.md — aazib-dev

> What we are building, why, and which pages and features it includes.
> Visuals live in `docs/DESIGN.md`. Code rules live in `docs/CLAUDE.md`. Copy & SEO rules live in `docs/CONTENT.md`. Task tracking lives in `docs/STATE.md`.

---

## 1. Overview

- **Project:** Personal portfolio and lead-generation website
- **Owner:** Aazib Ali — freelance full-stack, mobile, and AI developer
- **Location:** Islamabad, Pakistan (working with clients worldwide)
- **Services:** Web Development · Mobile App Development · AI & LLM Solutions
- **Stack:** Next.js 16 (App Router, Turbopack), TypeScript, Tailwind CSS v4, deployed on Vercel
- **Domain:** TBD

## 2. Goals

1. Convert visitors into qualified project inquiries (primary goal).
2. Build trust through authentic project evidence, a clear engineering process, and owner-supplied client feedback.
3. Rank for high-intent freelance web, mobile, and AI developer queries.
4. Load fast, stay accessible, and work cleanly across mobile, tablet, and desktop.

- **Primary conversion:** Completed contact form submission (or consultation booking).
- **Secondary conversions:** Email click, phone click, resume download.

## 3. Audience

- Startup founders and small business owners needing a website, mobile app, or AI workflow built right.
- Agencies and product teams looking for a reliable freelance developer.
- Primarily non-technical decision makers: copy and structure must be clear, outcome-led, and easy to scan.

## 4. Contact Details (single source: `src/data/site.ts`)

- **Email:** `aazibali.dev@gmail.com`
- **Phone:** `+92 371 2426373`
- **Location:** Islamabad, Pakistan
- **Social links:** TBD

---

## 5. Site Map

### Phase 1: Launch

| Page | Route | Status |
|---|---|---|
| Home | `/` | Implemented (full section composition; project cards still contain placeholders) |
| About | `/about` | Stub |
| Contact | `/contact` | Implemented page composition; contact workflow verification pending |
| Services | `/services` | Planned (reuses Services + Process) |
| Portfolio | `/portfolio` | Planned (reuses Work grid) |
| FAQs | `/faqs` | Implemented |
| Schedule Consultation | `/schedule` | Planned (or external booking link) |

### Phase 2: Growth

| Page | Route | Status |
|---|---|---|
| Web Development | `/services/web-development` | Planned |
| Mobile App Development | `/services/mobile-app-development` | Planned |
| AI & LLM Solutions | `/services/ai-llm-solutions` | Planned |
| Project detail (case study) | `/portfolio/[slug]` | Planned |

### Phase 3: Required

| Page | Route | Status |
|---|---|---|
| Privacy Policy | `/privacy` | Planned |
| 404 | `not-found.tsx` | Planned |
| Thank you (optional) | `/contact/thank-you` | Optional |

**Out of scope for now:** blog, CMS, user accounts, e-commerce, multi-language, dark mode toggle.

---

## 6. Page Specs

The shared root layout renders `Header` and `Footer`. The home page is assembled from the sections below; `/about` remains a stub, while `/contact` and `/faqs` have page compositions. Pages should start with a dark `.hero` banner so the transparent header stays readable at scroll `0`.

### Home `/`
1. Hero (eyebrow pill, H1, lead, primary + ghost CTA, `CodeWindow` visual)
2. Services intro + 3 service cards
3. Tech logo carousel
4. Portfolio intro + 6 project cards (currently placeholder titles and descriptions; replace with owner-supplied project details)
5. Process timeline
6. Testimonials carousel
7. Industries grid (six)
8. Closing CTA
- **Hero CTAs:** Let’s Work Together (`/contact`) and Explore My Work (`/portfolio`). The header and final CTA use Contact Me (`/contact`).

### About `/about`
1. Hero (eyebrow, H1, bio, resume download button)
2. Journey intro + timeline
3. Closing CTA

### Contact `/contact`
1. Hero (eyebrow, H1, lead)
2. Get in Touch with Email Address and Phone Number cards + inquiry form
3. Location intro + map embed
4. "What happens next" process
5. Final CTA with the same layered hero background and full-width glass panel

### Services `/services`
1. Hero
2. Service cards (3), linking to detail pages
3. Process timeline
4. Closing CTA

### Service Detail `/services/[service]` (×3)
1. Hero (service-specific H1 with primary keyword)
2. Outcomes ("What you get")
3. Process steps ("How it works")
4. Technologies used
5. Related projects (filtered from `src/data/projects.ts`)
6. Service FAQ
7. Closing CTA

### Portfolio `/portfolio`
1. Hero
2. Project grid (all projects; category filter only if > 6 projects)
3. Closing CTA

### Project Detail `/portfolio/[slug]`
1. Hero (project name, category, summary)
2. Overview (client, role, timeline, stack)
3. Problem → Approach → Result (supplied facts only; never invent metrics)
4. Screenshots + Next project + Closing CTA

### FAQs `/faqs` & Schedule `/schedule`
- **FAQs:** Hero + grouped Q&A covering scope, timeline, pricing, process, and support + full-width glass final CTA over `/images/faq-cta-bg.png`.
- **Schedule:** Hero + booking embed/redirect or consultation request flow.

### Privacy `/privacy` & 404 `not-found.tsx`
- **Privacy:** Plain explanation of contact form data, usage, retention, deletion requests, and contact email.
- **404:** Dark hero, concise explanation, links back to Home and Contact.

---

## 7. Navigation (single source: `src/data/nav.ts`)

- **Header:** `Home` · `Services` (links to `/services` + dropdown: `Web Development`, `Mobile App Development`, `AI & LLM Solutions`) · `About` · `Portfolio` · `Resources` (dropdown: `FAQs`, `Schedule Consultation`) · Primary CTA `"Contact Me"` (`/contact`).
- **Footer:** Brand logo + positioning statement; link groups (`Pages`, `Services`, `Contact` with email, phone, location); social icons (hidden until configured); bottom bar with copyright, `Privacy Policy`, and built-with line.

---

## 8. Features

| Feature | Implementation |
|---|---|
| Contact form | Planned. `ContactForm.tsx`, `MapEmbed.tsx`, and `src/actions/contact.ts` are empty placeholders; form submission, validation, and email delivery are not implemented. |
| Tech carousel | Implemented. 45 owner-attested technologies across 8 categories, with 42 local SVG logos and three text wordmarks. CSS marquee speed is 33 / 45 / 61 px/s by viewport; a `ResizeObserver` measures the loop width. Hover pauses the animation; reduced motion shows a static list. |
| Testimonials | Implemented with `embla-carousel-react`: 8 reviews, 5-star ratings, two cards at tablet/desktop and one on mobile, with looping Previous / Next controls. |
| Process timeline | Implemented as a left-aligned, three-step timeline with scroll-driven progress, active/completed states, and reduced-motion behavior. |
| Industries | Implemented after Testimonials: six cards in a responsive 1 / 2 / 3-column layout. |
| Work | Section and six-card layout implemented; project titles and descriptions remain placeholders in `src/data/projects.ts`. |
| Closing CTA | Home CTA uses a glass panel and `/images/Hero-cta-bg.png`. FAQ CTA uses `/images/faq-cta-bg.png`; both page-specific CTAs use full-width inner panels. Contact CTA uses the hero background. Page CTAs are styled independently from the home CTA. |
| Scroll reveals | `Reveal.tsx` uses `IntersectionObserver` and CSS transitions; currently used by the Process section. |
| Map | Planned; `MapEmbed.tsx` is an empty placeholder and no map is rendered yet. |
| Resume | Planned; no resume PDF or download button is currently present. |
| Analytics & Security | Security headers and CSP are configured in `next.config.ts`. Vercel Analytics and Speed Insights are not integrated. |
| SEO | Shared title defaults are defined in `src/lib/seo.ts`; `robots.ts` allows all crawlers and `sitemap.ts` currently returns no URLs. Per-page metadata, OG images, and JSON-LD are pending. |

---

## 9. Content Model (`src/data/`)

| File | Purpose |
|---|---|
| `site.ts` | Name, role, location, positioning statement, email, phone, socials, copyright |
| `nav.ts` | Header links/groups, CTA, footer link groups, privacy link |
| `hero.ts` | Per-page hero content (`HeroContent`) |
| `services.ts` | Service cards and detail page data |
| `projects.ts` | Work section content and six project cards (currently placeholders; case-study data is not present) |
| `process.ts` | Process steps |
| `testimonials.ts` | Client quotes |
| `industries.ts` | Industries section intro and industry cards |
| `tech.ts` | Owner-attested technology carousel categories and logo references |
| `codeWindow.ts` | CodeWindow content |
| `cta.ts` | Closing CTA content |
| `types.ts` | Shared content types |
| `src/lib/seo.ts` | Shared default metadata (per-page SEO helpers are not implemented) |

---

## 10. Environment & Targets

- **Env vars (`.env.example` → `.env.local`):** `RESEND_API_KEY`, `CONTACT_TO_EMAIL`, `CONTACT_FROM_EMAIL`, `NEXT_PUBLIC_SITE_URL`.
- **Quality targets:** Lighthouse 95+ across all categories (mobile), LCP < 2.5s, zero layout shift, responsive at 375px / 768px / 1025px / 1280px+, clean `lint` / `tsc` / `build`.
