# Graph Report - aazib-dev  (2026-11-29)

## Corpus Check
- 61 files · ~25,537 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 5 file(s) not represented in the graph (top: (none) 2, .example 1, .ico 1)

## Summary
- 293 nodes · 635 edges · 17 communities (12 shown, 5 thin omitted)
- Extraction: 100% EXTRACTED · 0% INFERRED · 0% AMBIGUOUS · INFERRED: 3 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `fd80a137`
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
- next.config.ts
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
10. `NavDropdown()` - 10 edges

## Surprising Connections (you probably didn't know these)
- `FooterGroupProps` --references--> `NavLink`  [EXTRACTED]
  src/components/layout/Footer.tsx → src/data/nav.ts
- `Header()` --calls--> `Button()`  [EXTRACTED]
  src/components/layout/Header.tsx → src/components/ui/Button.tsx
- `MobileNav()` --calls--> `Button()`  [EXTRACTED]
  src/components/layout/MobileNav.tsx → src/components/ui/Button.tsx
- `Button()` --calls--> `cn()`  [EXTRACTED]
  src/components/ui/Button.tsx → src/lib/utils.ts
- `Card()` --calls--> `cn()`  [EXTRACTED]
  src/components/ui/Card.tsx → src/lib/utils.ts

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
Cohesion: 0.16
Nodes (18): react, getLogoSource(), TechMark(), Field(), fieldControlClasses, FieldProps, FieldStatus, fieldStatusClasses (+10 more)

### Community 3 - "MobileNav.tsx"
Cohesion: 0.09
Nodes (31): next, RootLayout(), DesktopNav(), Footer(), FooterGroup(), getScrolled(), getServerScrolled(), Header() (+23 more)

### Community 4 - "Button.tsx"
Cohesion: 0.28
Nodes (8): accent, ButtonAsButtonProps, ButtonAsLinkProps, ButtonOwnProps, ButtonProps, ButtonVariant, isInternal(), variants

### Community 5 - "services.ts"
Cohesion: 0.11
Nodes (20): FooterGroupProps, CardImage, closingCta, ClosingCtaContent, industries, industriesSection, Industry, NavLink (+12 more)

### Community 6 - "allowBuilds"
Cohesion: 0.50
Nodes (3): allowBuilds, sharp, unrs-resolver

### Community 10 - "next.config.ts"
Cohesion: 0.50
Nodes (3): contentSecurityPolicy, nextConfig, securityHeaders

### Community 16 - "lucide-react"
Cohesion: 0.16
Nodes (20): lucide-react, CodeWindow(), CodeWindowEditor(), CodeWindowEditorProps, getAutocomplete(), getCodeLocation(), CodeWindowSelection, getTokenTone() (+12 more)

### Community 24 - "TestimonialCarousel.tsx"
Cohesion: 0.29
Nodes (9): Control(), ControlProps, TestimonialCarousel(), TestimonialCarouselProps, cardSurface, Testimonial, testimonials, TestimonialsSection (+1 more)

### Community 26 - "app/page.tsx"
Cohesion: 0.12
Nodes (31): Home(), ClosingCTA(), Hero(), HeroProps, Industries(), Process(), ProcessList(), ProcessListProps (+23 more)

### Community 40 - "layout.tsx"
Cohesion: 0.15
Nodes (11): metadata, Site, site, SocialLink, aldrich, fontVariables, jetBrainsMono, poppins (+3 more)

## Knowledge Gaps
- **5 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `utils.ts` to `package.json`, `MobileNav.tsx`, `Button.tsx`, `lucide-react`, `TestimonialCarousel.tsx`, `app/page.tsx`?**
  _High betweenness centrality (0.168) - this node is a cross-community bridge._
- **Should `package.json` be split into smaller, more focused modules?**
  _Cohesion score 0.05333333333333334 - nodes in this community are weakly interconnected._
- **Why does `next` connect `MobileNav.tsx` to `package.json`, `utils.ts`, `Button.tsx`, `layout.tsx`, `next.config.ts`, `app/page.tsx`?**
  _High betweenness centrality (0.155) - this node is a cross-community bridge._
- **Should `compilerOptions` be split into smaller, more focused modules?**
  _Cohesion score 0.10526315789473684 - nodes in this community are weakly interconnected._
- **Why does `cn()` connect `MobileNav.tsx` to `utils.ts`, `Button.tsx`, `lucide-react`, `TestimonialCarousel.tsx`, `app/page.tsx`?**
  _High betweenness centrality (0.124) - this node is a cross-community bridge._
- **Should `MobileNav.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.09061224489795919 - nodes in this community are weakly interconnected._
- **Should `services.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.10826210826210826 - nodes in this community are weakly interconnected._