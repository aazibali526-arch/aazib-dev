# Graph Report - aazib-dev  (2026-12-13)

## Corpus Check
- 99 files · ~53,030 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 5 file(s) not represented in the graph (top: (none) 2, .example 1, .ico 1)

## Summary
- 499 nodes · 1428 edges · 19 communities (18 shown, 1 thin omitted)
- Extraction: 100% EXTRACTED · 0% INFERRED · 0% AMBIGUOUS · INFERRED: 3 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `d8106a09`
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
- ProjectCard.tsx
- privacy/page.tsx
- schedule/page.tsx
- lucide-react
- Testimonials.tsx
- CardImage
- TechCarousel.tsx
- Footer.tsx
- SocialLinkIcon.tsx
- lucide-react
- PageCtaContent
- next

## God Nodes (most connected - your core abstractions)
1. `cn()` - 66 edges
2. `SectionIntro()` - 41 edges
3. `Section()` - 40 edges
4. `Button()` - 35 edges
5. `next` - 32 edges
6. `react` - 27 edges
7. `lucide-react` - 24 edges
8. `PageHero()` - 19 edges
9. `Process()` - 16 edges
10. `compilerOptions` - 16 edges

## Surprising Connections (you probably didn't know these)
- `ClosingCTA()` --calls--> `Button()`  [EXTRACTED]
  src/components/sections/ClosingCTA.tsx → src/components/ui/Button.tsx
- `HeroProps` --inherits--> `HeroContent`  [EXTRACTED]
  src/components/sections/Hero.tsx → src/data/content.ts
- `PrivacyPage()` --calls--> `Eyebrow()`  [EXTRACTED]
  src/app/privacy/page.tsx → src/components/ui/Eyebrow.tsx
- `sitemap()` --calls--> `caseStudySlugs()`  [EXTRACTED]
  src/app/sitemap.ts → src/lib/projects.ts
- `InspectedEntry` --references--> `StackItem`  [EXTRACTED]
  src/components/sections/AboutSkills.tsx → src/data/techStack.ts

## Import Cycles
- None detected.

## Communities (19 total, 1 thin omitted)

### Community 0 - "package.json"
Cohesion: 0.05
Nodes (48): eslintConfig, dependencies, clsx@^2.1.1, embla-carousel-react@^8.6.0, @hookform/resolvers@^7.0.8, lucide-react@^1.77.0, motion@^14.14.0, next@16.4.6 (+40 more)

### Community 1 - "compilerOptions"
Cohesion: 0.11
Nodes (18): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+10 more)

### Community 2 - "ContactForm.tsx"
Cohesion: 0.13
Nodes (26): ContactResult, sendContact(), singleLine(), ContactForm(), ContactFormProps, stateOf(), ContactFormSectionProps, Field() (+18 more)

### Community 3 - "Header.tsx"
Cohesion: 0.06
Nodes (40): contentSecurityPolicy, nextConfig, securityHeaders, next, react, metadata, DesktopNav(), getScrolled() (+32 more)

### Community 5 - "content.ts"
Cohesion: 0.06
Nodes (33): AboutFact, aboutPage, AboutPrinciple, ClosingCtaContent, CodeWindowContent, ContactInfoContent, ContactInfoItem, faqCategories (+25 more)

### Community 6 - "allowBuilds"
Cohesion: 0.50
Nodes (3): allowBuilds, sharp, unrs-resolver

### Community 7 - "ProjectCard.tsx"
Cohesion: 0.05
Nodes (68): lucide-react, metadata, PortfolioPage(), CaseStudyPage(), generateMetadata(), generateStaticParams(), sitemap(), staticRoutes (+60 more)

### Community 8 - "privacy/page.tsx"
Cohesion: 0.33
Nodes (6): metadata, PolicySection(), PrivacyPage(), PrivacyPage, privacyPage, PrivacySection

### Community 9 - "schedule/page.tsx"
Cohesion: 0.50
Nodes (3): metadata, SchedulePage, schedulePage

### Community 10 - "lucide-react"
Cohesion: 0.07
Nodes (45): motion, BlueprintCell(), easeSmooth, getTileGridLayout(), InspectedEntry, TechTile(), FaqListProps, AiWireframe() (+37 more)

### Community 11 - "Testimonials.tsx"
Cohesion: 0.50
Nodes (3): testimonials, TestimonialsSection, testimonialsSection

### Community 12 - "CardImage"
Cohesion: 0.67
Nodes (3): CardImage, AboutIntroContent, ServiceItem

### Community 13 - "TechCarousel.tsx"
Cohesion: 0.40
Nodes (5): getLogoSource(), TechMark(), TechItem, TechSection, techSection

### Community 14 - "Footer.tsx"
Cohesion: 0.21
Nodes (11): RootLayout(), Footer(), FooterGroup(), FooterGroupProps, SocialLinkIcon(), FooterLinks, footerLinks, NavLink (+3 more)

### Community 15 - "SocialLinkIcon.tsx"
Cohesion: 0.50
Nodes (4): glyphs, SocialLinkIconProps, tones, SocialNetwork

### Community 16 - "lucide-react"
Cohesion: 0.12
Nodes (24): Home(), CodeWindow(), CodeWindowEditor(), CodeWindowEditorProps, getAutocomplete(), getCodeLocation(), CodeWindowSelection, getTokenTone() (+16 more)

### Community 17 - "PageCtaContent"
Cohesion: 0.50
Nodes (4): PageCtaContent, ContactPage, FaqsPage, ServicesPage

### Community 18 - "next"
Cohesion: 0.08
Nodes (52): AboutPage(), metadata, ContactPage(), metadata, FaqsPage(), metadata, SchedulePage(), metadata (+44 more)

## Knowledge Gaps
- **1 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `next` connect `Header.tsx` to `package.json`, `content.ts`, `ProjectCard.tsx`, `privacy/page.tsx`, `schedule/page.tsx`, `lucide-react`, `TechCarousel.tsx`, `Footer.tsx`, `next`?**
  _High betweenness centrality (0.149) - this node is a cross-community bridge._
- **Should `package.json` be split into smaller, more focused modules?**
  _Cohesion score 0.053877551020408164 - nodes in this community are weakly interconnected._
- **Why does `cn()` connect `lucide-react` to `ContactForm.tsx`, `Header.tsx`, `ProjectCard.tsx`, `Footer.tsx`, `SocialLinkIcon.tsx`, `lucide-react`, `next`?**
  _High betweenness centrality (0.110) - this node is a cross-community bridge._
- **Should `compilerOptions` be split into smaller, more focused modules?**
  _Cohesion score 0.10526315789473684 - nodes in this community are weakly interconnected._
- **Why does `lucide-react` connect `ProjectCard.tsx` to `package.json`, `ContactForm.tsx`, `Header.tsx`, `content.ts`, `lucide-react`, `Footer.tsx`, `lucide-react`, `next`?**
  _High betweenness centrality (0.073) - this node is a cross-community bridge._
- **Should `ContactForm.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.13257575757575757 - nodes in this community are weakly interconnected._
- **Should `Header.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.06110102843315184 - nodes in this community are weakly interconnected._