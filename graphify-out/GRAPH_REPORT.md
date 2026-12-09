# Graph Report - aazib-dev  (2026-12-09)

## Corpus Check
- 86 files · ~41,850 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 5 file(s) not represented in the graph (top: (none) 2, .example 1, .ico 1)

## Summary
- 468 nodes · 1336 edges · 17 communities (16 shown, 1 thin omitted)
- Extraction: 100% EXTRACTED · 0% INFERRED · 0% AMBIGUOUS · INFERRED: 3 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `e2652dc9`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- package.json
- compilerOptions
- ContactForm.tsx
- Header.tsx
- ClosingCTA.tsx
- content.ts
- allowBuilds
- TechCarousel.tsx
- lib/projects.ts
- TestimonialCarousel.tsx
- serviceDetails.ts
- SectionIntro
- CardImage
- PageCtaContent
- Footer.tsx
- lucide-react
- next

## God Nodes (most connected - your core abstractions)
1. `cn()` - 56 edges
2. `SectionIntro()` - 41 edges
3. `Section()` - 40 edges
4. `Button()` - 35 edges
5. `next` - 30 edges
6. `react` - 24 edges
7. `lucide-react` - 20 edges
8. `PageHero()` - 19 edges
9. `Process()` - 16 edges
10. `compilerOptions` - 16 edges

## Surprising Connections (you probably didn't know these)
- `ClosingCTA()` --calls--> `Button()`  [EXTRACTED]
  src/components/sections/ClosingCTA.tsx → src/components/ui/Button.tsx
- `AboutPage()` --calls--> `AboutIntro()`  [EXTRACTED]
  src/app/about/page.tsx → src/components/sections/AboutIntro.tsx
- `AboutPage()` --calls--> `AboutPrinciples()`  [EXTRACTED]
  src/app/about/page.tsx → src/components/sections/AboutPrinciples.tsx
- `AboutPage()` --calls--> `AboutSkills()`  [EXTRACTED]
  src/app/about/page.tsx → src/components/sections/AboutSkills.tsx
- `ContactPage()` --calls--> `ContactFormSection()`  [EXTRACTED]
  src/app/contact/page.tsx → src/components/sections/ContactFormSection.tsx

## Import Cycles
- None detected.

## Communities (17 total, 1 thin omitted)

### Community 0 - "package.json"
Cohesion: 0.06
Nodes (47): eslintConfig, dependencies, clsx@^2.1.1, @hookform/resolvers@^7.0.8, lucide-react@^1.77.0, motion@^14.14.0, next@16.4.6, react@19.3.0 (+39 more)

### Community 1 - "compilerOptions"
Cohesion: 0.11
Nodes (18): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+10 more)

### Community 2 - "ContactForm.tsx"
Cohesion: 0.09
Nodes (40): lucide-react, react, ContactResult, sendContact(), singleLine(), ContactForm(), ContactFormProps, stateOf() (+32 more)

### Community 3 - "Header.tsx"
Cohesion: 0.09
Nodes (29): metadata, RootLayout(), DesktopNav(), Footer(), FooterGroup(), getScrolled(), getServerScrolled(), Header() (+21 more)

### Community 5 - "content.ts"
Cohesion: 0.06
Nodes (35): AboutFact, aboutPage, AboutPrinciple, ClosingCtaContent, CodeWindowContent, ContactInfoContent, ContactInfoItem, faqCategories (+27 more)

### Community 6 - "allowBuilds"
Cohesion: 0.50
Nodes (3): allowBuilds, sharp, unrs-resolver

### Community 7 - "TechCarousel.tsx"
Cohesion: 0.47
Nodes (5): getLogoSource(), TechCarousel(), TechMark(), TechSection, techSection

### Community 8 - "lib/projects.ts"
Cohesion: 0.06
Nodes (59): CaseStudyPage(), generateMetadata(), generateStaticParams(), sitemap(), staticRoutes, CaseStudyApproach(), ResultList(), CaseStudyOverview() (+51 more)

### Community 9 - "TestimonialCarousel.tsx"
Cohesion: 0.31
Nodes (8): embla-carousel-react@^8.6.0, embla-carousel-react, Control(), ControlProps, TestimonialCarousel(), TestimonialCarouselProps, Testimonial, TestimonialsSection

### Community 10 - "serviceDetails.ts"
Cohesion: 0.15
Nodes (13): FaqListProps, FaqCategory, TechItem, aiLlmSolutions, allTech, mobileAppDevelopment, ServiceCapability, ServiceDetailPage (+5 more)

### Community 11 - "SectionIntro"
Cohesion: 0.12
Nodes (37): Home(), AboutIntro(), AboutPrinciples(), AboutSkills(), CaseStudyMore(), ContactFormSection(), Hero(), Industries() (+29 more)

### Community 12 - "CardImage"
Cohesion: 0.67
Nodes (3): CardImage, AboutIntroContent, ServiceItem

### Community 13 - "PageCtaContent"
Cohesion: 0.50
Nodes (4): PageCtaContent, ContactPage, FaqsPage, ServicesPage

### Community 14 - "Footer.tsx"
Cohesion: 0.29
Nodes (7): FooterGroupProps, FooterLinks, footerLinks, NavLink, privacyLink, Site, site

### Community 16 - "lucide-react"
Cohesion: 0.17
Nodes (18): CodeWindow(), CodeWindowEditor(), CodeWindowEditorProps, getAutocomplete(), getCodeLocation(), CodeWindowSelection, getTokenTone(), renderCodeLine() (+10 more)

### Community 18 - "next"
Cohesion: 0.07
Nodes (43): contentSecurityPolicy, nextConfig, securityHeaders, next, AboutPage(), metadata, ContactPage(), metadata (+35 more)

## Knowledge Gaps
- **1 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `next` connect `next` to `package.json`, `Header.tsx`, `content.ts`, `TechCarousel.tsx`, `lib/projects.ts`, `SectionIntro`, `Footer.tsx`?**
  _High betweenness centrality (0.160) - this node is a cross-community bridge._
- **Should `package.json` be split into smaller, more focused modules?**
  _Cohesion score 0.055272108843537414 - nodes in this community are weakly interconnected._
- **Why does `cn()` connect `ContactForm.tsx` to `Header.tsx`, `lib/projects.ts`, `TestimonialCarousel.tsx`, `SectionIntro`, `Footer.tsx`, `lucide-react`, `next`?**
  _High betweenness centrality (0.090) - this node is a cross-community bridge._
- **Should `compilerOptions` be split into smaller, more focused modules?**
  _Cohesion score 0.10526315789473684 - nodes in this community are weakly interconnected._
- **Why does `lucide-react` connect `ContactForm.tsx` to `package.json`, `Header.tsx`, `content.ts`, `lib/projects.ts`, `TestimonialCarousel.tsx`, `serviceDetails.ts`, `SectionIntro`, `Footer.tsx`, `lucide-react`?**
  _High betweenness centrality (0.071) - this node is a cross-community bridge._
- **Should `ContactForm.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.08888888888888889 - nodes in this community are weakly interconnected._
- **Should `Header.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.08527131782945736 - nodes in this community are weakly interconnected._