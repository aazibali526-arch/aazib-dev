# Graph Report - aazib-dev  (2026-12-09)

## Corpus Check
- 86 files · ~41,850 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 5 file(s) not represented in the graph (top: (none) 2, .example 1, .ico 1)

## Summary
- 470 nodes · 1346 edges · 19 communities (17 shown, 2 thin omitted)
- Extraction: 100% EXTRACTED · 0% INFERRED · 0% AMBIGUOUS · INFERRED: 3 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `ac522304`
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
- layout.tsx
- lib/projects.ts
- TestimonialCarousel.tsx
- serviceDetails.ts
- SectionIntro
- Card.tsx
- SocialLinkIcon.tsx
- Footer.tsx
- ClosingCTA.tsx
- lucide-react
- PageCtaContent
- ServicesMarquee.tsx

## God Nodes (most connected - your core abstractions)
1. `cn()` - 62 edges
2. `SectionIntro()` - 41 edges
3. `Section()` - 40 edges
4. `Button()` - 37 edges
5. `next` - 30 edges
6. `react` - 24 edges
7. `lucide-react` - 20 edges
8. `PageHero()` - 19 edges
9. `PageCta()` - 18 edges
10. `Process()` - 16 edges

## Surprising Connections (you probably didn't know these)
- `ClosingCTA()` --calls--> `Button()`  [EXTRACTED]
  src/components/sections/ClosingCTA.tsx → src/components/ui/Button.tsx
- `FaqListProps` --references--> `FaqCategory`  [EXTRACTED]
  src/components/sections/FaqList.tsx → src/data/content.ts
- `ServiceStackGroup` --references--> `TechItem`  [EXTRACTED]
  src/data/serviceDetails.ts → src/data/content.ts
- `ServiceDetailPage` --references--> `PageCtaContent`  [EXTRACTED]
  src/data/serviceDetails.ts → src/components/sections/PageCta.tsx
- `ServiceDetailPage` --references--> `IntroContent`  [EXTRACTED]
  src/data/serviceDetails.ts → src/data/content.ts

## Import Cycles
- None detected.

## Communities (19 total, 2 thin omitted)

### Community 0 - "package.json"
Cohesion: 0.06
Nodes (47): eslintConfig, dependencies, clsx@^2.1.1, @hookform/resolvers@^7.0.8, lucide-react@^1.77.0, motion@^14.14.0, next@16.4.6, react@19.3.0 (+39 more)

### Community 1 - "compilerOptions"
Cohesion: 0.11
Nodes (18): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+10 more)

### Community 2 - "ContactForm.tsx"
Cohesion: 0.09
Nodes (35): react, ContactResult, sendContact(), singleLine(), ContactForm(), ContactFormProps, stateOf(), ContactFormSectionProps (+27 more)

### Community 3 - "Header.tsx"
Cohesion: 0.10
Nodes (24): contentSecurityPolicy, nextConfig, securityHeaders, next, DesktopNav(), getScrolled(), getServerScrolled(), Header() (+16 more)

### Community 4 - "Button.tsx"
Cohesion: 0.28
Nodes (8): accent, ButtonAsButtonProps, ButtonAsLinkProps, ButtonOwnProps, ButtonProps, ButtonVariant, isInternal(), variants

### Community 5 - "content.ts"
Cohesion: 0.06
Nodes (31): AboutFact, aboutPage, AboutPrinciple, ClosingCtaContent, CodeWindowContent, ContactInfoItem, faqCategories, FaqItem (+23 more)

### Community 6 - "allowBuilds"
Cohesion: 0.50
Nodes (3): allowBuilds, sharp, unrs-resolver

### Community 7 - "layout.tsx"
Cohesion: 0.20
Nodes (9): metadata, RootLayout(), Footer(), FooterGroup(), aldrich, fontVariables, jetBrainsMono, poppins (+1 more)

### Community 8 - "lib/projects.ts"
Cohesion: 0.06
Nodes (55): metadata, PortfolioPage(), CaseStudyPage(), generateMetadata(), generateStaticParams(), sitemap(), staticRoutes, CaseStudyApproach() (+47 more)

### Community 9 - "TestimonialCarousel.tsx"
Cohesion: 0.23
Nodes (11): embla-carousel-react@^8.6.0, embla-carousel-react, Control(), ControlProps, TestimonialCarousel(), TestimonialCarouselProps, Testimonials(), Testimonial (+3 more)

### Community 10 - "serviceDetails.ts"
Cohesion: 0.09
Nodes (28): Home(), FaqListProps, Hero(), HeroProps, Services(), getLogoSource(), ServiceStack(), ServiceStackProps (+20 more)

### Community 11 - "SectionIntro"
Cohesion: 0.09
Nodes (57): AboutPage(), metadata, ContactPage(), metadata, FaqsPage(), metadata, metadata, SchedulePage() (+49 more)

### Community 12 - "Card.tsx"
Cohesion: 0.20
Nodes (8): CardImage, CardLink, CardProps, AboutIntroContent, ServiceItem, services, ServicesSection, servicesSection

### Community 13 - "SocialLinkIcon.tsx"
Cohesion: 0.67
Nodes (3): glyphs, SocialLinkIconProps, SocialNetwork

### Community 14 - "Footer.tsx"
Cohesion: 0.29
Nodes (7): FooterGroupProps, FooterLinks, footerLinks, NavLink, privacyLink, Site, site

### Community 16 - "lucide-react"
Cohesion: 0.16
Nodes (19): lucide-react, CodeWindow(), CodeWindowEditor(), CodeWindowEditorProps, getAutocomplete(), getCodeLocation(), CodeWindowSelection, getTokenTone() (+11 more)

### Community 17 - "PageCtaContent"
Cohesion: 0.50
Nodes (4): PageCtaContent, ContactPage, FaqsPage, ServicesPage

## Knowledge Gaps
- **2 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `next` connect `Header.tsx` to `package.json`, `Button.tsx`, `content.ts`, `layout.tsx`, `lib/projects.ts`, `serviceDetails.ts`, `SectionIntro`, `Card.tsx`, `Footer.tsx`?**
  _High betweenness centrality (0.157) - this node is a cross-community bridge._
- **Should `package.json` be split into smaller, more focused modules?**
  _Cohesion score 0.055272108843537414 - nodes in this community are weakly interconnected._
- **Why does `cn()` connect `SectionIntro` to `ContactForm.tsx`, `Header.tsx`, `Button.tsx`, `layout.tsx`, `lib/projects.ts`, `TestimonialCarousel.tsx`, `serviceDetails.ts`, `Card.tsx`, `SocialLinkIcon.tsx`, `Footer.tsx`, `lucide-react`?**
  _High betweenness centrality (0.098) - this node is a cross-community bridge._
- **Should `compilerOptions` be split into smaller, more focused modules?**
  _Cohesion score 0.10526315789473684 - nodes in this community are weakly interconnected._
- **Why does `lucide-react` connect `lucide-react` to `package.json`, `ContactForm.tsx`, `Header.tsx`, `content.ts`, `lib/projects.ts`, `TestimonialCarousel.tsx`, `serviceDetails.ts`, `SectionIntro`, `Card.tsx`, `Footer.tsx`?**
  _High betweenness centrality (0.075) - this node is a cross-community bridge._
- **Should `ContactForm.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.09178743961352658 - nodes in this community are weakly interconnected._
- **Should `Header.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.10099573257467995 - nodes in this community are weakly interconnected._