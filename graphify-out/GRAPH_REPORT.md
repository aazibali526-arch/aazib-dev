# Graph Report - aazib-dev  (2026-12-01)

## Corpus Check
- 83 files · ~33,991 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 5 file(s) not represented in the graph (top: (none) 2, .example 1, .ico 1)

## Summary
- 392 nodes · 1127 edges · 16 communities
- Extraction: 100% EXTRACTED · 0% INFERRED · 0% AMBIGUOUS · INFERRED: 3 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `9a6875fa`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- package.json
- compilerOptions
- utils.ts
- MobileNav.tsx
- Button.tsx
- ProjectCard.tsx
- allowBuilds
- TestimonialCarousel.tsx
- dependencies
- actions/contact.ts
- TechCarousel.tsx
- SectionIntro
- eslint.config.mjs
- scripts
- lucide-react
- data/contact.ts

## God Nodes (most connected - your core abstractions)
1. `cn()` - 53 edges
2. `Button()` - 33 edges
3. `SectionIntro()` - 29 edges
4. `Section()` - 28 edges
5. `IntroContent` - 27 edges
6. `next` - 26 edges
7. `lucide-react` - 22 edges
8. `react` - 22 edges
9. `NavLink` - 16 edges
10. `compilerOptions` - 16 edges

## Surprising Connections (you probably didn't know these)
- `AboutIntro()` --calls--> `Button()`  [EXTRACTED]
  src/components/sections/AboutIntro.tsx → src/components/ui/Button.tsx
- `AboutPrinciples()` --calls--> `Button()`  [EXTRACTED]
  src/components/sections/AboutPrinciples.tsx → src/components/ui/Button.tsx
- `AboutPrinciples()` --calls--> `Card()`  [EXTRACTED]
  src/components/sections/AboutPrinciples.tsx → src/components/ui/Card.tsx
- `AboutSkills()` --calls--> `Chip()`  [EXTRACTED]
  src/components/sections/AboutSkills.tsx → src/components/ui/Chip.tsx
- `AboutSkills()` --calls--> `cn()`  [EXTRACTED]
  src/components/sections/AboutSkills.tsx → src/lib/utils.ts

## Import Cycles
- None detected.

## Communities (16 total, 0 thin omitted)

### Community 0 - "package.json"
Cohesion: 0.15
Nodes (17): devDependencies, tailwindcss@4.3.3, @tailwindcss/turbopack@4.3.3, @types/node@^20, @types/react@^19, @types/react-dom@^19, typescript@^5, name (+9 more)

### Community 1 - "compilerOptions"
Cohesion: 0.11
Nodes (18): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+10 more)

### Community 2 - "utils.ts"
Cohesion: 0.13
Nodes (30): lucide-react, react, ContactForm(), stateOf(), ContactInfo(), FaqList(), FaqListProps, CopyButton() (+22 more)

### Community 3 - "MobileNav.tsx"
Cohesion: 0.06
Nodes (38): contentSecurityPolicy, nextConfig, securityHeaders, next, metadata, RootLayout(), DesktopNav(), Footer() (+30 more)

### Community 4 - "Button.tsx"
Cohesion: 0.11
Nodes (29): Home(), ClosingCTA(), Hero(), Industries(), Services(), TechCarousel(), Testimonials(), Work() (+21 more)

### Community 5 - "ProjectCard.tsx"
Cohesion: 0.13
Nodes (20): chipLimits, layoutClasses(), ProjectCard(), ProjectTitle(), ProjectVisual(), spans, visualSizes, Chip() (+12 more)

### Community 6 - "allowBuilds"
Cohesion: 0.50
Nodes (3): allowBuilds, sharp, unrs-resolver

### Community 7 - "TestimonialCarousel.tsx"
Cohesion: 0.36
Nodes (8): Control(), ControlProps, TestimonialCarousel(), TestimonialCarouselProps, Testimonial, testimonials, TestimonialsSection, testimonialsSection

### Community 8 - "dependencies"
Cohesion: 0.11
Nodes (18): dependencies, clsx@^2.1.1, embla-carousel-react@^8.6.0, @hookform/resolvers@^7.0.8, lucide-react@^1.77.0, motion@^14.14.0, next@16.4.6, react@19.3.0 (+10 more)

### Community 9 - "actions/contact.ts"
Cohesion: 0.16
Nodes (12): resend@^6.39.0, zod@^4.6.7, resend, zod, ContactResult, sendContact(), singleLine(), contactPage (+4 more)

### Community 10 - "TechCarousel.tsx"
Cohesion: 0.33
Nodes (7): getLogoSource(), TechMark(), TechCategory, TechHoverMode, TechItem, TechSection, techSection

### Community 11 - "SectionIntro"
Cohesion: 0.12
Nodes (33): AboutPage(), metadata, ContactPage(), metadata, FaqsPage(), metadata, SchedulePage(), metadata (+25 more)

### Community 12 - "eslint.config.mjs"
Cohesion: 0.33
Nodes (5): eslintConfig, eslint@^9, eslint-config-next@16.4.6, eslint, eslint-config-next

### Community 13 - "scripts"
Cohesion: 0.40
Nodes (5): scripts, build, dev, lint, start

### Community 16 - "lucide-react"
Cohesion: 0.17
Nodes (19): CodeWindow(), CodeWindowEditor(), CodeWindowEditorProps, getAutocomplete(), getCodeLocation(), CodeWindowSelection, getTokenTone(), renderCodeLine() (+11 more)

### Community 26 - "data/contact.ts"
Cohesion: 0.09
Nodes (37): metadata, FooterGroupProps, ContactFormProps, ContactFormSectionProps, HeroProps, PageCtaContent, ProcessProps, ServicesOverviewProps (+29 more)

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `next` connect `MobileNav.tsx` to `package.json`, `Button.tsx`, `ProjectCard.tsx`, `dependencies`, `TechCarousel.tsx`, `SectionIntro`, `data/contact.ts`?**
  _High betweenness centrality (0.168) - this node is a cross-community bridge._
- **Should `compilerOptions` be split into smaller, more focused modules?**
  _Cohesion score 0.10526315789473684 - nodes in this community are weakly interconnected._
- **Why does `cn()` connect `utils.ts` to `MobileNav.tsx`, `Button.tsx`, `ProjectCard.tsx`, `TestimonialCarousel.tsx`, `SectionIntro`, `lucide-react`, `data/contact.ts`?**
  _High betweenness centrality (0.131) - this node is a cross-community bridge._
- **Should `utils.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.12775842044134728 - nodes in this community are weakly interconnected._
- **Why does `react` connect `utils.ts` to `package.json`, `MobileNav.tsx`, `Button.tsx`, `ProjectCard.tsx`, `TestimonialCarousel.tsx`, `dependencies`, `TechCarousel.tsx`, `SectionIntro`, `lucide-react`, `data/contact.ts`?**
  _High betweenness centrality (0.109) - this node is a cross-community bridge._
- **Should `MobileNav.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.06428988895382817 - nodes in this community are weakly interconnected._
- **Should `Button.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.10526315789473684 - nodes in this community are weakly interconnected._