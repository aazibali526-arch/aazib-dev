# Graph Report - aazib-dev  (2026-11-29)

## Corpus Check
- 68 files · ~29,322 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 5 file(s) not represented in the graph (top: (none) 2, .example 1, .ico 1)

## Summary
- 328 nodes · 741 edges · 17 communities (12 shown, 5 thin omitted)
- Extraction: 100% EXTRACTED · 0% INFERRED · 0% AMBIGUOUS · INFERRED: 3 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `6c4dc184`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- package.json
- compilerOptions
- utils.ts
- MobileNav.tsx
- Button.tsx
- services.ts
- allowBuilds
- TechCarousel.tsx
- faqs/page.tsx
- lucide-react
- app/page.tsx
- Footer.tsx

## God Nodes (most connected - your core abstractions)
1. `cn()` - 43 edges
2. `Button()` - 21 edges
3. `react` - 19 edges
4. `next` - 17 edges
5. `lucide-react` - 17 edges
6. `compilerOptions` - 16 edges
7. `SectionIntro()` - 15 edges
8. `Section()` - 14 edges
9. `NavLink` - 11 edges
10. `IntroContent` - 11 edges

## Surprising Connections (you probably didn't know these)
- `FaqsPage()` --calls--> `Section()`  [EXTRACTED]
  src/app/faqs/page.tsx → src/components/shared/Section.tsx
- `FaqsPage()` --calls--> `SectionIntro()`  [EXTRACTED]
  src/app/faqs/page.tsx → src/components/shared/SectionIntro.tsx
- `FaqList()` --calls--> `IconNode()`  [EXTRACTED]
  src/components/sections/FaqList.tsx → src/components/ui/IconNode.tsx
- `FaqList()` --calls--> `cn()`  [EXTRACTED]
  src/components/sections/FaqList.tsx → src/lib/utils.ts
- `PageCtaContent` --references--> `NavLink`  [EXTRACTED]
  src/components/sections/PageCta.tsx → src/data/nav.ts

## Import Cycles
- None detected.

## Communities (17 total, 5 thin omitted)

### Community 0 - "package.json"
Cohesion: 0.05
Nodes (49): eslintConfig, dependencies, clsx@^2.1.1, embla-carousel-react@^8.6.0, @hookform/resolvers@^7.0.8, lucide-react@^1.77.0, motion@^14.14.0, next@16.4.6 (+41 more)

### Community 1 - "compilerOptions"
Cohesion: 0.11
Nodes (18): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+10 more)

### Community 2 - "utils.ts"
Cohesion: 0.14
Nodes (25): react, chipLimits, layoutClasses(), ProjectCard(), ProjectTitle(), ProjectVisual(), spans, visualSizes (+17 more)

### Community 3 - "MobileNav.tsx"
Cohesion: 0.09
Nodes (24): contentSecurityPolicy, nextConfig, securityHeaders, next, DesktopNav(), getScrolled(), getServerScrolled(), Header() (+16 more)

### Community 4 - "Button.tsx"
Cohesion: 0.28
Nodes (8): accent, ButtonAsButtonProps, ButtonAsLinkProps, ButtonOwnProps, ButtonProps, ButtonVariant, isInternal(), variants

### Community 5 - "services.ts"
Cohesion: 0.09
Nodes (25): Control(), ControlProps, TestimonialCarousel(), TestimonialCarouselProps, cardSurface, industries, industriesSection, Industry (+17 more)

### Community 6 - "allowBuilds"
Cohesion: 0.50
Nodes (3): allowBuilds, sharp, unrs-resolver

### Community 10 - "TechCarousel.tsx"
Cohesion: 0.33
Nodes (7): getLogoSource(), TechMark(), TechCategory, TechHoverMode, TechItem, TechSection, techSection

### Community 11 - "faqs/page.tsx"
Cohesion: 0.16
Nodes (18): FaqsPage(), metadata, FaqList(), FaqListProps, HeroProps, PageCta(), PageCtaContent, PageHero() (+10 more)

### Community 16 - "lucide-react"
Cohesion: 0.16
Nodes (20): lucide-react, CodeWindow(), CodeWindowEditor(), CodeWindowEditorProps, getAutocomplete(), getCodeLocation(), CodeWindowSelection, getTokenTone() (+12 more)

### Community 26 - "app/page.tsx"
Cohesion: 0.15
Nodes (25): Home(), ClosingCTA(), Hero(), Industries(), Process(), ProcessList(), ProcessListProps, Services() (+17 more)

### Community 40 - "Footer.tsx"
Cohesion: 0.08
Nodes (27): metadata, RootLayout(), Footer(), FooterGroup(), FooterGroupProps, CardImage, closingCta, ClosingCtaContent (+19 more)

## Knowledge Gaps
- **5 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `next` connect `MobileNav.tsx` to `package.json`, `utils.ts`, `Button.tsx`, `Footer.tsx`, `TechCarousel.tsx`, `faqs/page.tsx`, `app/page.tsx`?**
  _High betweenness centrality (0.158) - this node is a cross-community bridge._
- **Should `package.json` be split into smaller, more focused modules?**
  _Cohesion score 0.05333333333333334 - nodes in this community are weakly interconnected._
- **Why does `react` connect `utils.ts` to `package.json`, `MobileNav.tsx`, `Button.tsx`, `services.ts`, `TechCarousel.tsx`, `faqs/page.tsx`, `lucide-react`, `app/page.tsx`?**
  _High betweenness centrality (0.142) - this node is a cross-community bridge._
- **Should `compilerOptions` be split into smaller, more focused modules?**
  _Cohesion score 0.10526315789473684 - nodes in this community are weakly interconnected._
- **Why does `cn()` connect `utils.ts` to `MobileNav.tsx`, `Button.tsx`, `services.ts`, `Footer.tsx`, `faqs/page.tsx`, `lucide-react`, `app/page.tsx`?**
  _High betweenness centrality (0.141) - this node is a cross-community bridge._
- **Should `utils.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.13911290322580644 - nodes in this community are weakly interconnected._
- **Should `MobileNav.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.09358974358974359 - nodes in this community are weakly interconnected._