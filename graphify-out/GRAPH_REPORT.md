# Graph Report - aazib-dev  (2026-12-09)

## Corpus Check
- 86 files · ~41,850 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 5 file(s) not represented in the graph (top: (none) 2, .example 1, .ico 1)

## Summary
- 470 nodes · 1329 edges · 15 communities
- Extraction: 100% EXTRACTED · 0% INFERRED · 0% AMBIGUOUS · INFERRED: 3 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `1d51060a`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- package.json
- compilerOptions
- ContactForm.tsx
- Header.tsx
- Button
- content.ts
- allowBuilds
- lib/projects.ts
- TestimonialCarousel.tsx
- serviceDetails.ts
- SectionIntro
- CardImage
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
- `ServicesPage()` --calls--> `Process()`  [EXTRACTED]
  src/app/services/page.tsx → src/components/sections/Process.tsx
- `ServicesPage()` --calls--> `ServicesOverview()`  [EXTRACTED]
  src/app/services/page.tsx → src/components/sections/ServicesOverview.tsx
- `FooterGroupProps` --references--> `NavLink`  [EXTRACTED]
  src/components/layout/Footer.tsx → src/data/content.ts
- `Footer()` --calls--> `cn()`  [EXTRACTED]
  src/components/layout/Footer.tsx → src/lib/utils.ts
- `AboutIntro()` --calls--> `Button()`  [EXTRACTED]
  src/components/sections/AboutIntro.tsx → src/components/ui/Button.tsx

## Import Cycles
- None detected.

## Communities (15 total, 0 thin omitted)

### Community 0 - "package.json"
Cohesion: 0.05
Nodes (49): eslintConfig, dependencies, clsx@^2.1.1, embla-carousel-react@^8.6.0, @hookform/resolvers@^7.0.8, lucide-react@^1.77.0, motion@^14.14.0, next@16.4.6 (+41 more)

### Community 1 - "compilerOptions"
Cohesion: 0.11
Nodes (18): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+10 more)

### Community 2 - "ContactForm.tsx"
Cohesion: 0.11
Nodes (33): react, ContactResult, sendContact(), singleLine(), ContactForm(), ContactFormProps, stateOf(), ContactFormSectionProps (+25 more)

### Community 3 - "Header.tsx"
Cohesion: 0.09
Nodes (29): metadata, RootLayout(), DesktopNav(), Footer(), FooterGroup(), getScrolled(), getServerScrolled(), Header() (+21 more)

### Community 4 - "Button"
Cohesion: 0.16
Nodes (15): ClosingCTA(), ContactInfo(), accent, Button(), ButtonAsButtonProps, ButtonAsLinkProps, ButtonOwnProps, ButtonProps (+7 more)

### Community 5 - "content.ts"
Cohesion: 0.06
Nodes (34): AboutFact, aboutPage, AboutPrinciple, ClosingCtaContent, CodeWindowContent, ContactInfoItem, FaqItem, FieldContent (+26 more)

### Community 6 - "allowBuilds"
Cohesion: 0.50
Nodes (3): allowBuilds, sharp, unrs-resolver

### Community 8 - "lib/projects.ts"
Cohesion: 0.06
Nodes (56): metadata, PortfolioPage(), CaseStudyPage(), generateMetadata(), generateStaticParams(), sitemap(), staticRoutes, CaseStudyApproach() (+48 more)

### Community 9 - "TestimonialCarousel.tsx"
Cohesion: 0.29
Nodes (9): Control(), ControlProps, TestimonialCarousel(), TestimonialCarouselProps, Testimonials(), Testimonial, testimonials, TestimonialsSection (+1 more)

### Community 10 - "serviceDetails.ts"
Cohesion: 0.08
Nodes (33): FaqsPage(), metadata, generateMetadata(), ServiceDetailPage(), ServicePageProps, FaqList(), FaqListProps, HeroProps (+25 more)

### Community 11 - "SectionIntro"
Cohesion: 0.11
Nodes (35): AboutPage(), metadata, AboutIntro(), AboutPrinciples(), AboutSkills(), Industries(), MapEmbed(), Process() (+27 more)

### Community 12 - "CardImage"
Cohesion: 0.67
Nodes (3): CardImage, AboutIntroContent, ServiceItem

### Community 14 - "Footer.tsx"
Cohesion: 0.20
Nodes (10): FooterGroupProps, PageCtaContent, FaqsPage, FooterLinks, footerLinks, NavLink, privacyLink, ServicesPage (+2 more)

### Community 16 - "lucide-react"
Cohesion: 0.16
Nodes (19): lucide-react, CodeWindow(), CodeWindowEditor(), CodeWindowEditorProps, getAutocomplete(), getCodeLocation(), CodeWindowSelection, getTokenTone() (+11 more)

### Community 18 - "next"
Cohesion: 0.10
Nodes (25): contentSecurityPolicy, nextConfig, securityHeaders, next, ContactPage(), metadata, Home(), metadata (+17 more)

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `next` connect `next` to `package.json`, `Header.tsx`, `Button`, `content.ts`, `lib/projects.ts`, `serviceDetails.ts`, `SectionIntro`, `Footer.tsx`?**
  _High betweenness centrality (0.165) - this node is a cross-community bridge._
- **Should `package.json` be split into smaller, more focused modules?**
  _Cohesion score 0.05333333333333334 - nodes in this community are weakly interconnected._
- **Why does `cn()` connect `ContactForm.tsx` to `Header.tsx`, `Button`, `lib/projects.ts`, `TestimonialCarousel.tsx`, `serviceDetails.ts`, `SectionIntro`, `Footer.tsx`, `lucide-react`?**
  _High betweenness centrality (0.090) - this node is a cross-community bridge._
- **Should `compilerOptions` be split into smaller, more focused modules?**
  _Cohesion score 0.10526315789473684 - nodes in this community are weakly interconnected._
- **Why does `lucide-react` connect `lucide-react` to `package.json`, `ContactForm.tsx`, `Header.tsx`, `Button`, `content.ts`, `lib/projects.ts`, `TestimonialCarousel.tsx`, `serviceDetails.ts`, `SectionIntro`, `Footer.tsx`?**
  _High betweenness centrality (0.076) - this node is a cross-community bridge._
- **Should `ContactForm.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.11074197120708748 - nodes in this community are weakly interconnected._
- **Should `Header.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.08527131782945736 - nodes in this community are weakly interconnected._