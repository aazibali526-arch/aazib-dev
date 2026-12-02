# PROJECT.md — aazib-dev

> What we are building, why, and which pages and features it includes.
> Visuals live in `docs/DESIGN.md`. Code rules live in `docs/CLAUDE.md`. Copy & SEO rules live in `docs/CONTENT.md`. Task tracking lives in `docs/STATE.md`.
> Status words used here: **Implemented** (code exists and renders), **Needs verification** (code exists, not tested end to end), **Placeholder** (real code, unfinished content), **Planned** (no code).
> Last audited against the source: 2026-12-02.

---

## 1. Overview

- **Project:** Personal portfolio and lead-generation website
- **Owner:** Aazib Ali — freelance full-stack, mobile, and AI developer
- **Location:** Islamabad, Pakistan (working with clients worldwide)
- **Services:** Web Development · Mobile App Development · AI & LLM Solutions
- **Stack:** Next.js 16 (App Router, Turbopack, Cache Components), React 19, TypeScript, Tailwind CSS v4, deployed on Vercel
- **Domain:** TBD

## 2. Goals

1. Convert visitors into qualified project inquiries (primary goal).
2. Build trust through authentic project evidence, a clear engineering process, and owner-supplied client feedback.
3. Rank for high-intent freelance web, mobile, and AI developer queries.
4. Load fast, stay accessible, and work cleanly across mobile, tablet, and desktop.

- **Primary conversion:** completed contact or consultation form submission.
- **Secondary conversions:** email click, phone click, resume download.

## 3. Audience

- Startup founders and small business owners needing a website, mobile app, or AI workflow built right.
- Agencies and product teams looking for a reliable freelance developer.
- Primarily non-technical decision makers: copy and structure must be clear, outcome-led, and easy to scan.

## 4. Contact Details (single source: `src/data/site.ts`)

- **Email:** `aazibali.dev@gmail.com`
- **Phone:** `+92 371 2426373`
- **Location:** Islamabad, Pakistan (map points to F-11 Markaz)
- **Social links:** none configured (`site.socials` is `[]`; About page has two generic placeholder links)

---

## 5. Site Map

### Phase 1: Launch

| Page | Route | Status |
|---|---|---|
| Home | `/` | Implemented (8 sections; Work still has placeholder project links) |
| About | `/about` | Implemented (resume link broken, social links placeholder) |
| Contact | `/contact` | Implemented; form and email delivery need verification |
| Services | `/services` | Implemented |
| FAQs | `/faqs` | Implemented |
| Schedule Consultation | `/schedule` | Implemented as a form page; no booking link |
| Portfolio | `/portfolio` | **Planned (missing; linked from many places)** |

### Phase 2: Growth

| Page | Route | Status |
|---|---|---|
| Web Development | `/services/web-development` | Planned (missing; linked from nav and cards) |
| Mobile App Development | `/services/mobile-app-development` | Planned (missing; linked from nav and cards) |
| AI & LLM Solutions | `/services/ai-llm-solutions` | Planned (missing; linked from nav and cards) |
| Project detail (case study) | `/portfolio/[slug]` | Planned |

### Phase 3: Required

| Page | Route | Status |
|---|---|---|
| Privacy Policy | `/privacy` | Planned (missing; linked from footer) |
| 404 | `not-found.tsx` | Planned (default Next.js 404 today) |
| Thank you (optional) | `/contact/thank-you` | Optional; the form shows an inline success state |

**Out of scope for now:** blog, CMS, user accounts, e-commerce, multi-language, dark mode toggle.

> Recommendation: build `/portfolio`, `/privacy`, `not-found`, and the three service pages before launch. Today they are reachable from the header, footer, hero buttons, and cards.

---

## 6. Page Specs

The shared root layout renders `Header` and `Footer`. Every page starts with a dark `.hero` banner so the transparent header stays readable at scroll `0`. Inner pages use the shared `PageHero` (`min-h-svh`).

### Home `/`
1. Hero (eyebrow pill, H1, lead, primary + ghost CTA, `CodeWindow` visual)
2. Services intro + 3 service cards
3. Tech logo carousel
4. Work: intro + 5 project cards (`ProjectCard`)
5. Process timeline (3 steps)
6. Testimonials carousel (8)
7. Industries grid (6)
8. Closing CTA (home-only glass panel over `Hero-cta-bg.png`)
- **Hero CTAs:** Let’s Work Together (`/contact`) and Explore My Work (`/portfolio`). Header and final CTA use Contact Me (`/contact`).

### About `/about`
1. `PageHero` (eyebrow, H1, lead, CTAs to `#expertise` and `/portfolio`)
2. `AboutIntro`: eyebrow, title, bio, photo, resume button, social links
3. `AboutSkills` (id `expertise`): category cards from `tech.ts` using `Chip`
4. Journey: `Process` with 4 steps (education, freelance, Ace Micro system engineer, looking ahead). A journey resume CTA is defined in `about.ts` but not rendered by `Process`
5. `AboutPrinciples`: 4 principle cards + Explore My Work button
6. `PageCta` (variant `about`)

### Contact `/contact`
1. `PageHero`
2. `ContactInfo`: Email Address and Phone Number cards, each with an action link and a Copy button
3. `ContactFormSection`: intro + `ContactForm`
4. `MapEmbed`: Google Maps iframe (F-11 Markaz, Islamabad)
5. `Process` ("What happens next", 4 steps, alt background)
6. `PageCta` (variant `contact`, reuses hero background)

### Services `/services`
1. `PageHero`
2. `ServicesOverview`: 3 cards with bullet points; links go to the (missing) detail routes
3. `Process` (3 steps, alt background)
4. `PageCta` (variant `contact`)

### Service Detail `/services/[service]` (×3, planned)
1. Hero (service-specific H1 with primary keyword)
2. Outcomes ("What you get")
3. Process steps ("How it works")
4. Technologies used
5. Related projects (filtered from `src/data/projects.ts`)
6. Service FAQ
7. Closing CTA

### Portfolio `/portfolio` (planned)
1. Hero
2. Project grid (all projects; category filter only if more than 6 projects)
3. Closing CTA

### Project Detail `/portfolio/[slug]` (planned)
1. Hero (project name, category, summary)
2. Overview (client, role, timeline, stack)
3. Problem → Approach → Result (supplied facts only; never invent metrics)
4. Screenshots + Next project + Closing CTA

### FAQs `/faqs`
`PageHero` → intro + `FaqList` (4 collapsible categories, 26 Q&As; first category open) → `PageCta` (variant `faq`, over `faq-cta-bg.png`).

### Schedule `/schedule`
`PageHero` → `ContactFormSection` with schedule-specific copy (submits through the same server action). No closing CTA. A booking embed or redirect is still an open owner decision.

### Privacy `/privacy` & 404 `not-found.tsx` (planned)
- **Privacy:** plain explanation of contact form data, usage, retention, deletion requests, and contact email.
- **404:** dark hero, concise explanation, links back to Home and Contact.

---

## 7. Navigation (single source: `src/data/nav.ts`)

- **Header:** `Home` · `Services` (links to `/services` + dropdown: Web Development, Mobile App Development, AI & LLM Solutions) · `About` · `Portfolio` · `Resources` (dropdown: FAQs, Schedule Consultation) · Primary CTA `Contact Me` (`/contact`).
- **Footer:** brand logo + positioning statement; link groups (`Pages`, `Services`, `Contact` with email, phone, location); social icons (hidden until `site.socials` is configured); bottom bar with copyright, `Privacy Policy`, and built-with line.
- **Currently broken from nav:** Portfolio, the 3 service dropdown items, and Privacy Policy.

---

## 8. Features

| Feature | Status | Implementation |
|---|---|---|
| Contact form | Implemented; needs end-to-end verification | `ContactForm.tsx` (`react-hook-form` + `zodResolver`) → Server Action `src/actions/contact.ts` → Resend. Fields: full name, email, company (optional), service, budget (optional), details. Honeypot field `hpCheck`. Inline errors, pending state, success panel, failure message. Returns a generic delivery error if any of the 3 env vars is missing. |
| Schedule form | Implemented (form only) | Reuses `ContactFormSection` / `ContactForm` / `sendContact` with copy from `src/data/schedule.ts`. |
| Copy buttons | Implemented | `CopyButton` copies email and phone with an `sr-only` live status. |
| Map | Implemented | `MapEmbed.tsx`: lazy Google Maps iframe, 560px tall, grayscale; CSP `frame-src` allows Google origins. |
| Tech carousel | Implemented | 45 owner-attested technologies in 8 categories (42 local SVG logos + 3 text wordmarks). CSS marquee at 33 / 45 / 61 px/s by viewport; `ResizeObserver` measures loop width; hover pauses; reduced motion shows a static list. |
| Skills grid | Implemented | `AboutSkills` renders the same `tech.ts` categories as chips. |
| Testimonials | Implemented | `embla-carousel-react`; 8 reviews, 5-star; 1 card on mobile, 2 on tablet and desktop; looping Previous / Next. |
| Process timeline | Implemented | Left-aligned timeline with scroll-driven progress, active/completed states, reduced-motion handling. Generic component: any step count, `base` or `alt` background. |
| Industries | Implemented | Six cards, 1 / 2 / 3 columns. |
| Work | Placeholder links | Five `ProjectCard`s with real descriptions and screenshots. Three links are `"#"`; two projects lack a tech list. |
| FAQ accordion | Implemented | Native `<details>` per category; 26 Q&As in 4 categories. |
| CTAs | Implemented | Home `ClosingCTA`; `PageCta` with `faq`, `contact`, `about` variants. |
| Scroll reveals | Implemented | `Reveal.tsx` (`IntersectionObserver` + CSS); used in Process, AboutSkills, AboutPrinciples, ServicesOverview. |
| Resume | Broken | One rendered button on About (`AboutIntro`); a second CTA in the journey data is never rendered. `public/resume.pdf.pdf` must be renamed to `public/resume.pdf`. |
| Analytics | Planned | Vercel Analytics and Speed Insights not integrated. |
| Security | Implemented | CSP + HSTS (prod) + X-Frame-Options + Referrer-Policy + Permissions-Policy in `next.config.ts`. |
| SEO | Partial | `seo.ts` title template; per-page title + description on About, Contact, FAQs, Services, Schedule. Home has the default only. `robots.ts` allows all. `sitemap.ts` returns an empty list. No OG images or JSON-LD. |

---

## 9. Content Model (`src/data/`)

| File | Purpose |
|---|---|
| `site.ts` | Name, role, location, positioning, email, phone, socials, copyright year |
| `nav.ts` | Header links/groups, CTA, footer link groups, privacy link |
| `hero.ts` | `HeroContent` type + home hero |
| `services.ts` | Home service cards (slug, href, link label) |
| `servicesPage.ts` | `/services` metadata, hero, intro, bullet points per service, process, CTA |
| `projects.ts` | Work intro, CTA, and 5 project entries |
| `process.ts` | Process intro and 3 default steps |
| `testimonials.ts` | Section intro, aria labels, 8 reviews |
| `industries.ts` | Industries intro and 6 cards |
| `tech.ts` | Technology categories and logo references (feeds carousel and About skills) |
| `codeWindow.ts` | CodeWindow content |
| `cta.ts` | Home closing CTA |
| `about.ts` | `/about` metadata, hero, intro, journey, principles, CTA |
| `contact.ts` | `/contact` metadata, hero, info cards, form copy, map, process, CTA |
| `schedule.ts` | `/schedule` metadata, hero, form copy overrides |
| `faqs.ts` | `/faqs` metadata, hero, intro, CTA, 4 categories, 26 Q&As |
| `types.ts` | Shared content types (`IntroContent`) |
| `src/lib/seo.ts` | Shared default metadata (no per-page helper yet) |
| `src/lib/contactSchema.ts` | Zod v4 schema shared by client and server |

---

## 10. Environment & Targets

- **Env vars (`.env.example` → `.env.local`):** `RESEND_API_KEY`, `CONTACT_TO_EMAIL`, `CONTACT_FROM_EMAIL`, `NEXT_PUBLIC_SITE_URL`.
- **Quality targets:** Lighthouse 95+ across all categories (mobile), LCP < 2.5s, zero layout shift, responsive at 375px / 768px / 1025px / 1280px+, clean `lint` / `tsc` / `build`.
- **Known risk to the targets:** `public/` is ~39 MB (large PNG backgrounds and unused duplicate screenshots). See `STATE.md` Issue 5.