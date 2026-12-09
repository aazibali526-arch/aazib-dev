# Graph Report - aazib-dev  (2026-12-08)

## Corpus Check
- 83 files · ~41,760 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 5 file(s) not represented in the graph (top: (none) 2, .example 1, .ico 1)

## Summary
- 462 nodes · 1322 edges · 18 communities (16 shown, 2 thin omitted)
- Extraction: 100% EXTRACTED · 0% INFERRED · 0% AMBIGUOUS · INFERRED: 3 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `f6fd004b`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- package.json
- compilerOptions
- ContactForm.tsx
- Header.tsx
- Button.tsx
- content.ts
- allowBuilds
- cn
- lib/projects.ts
- TestimonialCarousel.tsx
- serviceDetails.ts
- SectionIntro
- Footer.tsx
- SocialLinkIcon.tsx
- ClosingCTA.tsx
- lucide-react
- layout.tsx

## God Nodes (most connected - your core abstractions)
1. `cn()` - 62 edges
2. `SectionIntro()` - 41 edges
3. `Section()` - 40 edges
4. `Button()` - 37 edges
5. `next` - 29 edges
6. `react` - 24 edges
7. `lucide-react` - 20 edges
8. `PageHero()` - 17 edges
9. `PageCta()` - 16 edges
10. `Process()` - 16 edges

## Surprising Connections (you probably didn't know these)
- `ClosingCTA()` --calls--> `Button()`  [EXTRACTED]
  src/components/sections/ClosingCTA.tsx → src/components/ui/Button.tsx
- `Home()` --calls--> `CodeWindow()`  [EXTRACTED]
  src/app/page.tsx → src/components/sections/CodeWindow.tsx
- `Home()` --calls--> `TechCarousel()`  [EXTRACTED]
  src/app/page.tsx → src/components/sections/TechCarousel.tsx
- `generateStaticParams()` --calls--> `caseStudySlugs()`  [EXTRACTED]
  src/app/portfolio/[slug]/page.tsx → src/lib/projects.ts
- `CaseStudyPage()` --calls--> `CaseStudyMore()`  [EXTRACTED]
  src/app/portfolio/[slug]/page.tsx → src/components/sections/CaseStudyMore.tsx

## Import Cycles
- None detected.

## Communities (18 total, 2 thin omitted)

### Community 0 - "package.json"
Cohesion: 0.05
Nodes (49): eslintConfig, dependencies, clsx@^2.1.1, embla-carousel-react@^8.6.0, @hookform/resolvers@^7.0.8, lucide-react@^1.77.0, motion@^14.14.0, next@16.4.6 (+41 more)

### Community 1 - "compilerOptions"
Cohesion: 0.11
Nodes (18): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+10 more)

### Community 2 - "ContactForm.tsx"
Cohesion: 0.11
Nodes (30): react, ContactResult, sendContact(), singleLine(), ContactForm(), ContactFormProps, stateOf(), ContactFormSectionProps (+22 more)

### Community 3 - "Header.tsx"
Cohesion: 0.10
Nodes (24): contentSecurityPolicy, nextConfig, securityHeaders, next, DesktopNav(), getScrolled(), getServerScrolled(), Header() (+16 more)

### Community 4 - "Button.tsx"
Cohesion: 0.28
Nodes (8): accent, ButtonAsButtonProps, ButtonAsLinkProps, ButtonOwnProps, ButtonProps, ButtonVariant, isInternal(), variants

### Community 5 - "content.ts"
Cohesion: 0.07
Nodes (31): CardImage, AboutFact, AboutIntroContent, aboutPage, AboutPrinciple, ClosingCtaContent, CodeWindowContent, ContactInfoContent (+23 more)

### Community 6 - "allowBuilds"
Cohesion: 0.50
Nodes (3): allowBuilds, sharp, unrs-resolver

### Community 7 - "cn"
Cohesion: 0.09
Nodes (39): CaseStudyPage(), generateMetadata(), CaseStudyApproach(), ResultList(), CaseStudyOverview(), chipLimits, layoutClasses(), ProjectCard() (+31 more)

### Community 8 - "lib/projects.ts"
Cohesion: 0.08
Nodes (31): generateStaticParams(), sitemap(), staticRoutes, PortfolioGroups(), PortfolioGroup, PortfolioPage, portfolioPage, ApproachStep (+23 more)

### Community 9 - "TestimonialCarousel.tsx"
Cohesion: 0.31
Nodes (8): Control(), ControlProps, TestimonialCarousel(), TestimonialCarouselProps, Testimonial, testimonials, TestimonialsSection, testimonialsSection

### Community 10 - "serviceDetails.ts"
Cohesion: 0.08
Nodes (35): generateMetadata(), ServiceDetailPage(), ServicePageProps, FaqList(), FaqListProps, HeroProps, PageCtaContent, getLogoSource() (+27 more)

### Community 11 - "SectionIntro"
Cohesion: 0.10
Nodes (48): AboutPage(), metadata, ContactPage(), metadata, FaqsPage(), metadata, Home(), metadata (+40 more)

### Community 12 - "Footer.tsx"
Cohesion: 0.29
Nodes (7): FooterGroupProps, FooterLinks, footerLinks, NavLink, privacyLink, Site, site

### Community 13 - "SocialLinkIcon.tsx"
Cohesion: 0.67
Nodes (3): glyphs, SocialLinkIconProps, SocialNetwork

### Community 16 - "lucide-react"
Cohesion: 0.13
Nodes (21): lucide-react, CodeWindow(), CodeWindowEditor(), CodeWindowEditorProps, getAutocomplete(), getCodeLocation(), CodeWindowSelection, getTokenTone() (+13 more)

### Community 26 - "layout.tsx"
Cohesion: 0.20
Nodes (9): metadata, RootLayout(), Footer(), FooterGroup(), aldrich, fontVariables, jetBrainsMono, poppins (+1 more)

## Knowledge Gaps
- **2 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `next` connect `Header.tsx` to `package.json`, `Button.tsx`, `content.ts`, `cn`, `lib/projects.ts`, `serviceDetails.ts`, `SectionIntro`, `Footer.tsx`, `layout.tsx`?**
  _High betweenness centrality (0.152) - this node is a cross-community bridge._
- **Should `package.json` be split into smaller, more focused modules?**
  _Cohesion score 0.05333333333333334 - nodes in this community are weakly interconnected._
- **Why does `cn()` connect `cn` to `ContactForm.tsx`, `Header.tsx`, `Button.tsx`, `TestimonialCarousel.tsx`, `serviceDetails.ts`, `SectionIntro`, `Footer.tsx`, `SocialLinkIcon.tsx`, `lucide-react`, `layout.tsx`?**
  _High betweenness centrality (0.097) - this node is a cross-community bridge._
- **Should `compilerOptions` be split into smaller, more focused modules?**
  _Cohesion score 0.10526315789473684 - nodes in this community are weakly interconnected._
- **Why does `lucide-react` connect `lucide-react` to `package.json`, `ContactForm.tsx`, `Header.tsx`, `content.ts`, `cn`, `lib/projects.ts`, `TestimonialCarousel.tsx`, `serviceDetails.ts`, `Footer.tsx`?**
  _High betweenness centrality (0.081) - this node is a cross-community bridge._
- **Should `ContactForm.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.11336032388663968 - nodes in this community are weakly interconnected._
- **Should `Header.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.10099573257467995 - nodes in this community are weakly interconnected._