# Graph Report - aazib-dev  (2026-12-09)

## Corpus Check
- 85 files · ~41,867 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 5 file(s) not represented in the graph (top: (none) 2, .example 1, .ico 1)

## Summary
- 467 nodes · 1344 edges · 18 communities
- Extraction: 100% EXTRACTED · 0% INFERRED · 0% AMBIGUOUS · INFERRED: 3 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `a095be40`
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
- app/page.tsx
- lib/projects.ts
- TestimonialCarousel.tsx
- serviceDetails.ts
- SectionIntro
- ContactFormSection.tsx
- SocialLinkIcon.tsx
- TechCarousel.tsx
- next.config.ts
- lucide-react
- PageCtaContent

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
- `PortfolioPage()` --calls--> `PortfolioGroups()`  [EXTRACTED]
  src/app/portfolio/page.tsx → src/components/sections/PortfolioGroups.tsx
- `layoutClasses()` --calls--> `cn()`  [EXTRACTED]
  src/components/sections/ProjectCard.tsx → src/lib/utils.ts
- `ProjectVisual()` --calls--> `cn()`  [EXTRACTED]
  src/components/sections/ProjectCard.tsx → src/lib/utils.ts
- `ProjectCard()` --calls--> `Chip()`  [EXTRACTED]
  src/components/sections/ProjectCard.tsx → src/components/ui/Chip.tsx

## Import Cycles
- None detected.

## Communities (18 total, 0 thin omitted)

### Community 0 - "package.json"
Cohesion: 0.05
Nodes (49): eslintConfig, dependencies, clsx@^2.1.1, embla-carousel-react@^8.6.0, @hookform/resolvers@^7.0.8, lucide-react@^1.77.0, motion@^14.14.0, next@16.4.6 (+41 more)

### Community 1 - "compilerOptions"
Cohesion: 0.11
Nodes (18): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+10 more)

### Community 2 - "ContactForm.tsx"
Cohesion: 0.13
Nodes (27): react, ContactResult, sendContact(), singleLine(), ContactForm(), ContactFormProps, stateOf(), Field() (+19 more)

### Community 3 - "Header.tsx"
Cohesion: 0.07
Nodes (35): metadata, RootLayout(), DesktopNav(), Footer(), FooterGroup(), FooterGroupProps, getScrolled(), getServerScrolled() (+27 more)

### Community 4 - "Button.tsx"
Cohesion: 0.14
Nodes (12): ClosingCTA(), accent, ButtonAsButtonProps, ButtonAsLinkProps, ButtonOwnProps, ButtonProps, ButtonVariant, isInternal() (+4 more)

### Community 5 - "content.ts"
Cohesion: 0.06
Nodes (34): CardImage, AboutFact, AboutIntroContent, AboutPrinciple, ClosingCtaContent, CodeWindowContent, ContactInfoContent, ContactInfoItem (+26 more)

### Community 6 - "allowBuilds"
Cohesion: 0.50
Nodes (3): allowBuilds, sharp, unrs-resolver

### Community 7 - "app/page.tsx"
Cohesion: 0.22
Nodes (10): Home(), Hero(), HeroProps, Industries(), Services(), Work(), HeroContent, homeHero (+2 more)

### Community 8 - "lib/projects.ts"
Cohesion: 0.06
Nodes (57): lucide-react, next, CaseStudyPage(), generateMetadata(), generateStaticParams(), sitemap(), staticRoutes, CaseStudyApproach() (+49 more)

### Community 9 - "TestimonialCarousel.tsx"
Cohesion: 0.29
Nodes (9): Control(), ControlProps, TestimonialCarousel(), TestimonialCarouselProps, Testimonials(), Testimonial, testimonials, TestimonialsSection (+1 more)

### Community 10 - "serviceDetails.ts"
Cohesion: 0.12
Nodes (19): FaqListProps, getLogoSource(), ServiceStack(), ServiceStackProps, StackTile(), FaqCategory, Site, site (+11 more)

### Community 11 - "SectionIntro"
Cohesion: 0.10
Nodes (52): AboutPage(), metadata, ContactPage(), metadata, FaqsPage(), metadata, metadata, PortfolioPage() (+44 more)

### Community 12 - "ContactFormSection.tsx"
Cohesion: 0.18
Nodes (11): metadata, SchedulePage(), ContactFormSection(), ContactFormSectionProps, ProcessProps, ServicesOverviewProps, IntroContent, ProcessStep (+3 more)

### Community 13 - "SocialLinkIcon.tsx"
Cohesion: 0.67
Nodes (3): glyphs, SocialLinkIconProps, SocialNetwork

### Community 14 - "TechCarousel.tsx"
Cohesion: 0.47
Nodes (5): getLogoSource(), TechCarousel(), TechMark(), TechSection, techSection

### Community 15 - "next.config.ts"
Cohesion: 0.50
Nodes (3): contentSecurityPolicy, nextConfig, securityHeaders

### Community 16 - "lucide-react"
Cohesion: 0.17
Nodes (18): CodeWindow(), CodeWindowEditor(), CodeWindowEditorProps, getAutocomplete(), getCodeLocation(), CodeWindowSelection, getTokenTone(), renderCodeLine() (+10 more)

### Community 17 - "PageCtaContent"
Cohesion: 0.50
Nodes (4): PageCtaContent, FaqsPage, ServicesPage, PortfolioPage

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `next` connect `lib/projects.ts` to `package.json`, `Header.tsx`, `Button.tsx`, `content.ts`, `serviceDetails.ts`, `SectionIntro`, `ContactFormSection.tsx`, `TechCarousel.tsx`, `next.config.ts`?**
  _High betweenness centrality (0.159) - this node is a cross-community bridge._
- **Should `package.json` be split into smaller, more focused modules?**
  _Cohesion score 0.05333333333333334 - nodes in this community are weakly interconnected._
- **Why does `cn()` connect `SectionIntro` to `ContactForm.tsx`, `Header.tsx`, `Button.tsx`, `lib/projects.ts`, `TestimonialCarousel.tsx`, `serviceDetails.ts`, `SocialLinkIcon.tsx`, `lucide-react`?**
  _High betweenness centrality (0.100) - this node is a cross-community bridge._
- **Should `compilerOptions` be split into smaller, more focused modules?**
  _Cohesion score 0.10526315789473684 - nodes in this community are weakly interconnected._
- **Why does `lucide-react` connect `lib/projects.ts` to `package.json`, `ContactForm.tsx`, `Header.tsx`, `Button.tsx`, `content.ts`, `TestimonialCarousel.tsx`, `serviceDetails.ts`, `SectionIntro`, `lucide-react`?**
  _High betweenness centrality (0.076) - this node is a cross-community bridge._
- **Should `ContactForm.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.13368983957219252 - nodes in this community are weakly interconnected._
- **Should `Header.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.07102040816326531 - nodes in this community are weakly interconnected._