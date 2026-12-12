# Graph Report - aazib-dev  (2026-12-11)

## Corpus Check
- 89 files · ~48,295 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 5 file(s) not represented in the graph (top: (none) 2, .example 1, .ico 1)

## Summary
- 492 nodes · 1414 edges · 18 communities (17 shown, 1 thin omitted)
- Extraction: 100% EXTRACTED · 0% INFERRED · 0% AMBIGUOUS · INFERRED: 3 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `fed69e26`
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
- ServicesMarquee.tsx
- Button.tsx
- lucide-react
- SectionIntro
- CardImage
- TechCarousel.tsx
- Footer.tsx
- SocialLinkIcon.tsx
- lucide-react
- next

## God Nodes (most connected - your core abstractions)
1. `cn()` - 66 edges
2. `SectionIntro()` - 41 edges
3. `Section()` - 40 edges
4. `Button()` - 35 edges
5. `next` - 31 edges
6. `react` - 27 edges
7. `lucide-react` - 24 edges
8. `PageHero()` - 19 edges
9. `Process()` - 16 edges
10. `compilerOptions` - 16 edges

## Surprising Connections (you probably didn't know these)
- `ClosingCTA()` --calls--> `Button()`  [EXTRACTED]
  src/components/sections/ClosingCTA.tsx → src/components/ui/Button.tsx
- `ServicesPage()` --calls--> `ServicesMarquee()`  [EXTRACTED]
  src/app/services/page.tsx → src/components/sections/ServicesMarquee.tsx
- `ServicesPage()` --calls--> `ServicesOverview()`  [EXTRACTED]
  src/app/services/page.tsx → src/components/sections/ServicesOverview.tsx
- `FooterGroupProps` --references--> `NavLink`  [EXTRACTED]
  src/components/layout/Footer.tsx → src/data/content.ts
- `Footer()` --calls--> `cn()`  [EXTRACTED]
  src/components/layout/Footer.tsx → src/lib/utils.ts

## Import Cycles
- None detected.

## Communities (18 total, 1 thin omitted)

### Community 0 - "package.json"
Cohesion: 0.05
Nodes (48): eslintConfig, dependencies, clsx@^2.1.1, embla-carousel-react@^8.6.0, @hookform/resolvers@^7.0.8, lucide-react@^1.77.0, motion@^14.14.0, next@16.4.6 (+40 more)

### Community 1 - "compilerOptions"
Cohesion: 0.11
Nodes (18): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+10 more)

### Community 2 - "ContactForm.tsx"
Cohesion: 0.14
Nodes (26): react, ContactResult, sendContact(), singleLine(), ContactForm(), ContactFormProps, stateOf(), ContactFormSectionProps (+18 more)

### Community 3 - "Header.tsx"
Cohesion: 0.07
Nodes (35): contentSecurityPolicy, nextConfig, securityHeaders, next, metadata, RootLayout(), DesktopNav(), Footer() (+27 more)

### Community 5 - "content.ts"
Cohesion: 0.06
Nodes (33): AboutFact, aboutPage, AboutPrinciple, ClosingCtaContent, CodeWindowContent, ContactInfoContent, ContactInfoItem, faqCategories (+25 more)

### Community 6 - "allowBuilds"
Cohesion: 0.50
Nodes (3): allowBuilds, sharp, unrs-resolver

### Community 7 - "ProjectCard.tsx"
Cohesion: 0.06
Nodes (54): Home(), metadata, CaseStudyPage(), generateMetadata(), generateStaticParams(), sitemap(), staticRoutes, CaseStudyMore() (+46 more)

### Community 8 - "ServicesMarquee.tsx"
Cohesion: 0.26
Nodes (11): AiWireframe(), buildTracks(), DepthArchitectureStack(), easeSmooth, MobileWireframe(), ServicesMarquee(), ServicesMarqueeProps, ServiceTrack (+3 more)

### Community 9 - "Button.tsx"
Cohesion: 0.28
Nodes (8): accent, ButtonAsButtonProps, ButtonAsLinkProps, ButtonOwnProps, ButtonProps, ButtonVariant, isInternal(), variants

### Community 10 - "lucide-react"
Cohesion: 0.09
Nodes (33): lucide-react, motion, AboutSkills(), BlueprintCell(), easeSmooth, getTileGridLayout(), InspectedEntry, TechTile() (+25 more)

### Community 11 - "SectionIntro"
Cohesion: 0.10
Nodes (41): CaseStudyApproach(), ResultList(), CaseStudyOverview(), ContactInfo(), Industries(), MapEmbed(), ServiceCapabilities(), Services() (+33 more)

### Community 12 - "CardImage"
Cohesion: 0.67
Nodes (3): CardImage, AboutIntroContent, ServiceItem

### Community 13 - "TechCarousel.tsx"
Cohesion: 0.40
Nodes (5): getLogoSource(), TechMark(), TechItem, TechSection, techSection

### Community 14 - "Footer.tsx"
Cohesion: 0.20
Nodes (10): FooterGroupProps, PageCtaContent, FaqsPage, FooterLinks, footerLinks, NavLink, privacyLink, ServicesPage (+2 more)

### Community 15 - "SocialLinkIcon.tsx"
Cohesion: 0.50
Nodes (4): glyphs, SocialLinkIconProps, tones, SocialNetwork

### Community 16 - "lucide-react"
Cohesion: 0.17
Nodes (18): CodeWindow(), CodeWindowEditor(), CodeWindowEditorProps, getAutocomplete(), getCodeLocation(), CodeWindowSelection, getTokenTone(), renderCodeLine() (+10 more)

### Community 18 - "next"
Cohesion: 0.08
Nodes (40): AboutPage(), metadata, ContactPage(), metadata, FaqsPage(), metadata, PortfolioPage(), metadata (+32 more)

## Knowledge Gaps
- **1 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `next` connect `Header.tsx` to `package.json`, `content.ts`, `ProjectCard.tsx`, `ServicesMarquee.tsx`, `Button.tsx`, `lucide-react`, `SectionIntro`, `TechCarousel.tsx`, `Footer.tsx`, `next`?**
  _High betweenness centrality (0.147) - this node is a cross-community bridge._
- **Should `package.json` be split into smaller, more focused modules?**
  _Cohesion score 0.053877551020408164 - nodes in this community are weakly interconnected._
- **Why does `cn()` connect `SectionIntro` to `ContactForm.tsx`, `Header.tsx`, `ProjectCard.tsx`, `ServicesMarquee.tsx`, `Button.tsx`, `lucide-react`, `Footer.tsx`, `SocialLinkIcon.tsx`, `lucide-react`, `next`?**
  _High betweenness centrality (0.112) - this node is a cross-community bridge._
- **Should `compilerOptions` be split into smaller, more focused modules?**
  _Cohesion score 0.10526315789473684 - nodes in this community are weakly interconnected._
- **Why does `lucide-react` connect `lucide-react` to `package.json`, `ContactForm.tsx`, `Header.tsx`, `content.ts`, `ProjectCard.tsx`, `ServicesMarquee.tsx`, `SectionIntro`, `Footer.tsx`, `lucide-react`, `next`?**
  _High betweenness centrality (0.073) - this node is a cross-community bridge._
- **Should `ContactForm.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.13903743315508021 - nodes in this community are weakly interconnected._
- **Should `Header.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.06787330316742081 - nodes in this community are weakly interconnected._