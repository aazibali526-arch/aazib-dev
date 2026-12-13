# STATE.md — AAZIB-DEV

> Single source of truth for current progress. Agents: read this before starting, update it after every chunk.
> Rules: one chunk at a time, mark `[x]` only after `pnpm lint`, `pnpm exec tsc --noEmit`, and `pnpm build` pass. Never delete completed items. Keep **implemented**, **placeholder content**, and **planned** work clearly separate.

**Legend:** `[ ]` to do · `[~]` in progress / needs verification · `[x]` done · `[!]` blocked (add reason)

**Definition of done (every chunk):** matches `docs/DESIGN.md`, responsive at 375 / 768 / 1280px, hover and focus states, accessible, lint + type check + build all pass.

**Last full audit:** 2026-12-02 (source-code review of the whole repo). `lint`, `tsc`, and `build` were **not** re-run during that audit. Run them locally before marking anything `[x]`.

---

## CURRENT STATUS

**Phase:** Phase 0 setup is pending (`.env.local`, Vercel import). Phases 1–4 are implemented. Phase 6 pages are mostly built (About, Contact, FAQs, Services overview, Schedule). **Routes still missing:** `/portfolio`, `/services/[slug]` ×3, `/privacy`, `not-found.tsx`. The SEO/launch work in Phase 7–8 has barely started.

### Route map (what actually exists)

| Route | Status | Notes |
|---|---|---|
| `/` | Implemented | Hero + CodeWindow, Services, TechCarousel, Work, Process, Testimonials, Industries, ClosingCTA. No page-specific metadata (uses the default title only). |
| `/about` | Implemented | Hero, Intro (bio + photo + resume + socials), Skills (from `tech.ts`), Journey timeline (4 steps), Principles (4), `about` PageCta. Resume link is broken (see Issues); the journey CTA in data is never rendered. Social links are generic placeholders. |
| `/services` | Implemented | Hero, ServicesOverview (3 cards + bullet points), Process (alt bg), contact PageCta. Card links go to the 3 detail routes, which do not exist yet. |
| `/faqs` | Implemented | Hero, 4 accordion categories (26 Q&As), `faq` PageCta. |
| `/contact` | Implemented, not verified end to end | Hero, ContactInfo (email + phone cards with copy buttons), form, Google Maps embed (F-11 Markaz), 4-step Process, contact PageCta. |
| `/schedule` | Implemented (form only) | Hero + the same contact form with schedule copy. **No booking link or calendar.** No closing CTA. |
| `/portfolio` | **Missing** | Linked from header, footer, hero CTA, About, Services, and Work. 404 today. |
| `/services/web-development`, `/services/mobile-app-development`, `/services/ai-llm-solutions` | **Missing** | Linked from header dropdown, footer, and service cards. 404 today. |
| `/privacy` | **Missing** | Linked from footer. 404 today. |
| `not-found.tsx` | **Missing** | Default Next.js 404 is shown. |

### What is implemented

- **Config & styles:** `next.config.ts` (Cache Components, Partial Prefetching, security headers + CSP), `src/styles/tokens.css`, `src/app/globals.css` (tokens mapped to Tailwind `@theme`; `.hero`, `.faq-cta`, `.about-cta`, `.btn-shine`, `.reveal`, process-step states).
- **Lib:** `fonts.ts`, `navigation.ts`, `seo.ts`, `utils.ts`, `contactSchema.ts` (Zod v4).
- **Server Action:** `src/actions/contact.ts` — validates with Zod, honeypot (`hpCheck`) silently succeeds for bots, applies per-IP rate limit (`contact:${ip}` via `src/lib/chat/rateLimit.ts`, returning `{ success: false, error: "delivery" }` when blocked), sends through Resend, returns `{ success } | { success: false, error: "validation" | "delivery" }`. Returns `delivery` if any of the 3 env vars is missing.
- **UI primitives:** `Button`, `Card` (+ `cardStyles.ts`), `Chip`, `CopyButton`, `Eyebrow`, `Field`, `IconNode`, `Input`, `Select`, `Textarea`.
- **Shared:** `Section`, `SectionIntro`, `Reveal`.
- **Layout:** `Header`, `DesktopNav`, `NavDropdown`, `MobileNav`, `navStyles.ts`, `Footer`.
- **Sections:** `Hero`, `PageHero`, `PageCta` (variants `faq` / `contact` / `about`), `CodeWindow` (+ editor, syntax, animation hook), `Services`, `ServicesOverview`, `TechCarousel`, `Work`, `ProjectCard`, `Process`, `ProcessList`, `Testimonials`, `TestimonialCarousel`, `Industries`, `ClosingCTA`, `AboutIntro`, `AboutSkills`, `AboutPrinciples`, `FaqList`, `ContactInfo`, `ContactForm`, `ContactFormSection`, `MapEmbed`.
- **Data (`src/data/`):** `about`, `codeWindow`, `contact`, `cta`, `faqs`, `hero`, `industries`, `nav`, `process`, `projects`, `schedule`, `services`, `servicesPage`, `site`, `tech`, `testimonials`, `types`.
- **Per-page metadata (title + description) exists on:** `/about`, `/contact`, `/faqs`, `/services`, `/schedule`.
- **Content counts:** 5 projects · 8 testimonials (all 5-star) · 45 technologies in 8 categories (42 SVG logos + 3 text wordmarks: React Native, OpenAI, AWS) · 26 FAQs in 4 categories · 6 industries · 3 services · Process: 3 steps (Home/Services), 4 steps (Contact, About journey).

### What is placeholder or incomplete

- **Projects (`src/data/projects.ts`):** PakTrails, CrashSense, Synthesia use `link: "#"`. Suraket and Mayfair Living have empty `tech`. Mayfair Living has no link. Source comments (`// OWNER:`) still present.
- **About:** `resumeCta` and journey CTA point to `/resume.pdf`, but the file is `public/resume.pdf.pdf`. Instagram and LinkedIn point to the generic `instagram.com` / `linkedin.com` roots (`// VERIFY` comments). Footer socials are hidden because `site.socials` is `[]`.
- **Schedule:** a reworded contact form. The booking link (Calendly / Cal.com) is still undecided.
- **Domain:** TBD. `NEXT_PUBLIC_SITE_URL` is unset, so `metadataBase` is not applied.
- **SEO:** `sitemap.ts` includes static routes, `/services/[slug]` (×3), and `/portfolio/[slug]` (returns `[]` when `NEXT_PUBLIC_SITE_URL` is unset). `robots.ts` includes `sitemap.xml` when `NEXT_PUBLIC_SITE_URL` is set. No Open Graph images, no JSON-LD, no Vercel Analytics or Speed Insights.
- **Contact form:** never tested against a real Resend account. Needs `RESEND_API_KEY`, `CONTACT_TO_EMAIL`, `CONTACT_FROM_EMAIL`. Without them, the user sees the generic error message.

---

## ISSUES FOUND IN THE 2026-12-02 AUDIT

### Blocking / user-visible

1. **Dead links (404):** `/portfolio`, `/services/*` (×3), `/privacy`. These are in the header, footer, hero, and cards, so a visitor can click into a 404 from almost any page.
2. **Resume 404:** rename `public/resume.pdf.pdf` → `public/resume.pdf`. Also, `aboutPage.journey.cta` is defined but `Process` ignores it: render it or remove it.
3. **No custom 404 page.**
4. **Placeholder social links** on About go to site roots, not profiles.

### Performance

5. **`public/` is ~39 MB.** The `-mob` and `-tab` files in `public/images/projects/` are not referenced by any code, and most are byte-identical copies of other files. The three CTA background PNGs (`Hero-cta-bg.png`, `faq-cta-bg.png`, `about/about-cta-bg.png`) are 3.4–4.2 MB each. Convert to WebP/AVIF and delete unused files before chasing the Lighthouse 95+ target.
6. Default create-next-app SVGs (`file.svg`, `globe.svg`, `next.svg`, `vercel.svg`, `window.svg`) are unused.

### Rule / hygiene

7. **Arbitrary Tailwind values are used widely** (~100 occurrences: `leading-[1.6]` ×24, `text-[13px]` ×13, `leading-[1.3]` ×10, etc.), against the "tokens only" rule. Decide: add line-height / small-text tokens to `tokens.css` and DESIGN.md, or formally allow the DESIGN.md §3 sizes as an exception. See the decision log.
8. `motion` is installed but unused. Remove it, or adopt it deliberately.
9. Cloudflare Turnstile origin is allowed in the CSP, but Turnstile is not used (only a honeypot).
10. `src/data/hero.ts` primary CTA uses a straight apostrophe (`Let's Work Together`); `DESIGN.md` §8 requires `’`.
11. `// OWNER:` / `// VERIFY:` comments remain in `projects.ts` and `about.ts`, which conflicts with the "no TODO comments left behind" rule. Clear them as the owner answers.
12. `graphify-out/` was built from commit `9a6875fa`. Run `graphify update .` after code changes so it stays accurate.
13. `ProjectCard.tsx` (211 lines) and `ContactForm.tsx` (175 lines) exceed the ~150-line component guideline.

### Content / positioning (owner decision)

14. The About journey now lists **"System Engineer at Ace Micro (August 2026 – Present)"** while the site positions Aazib as a freelance developer ("Open to Remote Work"). Confirm how this should be reflected in the hero, About, FAQs (availability), and contact copy.

---

## NEXT (IN ORDER)

1. Rename the resume file. Run `pnpm lint`, `pnpm exec tsc --noEmit`, `pnpm build` and record results here.
2. Create `.env.local`; test `/contact` and `/schedule` end to end with real Resend values (success, validation, delivery-failure, honeypot).
3. Build `/portfolio` (reuse the Work grid + `ProjectCard`), `/privacy`, and `not-found.tsx`.
4. Build the 3 service detail pages (`/services/[slug]`) per `PROJECT.md` §6, with service FAQs and related projects.
5. Compress images and delete unused project `-mob` / `-tab` files and default SVGs.
6. Owner inputs: real project links, Suraket / Mayfair tech stacks, Mayfair link, real social URLs, booking link, light-background logo, domain, default meta description, keyword approvals, and the Ace Micro positioning decision.
7. Finish SEO: home metadata, full `sitemap.ts`, OG images, JSON-LD (`Person`, `Service`, `BreadcrumbList`, `FAQPage`), Vercel Analytics and Speed Insights.
8. Resolve the arbitrary-values decision (Issue 7); remove or adopt `motion`.
9. Visual verification pass at 375 / 768 / 1025 / 1280px for everything marked `[~]` below.
10. Launch checklist (Phase 8).

## OPEN QUESTIONS

- **Schedule Consultation:** keep as a form-only page, or embed / redirect to Calendly / Cal.com?
- **Project detail pages:** do they need case-study pages (`/portfolio/[slug]`) at launch, or should project links point to live sites / repos?
- **Footer socials:** hidden until `site.socials` is populated (inline brand SVGs needed, since `lucide-react` has no brand icons). `copyrightYear: 2026` is fixed in `site.ts` for Cache Components determinism; update it when the year rolls over.
- **Ace Micro:** how should the new full-time role affect availability and positioning copy? (Issue 14)
- **SectionIntro dark variant:** not used; add only if a future section needs it.

---

## PHASE 0: SETUP

- [x] Create `aazib-dev` folder and open in VS Code
- [x] Scaffold Next.js (App Router, TypeScript, Tailwind, ESLint, `src/`)
- [x] Install packages (`lucide-react`, `motion`, `react-hook-form`, `zod`, `resolvers`, `resend`, `embla-carousel-react`, `clsx`, `tailwind-merge`)
- [x] Create folder structure
- [x] Move `DESIGN.md` into `docs/`
- [x] Place `CLAUDE.md`, `AGENTS.md`, `CONTENT.md`, `PROJECT.md`, `STATE.md` in `docs/`
- [x] Add `.env.example` (empty placeholders only)
- [ ] Create `.env.local` (owner copies `.env.example` and fills own values; never commit)
- [x] Initial commit and push to GitHub `aazib-dev`
- [ ] Import repo into Vercel (auto-deploy on `main`)

## PHASE 1: FOUNDATION

- [x] `src/styles/tokens.css`: all tokens from `docs/DESIGN.md` §2
- [x] Tailwind v4 `@theme` mapped to tokens (colors, fonts, radius, shadows, screens)
- [x] `src/app/globals.css`: base reset, body, `:focus-visible`, reduced-motion, `.hero`, `.faq-cta`, `.about-cta`, `.btn-shine`, `.reveal`, process-step states
- [x] `src/lib/fonts.ts`: Space Grotesk, Poppins, JetBrains Mono, Aldrich
- [x] `src/lib/utils.ts`: `cn()`
- [x] `src/app/layout.tsx`: fonts, `lang="en"`, metadata, `Header` and `Footer`
- [x] `src/lib/seo.ts`: `defaultMetadata` with safe `NEXT_PUBLIC_SITE_URL` parsing
- [x] `src/data/site.ts` and `src/data/nav.ts`

## PHASE 2: UI PRIMITIVES

- [x] `Button`, `Card`, `Eyebrow`, `IconNode`, `SectionIntro` (owner-approved in preview)
- [x] `Chip` (default / accent / soft), `Section`, `CopyButton`
- [~] `Field`, `Input`, `Textarea`, `Select` — written and used by the live form; visual preview and keyboard check pending
- [~] `Reveal` — in use on Process, AboutSkills, AboutPrinciples, ServicesOverview; preview pending

## PHASE 3: LAYOUT

- [x] `Header` (+ `DesktopNav`, `NavDropdown`, `navStyles.ts`) — previewed at 375 / 768 / 1025 / 1280px
- [~] `MobileNav` — open/close preview passed at 375 / 768px; keyboard / focus-trap behavior still to verify
- [x] `Footer` — previewed at 375 / 768 / 1025 / 1280px

## PHASE 4: HOME SECTIONS

- [~] `Hero` — mounted on `/`; final visual preview pending
- [~] `CodeWindow` — animation implemented; Strict Mode and unmount verification pending
- [x] `Services` (3 cards)
- [x] `TechCarousel` (45 technologies, 33 / 45 / 61 px/s by viewport, reduced-motion static list)
- [~] `Work` + `ProjectCard` (5 projects with screenshots; responsive visual preview and owner confirmations pending)
- [x] `Process`
- [x] `Testimonials` (Embla, 8 reviews)
- [x] `Industries` (6 cards)
- [x] `ClosingCTA`
- [x] Assemble `src/app/page.tsx`

## PHASE 5: CONTENT (FOLLOW `docs/CONTENT.md`)

- [ ] Owner approves primary keyword for each page
- [ ] Finalize footer positioning text in `src/data/site.ts`
- [~] Confirm remaining project data (Suraket / Mayfair stacks, Mayfair link, three `"#"` links)
- [x] Remove the Strengths section
- [x] `testimonials.ts` filled with 8 supplied testimonials
- [x] Unique title + description + self-referencing canonical + Open Graph/Twitter for `/`, `/about`, `/contact`, `/faqs`, `/services`, `/services/[slug]`, `/portfolio`, `/portfolio/[slug]`, `/schedule`, `/privacy`
- [ ] Resolve Ace Micro positioning copy

## PHASE 6: PAGES & CONTACT

- [x] About (`/about`) with intro, skills, journey, principles, CTA
- [x] FAQs (`/faqs`)
- [x] Services overview (`/services`)
- [x] Schedule (`/schedule`) — form-only version
- [~] Contact (`/contact`) — page, form, server action, and map implemented; end-to-end test pending
- [ ] Test contact form end to end (needs `.env.local`)
- [ ] Portfolio (`/portfolio`)
- [ ] 404 (`not-found.tsx`)

## PHASE 7: SEO, ACCESSIBILITY, SECURITY, PERFORMANCE

- [x] Metadata API: done on all routes (`/` through `/privacy`, `/services/[slug]`, `/portfolio/[slug]`) with canonicals, Open Graph, and Twitter metadata
- [x] Complete `sitemap.ts` (static, `/services/[slug]`, `/portfolio/[slug]` when `siteUrl` is set); `robots.ts` includes `sitemap.xml` when `siteUrl` is set
- [x] Open Graph image (`src/app/opengraph-image.tsx`, 1200×630 using brand tokens)
- [x] JSON-LD (`Person` and `WebSite` on `/`, `Service` on `/services/[slug]`, `BreadcrumbList` on all inner pages)
- [ ] Vercel Analytics and Speed Insights in root layout
- [x] Security headers + CSP configured in `next.config.ts` (Google Maps embed origin allowed)
- [ ] Re-verify CSP in production (map iframe, fonts, images)
- [ ] Image compression (Issue 5)
- [ ] Accessibility, performance, Lighthouse 95+ (mobile)

## PHASE 8: LAUNCH

- [ ] Privacy page (`/privacy`) written
- [ ] Fix resume filename and verify download button
- [x] Real social links in About (`GitHub`, `LinkedIn`) and `site.socials` (`Instagram`, `Facebook`, `GitHub`, `LinkedIn`)
- [ ] Final responsive check at 375 / 768 / 1280px
- [ ] Connect custom domain on Vercel; set `NEXT_PUBLIC_SITE_URL` and env vars
- [ ] Verify production contact form; submit sitemap in Google Search Console

## PHASE 9: GROWTH (AFTER LAUNCH)

- [ ] Service detail pages ×3 (`/services/[slug]`) with FAQ and `Service` JSON-LD *(recommended before launch because the nav links to them)*
- [ ] Project case study pages (`/portfolio/[slug]`)

---

## BLOCKED / WAITING ON OWNER

- [ ] Domain name (`NEXT_PUBLIC_SITE_URL`)
- [x] Header logo (`public/images/logo-header.png`)
- [x] Resume PDF supplied (needs renaming to `resume.pdf`)
- [ ] Light-background logo with tagline
- [ ] Real social profile URLs (Instagram, LinkedIn, others)
- [~] Project details: Suraket and Mayfair Living tech stacks, Mayfair link, three `"#"` project links
- [ ] Primary keywords per page and copy approvals
- [ ] Booking link for Schedule Consultation (Calendly / Cal.com)
- [ ] Default meta description approval
- [ ] Ace Micro positioning decision

---

## NOTES / DECISIONS LOG

- **Package manager:** `pnpm` only. Zod is v4.
- **Design governance:** `docs/DESIGN.md` `[S]` values are locked; `[P]` values change only with owner approval and doc sync.
- **Tailwind v4:** `--breakpoint-lg` overridden to `1025px`; `max-w-300` = `1200px`; `--blur-sm` = `8px`.
- **Fonts:** `next/font/google` CSS variables in `tokens.css`; Poppins loaded at `400` only.
- **Header & Footer:** `Header` uses `useSyncExternalStore` (8px threshold, transparent at top, `bg-blue-900/85 backdrop-blur-sm` on scroll, solid when `#mobile-nav` is open). Footer uses a 64 / 80 / 96px logo and a 14px `--code-text` positioning statement.
- **Next.js 16 Cache Components:** `cacheComponents: true` + `partialPrefetching: true` preserve route UI with `<Activity>`; transient UI state (`MobileNav`, `Reveal`) must survive route transitions and effect re-runs.
- **Security:** `poweredByHeader: false`; CSP and baseline headers in `next.config.ts` (`frame-src` allows Google Maps and Cloudflare Turnstile origins; `connect-src 'self'`). `seo.ts` guards URL parsing. `Button.tsx` rejects protocol-relative `//` links from internal `<Link>` routing.
- **Contact flow:** one shared Zod schema (`src/lib/contactSchema.ts`) used by `react-hook-form` on the client and re-validated in the Server Action. Honeypot field `hpCheck` returns fake success to bots. `/schedule` reuses the same form and action with its own copy.
- **Page CTAs:** `PageCta` has three variants (`faq`, `contact`, `about`), each with its own background (`faq-cta-bg.png`, hero layers, `about/about-cta-bg.png`). The Home `ClosingCTA` is independent and unchanged.
- **Page heroes:** every inner page uses `PageHero` (`min-h-svh`, dark `.hero` banner) so the transparent Header stays readable.
- **Process component:** generic; accepts any number of steps and an `alt` background. Used on Home (3), Services (3), Contact (4), and About journey (4).
- **Tech data reuse:** `tech.ts` feeds both the Home carousel and the About skills grid.
- **Testing policy:** the sandbox can run `pnpm lint` + `pnpm exec tsc --noEmit` (no network for Google Fonts in `pnpm build`). Run the full `pnpm build` locally with network before marking chunks `[x]`.
- **2026-12-02:** Documentation rewritten after a full source audit. Prior docs described About / Services / Schedule / Contact form / MapEmbed / resume as stubs or planned; the code had already implemented them.