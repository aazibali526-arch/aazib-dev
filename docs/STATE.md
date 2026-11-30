# STATE.md — AAZIB-DEV

> Single source of truth for current progress. Agents: read this before starting, update it after every chunk.
> Rules: one chunk at a time, mark `[x]` only after lint, type check, and build pass. Never delete completed items.

**Legend:** `[ ]` to do · `[~]` in progress · `[x]` done · `[!]` blocked (add reason)

**Definition of done (every chunk):** matches `docs/DESIGN.md`, responsive at 375 / 768 / 1280px, hover and focus states, accessible, `pnpm lint` + `pnpm exec tsc --noEmit` + `pnpm build` all pass.

---

## CURRENT STATUS

- **Phase:** Phase 0 setup remains pending `.env.local` and Vercel import. Phase 1 is complete. Phase 2 and Phase 3 implementations are in place; Button, Card, Header, and Footer previews are checked, while the remaining previews listed below are pending. Phase 4 home sections are assembled; Work now has five project entries and screenshots, but its responsive visual preview and some owner confirmations remain pending.
- **Home page:** `src/app/page.tsx` composes `Hero` + `CodeWindow`, `Services`, `TechCarousel`, `Work`, `Process`, `Testimonials`, `Industries`, and `ClosingCTA`, in that order. There is no temporary primitive preview.
- **Header / Footer / Card / Button preview (2026-11-29):** Local `pnpm build` passed. Production preview at 375 / 768 / 1025 / 1280px confirmed no horizontal overflow, responsive desktop/mobile navigation, mobile menu open/close, 28px desktop Services chevron, 4px Card title/tagline gap, and Footer `min-height: 100svh` with vertically centered main content. The Footer bottom bar stacks below 1025px and switches to left/right alignment at 1025px. Desktop nav hover/active lines and dropdown accent bar use `--code-accent`; dropdown item padding is 20px each side. Outline Button hover resolves to `--blue-600` background and `--white` text.
- **FAQ / Contact hero update (2026-11-30):** Shared `PageHero` applies `min-h-svh flex flex-col justify-center` while preserving the existing dark hero, content, responsive padding, and alignment. Both `/faqs` and `/contact` render this component; Contact reuses the existing copy from `src/data/contact.ts`. Layout verified at 375 / 768 / 1280px; the transparent header remains over the existing dark hero background.
- **FAQ / Contact final CTA update (2026-11-30):** `PageCta` has explicit FAQ and Contact variants. FAQ uses `public/images/faq-cta-bg.png` with centered `cover` / `no-repeat` sizing; both page-specific glass panels fill and center in the available inner container. Contact uses the same layered `.hero` background as its hero banner. Production preview at 375 / 768 / 1280px confirmed panel widths and centering, exact Contact hero background match, image loading, and no horizontal overflow. The home `ClosingCTA` remains unchanged.
- **Contact info card update (2026-11-30):** The Contact page’s “Get in Touch” section now contains only the Email Address and Phone Number cards. The Location and Availability cards were removed from the Contact-only data; the separate map section and all other Contact content remain. Production previews at 375 / 768 / 1280px confirmed one column on mobile, two columns on tablet and desktop, the form still renders, and no horizontal overflow.
- **Implemented files:**
  - Config & styles: `next.config.ts` (Cache Components, Partial Prefetching, security headers), `src/styles/tokens.css`, `src/app/globals.css`
  - Lib & data: `src/lib/fonts.ts`, `src/lib/navigation.ts`, `src/lib/seo.ts`, `src/lib/utils.ts`; `src/data/site.ts`, `nav.ts`, `hero.ts`, `services.ts`, `projects.ts`, `process.ts`, `tech.ts`, `testimonials.ts`, `industries.ts`, `codeWindow.ts`, `cta.ts`, and `types.ts`
  - UI & shared primitives: `Button`, `Card`, `Chip`, `Eyebrow`, `IconNode`, `Field`, `Input`, `Textarea`, `SectionIntro`, `Reveal`
  - Layout & sections: `Header`, `DesktopNav`, `NavDropdown`, `MobileNav`, `navStyles.ts`, `Footer`; `Hero`, `PageHero`, `PageCta`, `CodeWindow` and its editor/syntax/animation helpers, `Services`, `TechCarousel`, `Work`, `ProjectCard`, `Process`, `ProcessList`, `Testimonials`, `TestimonialCarousel`, `Industries`, `ClosingCTA`, and Contact sections
  - App routes & assets: `layout.tsx`, assembled home `page.tsx`, FAQ and Contact route compositions, About stub, basic `robots.ts` and `sitemap.ts`, `public/images/logo-header.png`, `public/images/Hero-cta-bg.png`, project images in `public/images/projects/`, and local tech SVGs in `public/images/tech/`
- **Incomplete or placeholder work:** `src/data/projects.ts` contains five named project entries with descriptions, highlights, technology/category chips, and local screenshots. PakTrails, CrashSense, and Synthesia still use `"#"` placeholder links; Suraket and Mayfair Living need owner-confirmed technology stacks, and Mayfair Living still needs a link. The Work section has not had its responsive visual preview. About remains a stub. Contact form submission still needs end-to-end verification. Services detail, portfolio, schedule, and privacy routes are not implemented. No resume PDF, social links, per-page SEO metadata, OG images, JSON-LD, Vercel Analytics, or Speed Insights integration is present.
- **Checks:** `pnpm lint`, `pnpm exec tsc --noEmit`, and `pnpm build` pass. CodeWindow browser checks pass at 375 / 768 / 1280px, including viewport entry/exit/resume, autocomplete, selection, and reduced motion. Services verified at 375 / 768 / 1280px with 1 / 2 / 3 columns, the shared IconNode hover, reduced motion, and no overlap or layout shift. The initial TechCarousel verification was a 12-logo baseline; its historical measurements were 3744 / 4680 / 5760px groups and 113.5 / 104 / 94.4-second loops. The expanded carousel is verified separately below. Testimonials retains the approved "CLIENT FEEDBACK" eyebrow, "What Clients Say About My Work" heading, supporting copy, all 8 reviews, 5-star gold ratings, two slides on tablet/desktop and one on mobile, bottom-aligned names, and looping Previous / Next navigation. Production browser checks used a separate production server because the shared dev server on :3000 served stale carousel CSS. Strict Mode and unmount runtime checks were not independently verified because another Next dev server held the workspace lock.
- **Tech Stack update:** The owner-attested carousel contains 45 distinct entries across 8 categories, including the existing GitHub logo, with Python listed once. `public/images/tech/` contains 51 SVG assets; 42 technologies use SVG marks and three use text wordmarks. Production checks at 375 / 768 / 1280px verified all 42 referenced SVG logos load, no horizontal overflow, preserved 33 / 45 / 61px/s speeds, hover scale/color and pause behavior, white variants for dark logos, and static reduced-motion behavior. React Native, OpenAI, and AWS use text wordmarks because the chosen local Simple Icons set has no matching icons. The earlier pending owner-confirmation note is resolved by this attestation; the list does not claim use on specific shipped projects.
- **Testimonials content:** Reviewer names, in order: Muhammad Tayyab, Shahid Gillani, Saad Saleem, Saira Iftekhar, Saba Zafar, Daniel Brooks, Oliver Bennett, Ethan Wilson. Review text is retained in `src/data/testimonials.ts`.
- **How I Work verification:** Production browser checks at 375 / 768 / 1280px confirmed exactly 3 steps, stacked intro/timeline at mobile and tablet, and left-intro/right-timeline columns on desktop with no overflow. Progress advanced through active/completed states 0→1→2 and reversed 2→1→0; reduced motion kept all steps static and hid the filled track. Copy is in `src/data/process.ts`.
- **Industries verification:** Production browser checks at 375 / 768 / 1280px confirmed 6 requested cards in 1 / 2 / 3 columns, placement directly after Testimonials, contrasting `--surface-50` background, and no horizontal overflow. Reused Card hover transitions; copy and Lucide icons are in `src/data/industries.ts`.
- **Closing CTA verification:** Production browser checks at 375 / 768 / 1280px confirmed `/images/Hero-cta-bg.png` loads on the final CTA section above the footer with centered `cover` sizing and no-repeat. `ClosingCTA.tsx`, `src/data/cta.ts`, and `src/app/globals.css` provide the glass panel and Contact button; Hero buttons have no image background.
- **Work update (2026-11-29):** `Work.tsx` now sorts five project entries by priority and renders custom `ProjectCard` components with responsive project layouts, badges, content, links, and metadata chips. `Chip.tsx` provides default, accent, and soft tones. Local screenshots are wired for PakTrails, CrashSense, Synthesia, Suraket, and Mayfair Living in `public/images/projects/`. `pnpm lint`, `pnpm exec tsc --noEmit`, and `pnpm build` pass; project image paths exist. Responsive visual verification remains pending.
- **CodeWindow files:** `CodeWindow.tsx`, `CodeWindowEditor.tsx`, `codeWindowSyntax.tsx`, `useCodeWindowAnimation.ts`, `src/data/codeWindow.ts`, `src/app/globals.css`, `src/styles/tokens.css`, `docs/DESIGN.md`, and the Hero width integration in `Hero.tsx`. No dependencies were added for the carousel, timeline, Industries section, or CTA.
- **Owner approved in preview:** `Button`, `Card`, `Eyebrow`, `IconNode`, `SectionIntro`. Header, Footer, Card, and Button responsive previews have now been checked at 375 / 768 / 1025 / 1280px. Pending preview: `MobileNav` keyboard/focus behavior, `Input`, `Textarea`, `Reveal`, home `Hero`, and the updated Work project-card layout.

## NEXT (IN ORDER)

1. Preview remaining items at 375 / 768 / 1025 / 1280px: `MobileNav` keyboard/focus behavior, `Hero`, `Input`, `Textarea`, `Reveal`, and the Work project-card layout. Complete Phase 2 after the remaining primitive previews pass; Phase 3 Header/Footer previews are done, with MobileNav behavior still to verify.
2. Confirm project details that remain unresolved: Suraket and Mayfair Living technology stacks, Mayfair Living link, and destinations for the three `"#"` project links; do not invent client names, outcomes, or metrics.
3. Owner decisions: approve final `site.ts` positioning statement and page primary keywords, and supply social links, booking link (Calendly/Cal.com), resume PDF, light-bg logo, and remaining page/project content.
4. Build the planned About/Contact functionality and remaining routes; integrate analytics only when those features are in scope.

## OPEN QUESTIONS

- **Routes not built yet (404):** `/services`, `/services/*`, `/portfolio`, `/schedule`, `/privacy`. The `/about` page remains a stub; `/faqs` and `/contact` render page content. `sitemap.ts` currently returns no URLs, while `robots.ts` allows all crawlers.
- **Dark hero requirement:** Every page needs a dark `.hero` banner at the top because `Header` is transparent at scroll `0` with light text.
- **Schedule Consultation:** Internal `/schedule` page vs external booking link (Calendly/Cal.com) pending owner input.
- **Footer socials & copyright:** Social links hidden until `site.socials` is populated (inline brand SVGs needed since `lucide-react` omits brand icons). `copyrightYear: 2026` is fixed in `site.ts` for Cache Components determinism; update before launch if year rolls over.
- **Assets & copy pending:** Light-bg logo, service/project copy (`docs/CONTENT.md`), and default meta description.
- **SectionIntro dark variant:** Not currently used; revisit only if a future section needs one.
- **Unused dependency:** `motion` (`^14.14.0`) is installed in `package.json` while `Reveal` currently uses `IntersectionObserver` + CSS. Remove or adopt in Phase 4/7.

---

## PHASE 0: SETUP

- [x] Create `aazib-dev` folder and open in VS Code
- [x] Scaffold Next.js (App Router, TypeScript, Tailwind, ESLint, `src/`)
- [x] Install packages (`lucide-react`, `motion`, `react-hook-form`, `zod`, `resolvers`, `resend`, `embla-carousel-react`, `clsx`, `tailwind-merge`)
- [x] Create folder structure
- [x] Move `DESIGN.md` into `docs/`
- [x] Place `CLAUDE.md`, `AGENTS.md`, `CONTENT.md`, `PROJECT.md`, `STATE.md` in `docs/` (replaces `TODO.md`)
- [x] Add `.env.example` (empty placeholders only; `.gitignore` ignores `.env*`, keeps `!.env.example`)
- [ ] Create `.env.local`: owner copies `.env.example` and fills own values (never commit or share keys)
- [x] Initial commit and push to GitHub `aazib-dev`
- [ ] Import repo into Vercel (auto-deploy on `main`)

## PHASE 1: FOUNDATION

- [x] `src/styles/tokens.css`: all tokens from `docs/DESIGN.md` Section 2
- [x] Tailwind v4 `@theme` mapped to tokens (`colors`, `fonts`, `radius`, `shadows`, `screens`)
- [x] `src/app/globals.css`: base reset, body styles, `:focus-visible`, reduced-motion rules, `.hero`, `.btn-shine`, `.reveal`
- [x] `src/lib/fonts.ts`: 4 Google fonts (`Space Grotesk`, `Poppins`, `JetBrains Mono`, `Aldrich`)
- [x] `src/lib/utils.ts`: `cn()` helper
- [x] `src/app/layout.tsx`: fonts, `lang="en"`, metadata base, `Header` and `Footer`
- [x] `src/lib/seo.ts`: `defaultMetadata` with safe `NEXT_PUBLIC_SITE_URL` parsing
- [x] `src/data/site.ts` and `src/data/nav.ts`

## PHASE 2: UI PRIMITIVES (`src/components/ui/` & `src/components/shared/`)

- [x] `Button` (`primary`, `ghost`, `outline`, `link`, `submit`; outline hover uses `--blue-600` background and `--white` text)
- [x] `Card` (hover state, shadow, border; title/tagline group uses a 4px gap)
- [x] `Eyebrow` (glass pill on dark, white pill on light)
- [x] `IconNode` (`process` and `strength` sizing, hover ring)
- [~] `Field` (shared label and message shell). Written, preview pending.
- [~] `Input` and `Textarea` (focus, error, success, disabled). Written, preview pending.
- [x] `shared/SectionIntro`
- [~] `shared/Reveal` (`IntersectionObserver`, respects `prefers-reduced-motion`). Written, preview pending.

## PHASE 3: LAYOUT

- [x] `Header` (`DesktopNav`, `NavDropdown`, `navStyles.ts`, `lib/navigation.ts`); responsive preview passed at 375 / 768 / 1025 / 1280px, including desktop nav hover/active line, dropdown accent bar and 28px Services chevron.
- [~] `MobileNav` (hamburger, full-width panel, accordions, focus trap, Escape, scroll lock); responsive open/close preview passed at 375 / 768px, keyboard/focus behavior still pending.
- [x] `Footer` (customized 64/80/96px logo, 14px `--code-text` positioning statement, Pages / Services / Contact columns); full-height centering and responsive bottom bar preview passed at 375 / 768 / 1025 / 1280px.

## PHASE 4: HOME SECTIONS

- [~] `Hero` (mounted on `/` from `src/data/hero.ts`; supporting text restored to prior copy; `CodeWindow` right column integrated; final visual preview pending)
- [~] `CodeWindow` (visual upgrade completed; title updated and trailing blank row removed; animation implemented; Strict Mode and unmount verification pending)
- [x] `Services` (3 cards; desktop 3-column grid, service icons, shared IconNode hover effect, and filled accent CTA)
- [x] `TechCarousel` (45 distinct owner-attested technologies across 8 categories, 42 local Simple Icons SVGs, three wordmark fallbacks, unique Python entry, brand/white hover states, preserved speed and responsive behavior)
- [~] `Work` section and five custom project cards (project descriptions, highlights, metadata, and screenshot assets are wired; responsive visual preview and remaining owner confirmations pending)
- [x] `Process` (three-step responsive timeline stacked on mobile/tablet and split intro-left/timeline-right on desktop, with scroll-driven line fill and reduced-motion support)
- [x] `Testimonials` (restored original Embla carousel; reviewer names below reviews, looping navigation, gold stars, 2 cards desktop/tablet, one card mobile)
- [x] `Industries` (six responsive cards in a 3 / 2 / 1 grid after Testimonials)
- [x] `ClosingCTA` (final CTA image background + glass panel)
- [x] Assemble `src/app/page.tsx` (section composition, no temporary preview)

## PHASE 5: CONTENT (FOLLOW `docs/CONTENT.md`)

- [ ] Owner approves primary keyword for each page
- [ ] Extract and review existing copy from Elementor exports
- [ ] Generate and approve SEO-focused copy per section
- [ ] Finalize footer positioning text in `src/data/site.ts`
- [~] Confirm remaining project data in `projects.ts` (Suraket and Mayfair Living technology stacks, Mayfair Living link, and project detail destinations)
- [x] Remove the Strengths section and its dedicated component and data per owner request
- [x] Fill `testimonials.ts` with the supplied 8 testimonials
- [ ] Write unique meta title and description for every page

## PHASE 6: PAGES & CONTACT

- [ ] About page (`/about`) + Journey timeline
- [~] Contact page (`/contact`) with shared full-screen `PageHero`, contact details, form, map, and process; end-to-end form verification pending
- [ ] Test contact form end to end
- [ ] Services (`/services`), Portfolio (`/portfolio`), Schedule (`/schedule`), and 404 (`not-found.tsx`)
- [x] FAQs (`/faqs`) with shared full-screen `PageHero`

## PHASE 7: SEO, ACCESSIBILITY, SECURITY, PERFORMANCE

- [ ] Metadata API on every page (`src/lib/seo.ts` defaults)
- [ ] Complete `sitemap.ts` and `robots.ts`
- [ ] Open Graph images
- [ ] JSON-LD (`Person`, `Service`, `BreadcrumbList`, `FAQPage`)
- [ ] Vercel Analytics and Speed Insights in root layout
- [ ] Security headers (`next.config.ts`) verified with Maps/Turnstile origins
- [ ] Accessibility, performance, and Lighthouse 95+ pass (mobile)

## PHASE 8: LAUNCH

- [ ] Privacy page (`/privacy`) written and linked in footer
- [ ] Add resume PDF to `public/` and wire up download button
- [ ] Final responsive check at 375 / 768 / 1280px
- [ ] Connect custom domain on Vercel, confirm HTTPS & env vars
- [ ] Verify production contact form and submit sitemap in Google Search Console

## PHASE 9: GROWTH (AFTER LAUNCH)

- [ ] Service detail pages ×3 (`/services/[service]`) with FAQ & `Service` JSON-LD
- [ ] Project case study pages (`/portfolio/[slug]`)

---

## BLOCKED / WAITING ON OWNER

- [ ] Domain name (`NEXT_PUBLIC_SITE_URL`)
- [x] Header logo (`public/images/logo-header.png`)
- [ ] Light-background logo with tagline
- [ ] Social profile links & resume PDF
- [~] Confirm remaining project details (Suraket and Mayfair Living technology stacks; Mayfair Living link) and supply service icons
- [ ] Primary keywords per page & copy approvals
- [ ] Booking link for Schedule Consultation (Calendly / Cal.com)
- [ ] Default meta description approval

---

## NOTES / DECISIONS LOG

- **Package manager:** `pnpm` only. `Zod` is v4.
- **Design governance:** `docs/DESIGN.md` `[S]` values are locked; `[P]` values change only with owner approval and doc sync.
- **Tailwind v4:** `--breakpoint-lg` overridden to `1025px`; `max-w-300` = `1200px`; `--blur-sm` = `8px`.
- **Fonts:** Next.js `next/font/google` CSS variables in `tokens.css`; `Poppins` loaded at `400` only (`font-normal`).
- **Header & Footer:** `Header` uses `useSyncExternalStore` (8px threshold, transparent at top, `bg-blue-900/85 backdrop-blur-sm` on scroll, solid when `#mobile-nav` is open). `Footer` uses customized `64/80/96px` logo and `14px` `--code-text` positioning statement.
- **Next.js 16 Cache Components:** `cacheComponents: true` + `partialPrefetching: true` preserve route UI with `<Activity>`; transient UI state (`MobileNav`, `Reveal`) must account for route transitions and re-mounting effects.
- **Security:** `poweredByHeader: false` + baseline HTTP security headers & CSP configured in `next.config.ts`; `seo.ts` guards `NEXT_PUBLIC_SITE_URL` parsing; `Button.tsx` rejects protocol-relative `//` links from internal `<Link>` routing.
- **Testing policy:** Sandbox runs `pnpm lint` + `pnpm exec tsc --noEmit` (no network for Google Fonts in `pnpm build`); run full `pnpm build` locally with network before marking chunks `[x]`.
