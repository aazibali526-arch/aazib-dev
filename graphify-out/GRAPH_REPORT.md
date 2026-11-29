# Graph Report - aazib-dev  (2026-11-29)

## Corpus Check
- 61 files · ~25,182 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 5 file(s) not represented in the graph (top: (none) 2, .example 1, .ico 1)

## Summary
- 289 nodes · 629 edges · 17 communities (12 shown, 5 thin omitted)
- Extraction: 100% EXTRACTED · 0% INFERRED · 0% AMBIGUOUS · INFERRED: 3 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `247f329a`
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
- lucide-react
- TestimonialCarousel.tsx
- app/page.tsx
- layout.tsx

## God Nodes (most connected - your core abstractions)
1. `cn()` - 35 edges
2. `react` - 18 edges
3. `Button()` - 17 edges
4. `compilerOptions` - 16 edges
5. `next` - 15 edges
6. `SectionIntro()` - 13 edges
7. `lucide-react` - 13 edges
8. `Section()` - 12 edges
9. `NavLink` - 11 edges
10. `Home()` - 10 edges

## Surprising Connections (you probably didn't know these)
- `Home()` --calls--> `CodeWindow()`  [EXTRACTED]
  src/app/page.tsx → src/components/sections/CodeWindow.tsx
- `Process()` --calls--> `Reveal()`  [EXTRACTED]
  src/components/sections/Process.tsx → src/components/shared/Reveal.tsx
- `TestimonialCarousel()` --calls--> `cn()`  [EXTRACTED]
  src/components/sections/TestimonialCarousel.tsx → src/lib/utils.ts
- `Testimonials()` --calls--> `TestimonialCarousel()`  [EXTRACTED]
  src/components/sections/Testimonials.tsx → src/components/sections/TestimonialCarousel.tsx
- `SectionIntro()` --calls--> `cn()`  [EXTRACTED]
  src/components/shared/SectionIntro.tsx → src/lib/utils.ts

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
Cohesion: 0.21
Nodes (16): react, Reveal(), RevealProps, EyebrowProps, tones, Field(), fieldControlClasses, FieldProps (+8 more)

### Community 3 - "MobileNav.tsx"
Cohesion: 0.11
Nodes (20): contentSecurityPolicy, nextConfig, securityHeaders, next, DesktopNav(), getScrolled(), getServerScrolled(), Header() (+12 more)

### Community 4 - "Button.tsx"
Cohesion: 0.28
Nodes (8): accent, ButtonAsButtonProps, ButtonAsLinkProps, ButtonOwnProps, ButtonProps, ButtonVariant, isInternal(), variants

### Community 5 - "services.ts"
Cohesion: 0.13
Nodes (16): CardImage, industries, industriesSection, Industry, processSection, ProcessStep, processSteps, Project (+8 more)

### Community 6 - "allowBuilds"
Cohesion: 0.50
Nodes (3): allowBuilds, sharp, unrs-resolver

### Community 10 - "TechCarousel.tsx"
Cohesion: 0.33
Nodes (7): getLogoSource(), TechMark(), TechCategory, TechHoverMode, TechItem, TechSection, techSection

### Community 16 - "lucide-react"
Cohesion: 0.16
Nodes (20): lucide-react, CodeWindow(), CodeWindowEditor(), CodeWindowEditorProps, getAutocomplete(), getCodeLocation(), CodeWindowSelection, getTokenTone() (+12 more)

### Community 24 - "TestimonialCarousel.tsx"
Cohesion: 0.29
Nodes (9): Control(), ControlProps, TestimonialCarousel(), TestimonialCarouselProps, cardSurface, Testimonial, testimonials, TestimonialsSection (+1 more)

### Community 26 - "app/page.tsx"
Cohesion: 0.15
Nodes (26): Home(), ClosingCTA(), Hero(), Industries(), Process(), ProcessList(), ProcessListProps, Services() (+18 more)

### Community 40 - "layout.tsx"
Cohesion: 0.09
Nodes (25): metadata, RootLayout(), Footer(), FooterGroup(), FooterGroupProps, HeroProps, closingCta, ClosingCtaContent (+17 more)

## Knowledge Gaps
- **5 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `utils.ts` to `package.json`, `MobileNav.tsx`, `Button.tsx`, `layout.tsx`, `TechCarousel.tsx`, `lucide-react`, `TestimonialCarousel.tsx`, `app/page.tsx`?**
  _High betweenness centrality (0.168) - this node is a cross-community bridge._
- **Should `package.json` be split into smaller, more focused modules?**
  _Cohesion score 0.05333333333333334 - nodes in this community are weakly interconnected._
- **Why does `next` connect `MobileNav.tsx` to `package.json`, `Button.tsx`, `layout.tsx`, `TechCarousel.tsx`, `app/page.tsx`?**
  _High betweenness centrality (0.155) - this node is a cross-community bridge._
- **Should `compilerOptions` be split into smaller, more focused modules?**
  _Cohesion score 0.10526315789473684 - nodes in this community are weakly interconnected._
- **Why does `cn()` connect `utils.ts` to `MobileNav.tsx`, `Button.tsx`, `layout.tsx`, `lucide-react`, `TestimonialCarousel.tsx`, `app/page.tsx`?**
  _High betweenness centrality (0.123) - this node is a cross-community bridge._
- **Should `MobileNav.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.10634920634920635 - nodes in this community are weakly interconnected._
- **Should `services.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.12857142857142856 - nodes in this community are weakly interconnected._