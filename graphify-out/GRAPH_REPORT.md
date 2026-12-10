# Graph Report - aazib-dev  (2026-12-10)

## Corpus Check
- 86 files · ~41,966 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 5 file(s) not represented in the graph (top: (none) 2, .example 1, .ico 1)

## Summary
- 468 nodes · 1336 edges · 21 communities (19 shown, 2 thin omitted)
- Extraction: 100% EXTRACTED · 0% INFERRED · 0% AMBIGUOUS · INFERRED: 3 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `5f48db66`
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
- lib/projects.ts
- dependencies
- serviceDetails.ts
- SectionIntro
- CardImage
- contact.ts
- Footer.tsx
- ServiceStack.tsx
- lucide-react
- eslint.config.mjs
- next
- scripts
- react-hook-form

## God Nodes (most connected - your core abstractions)
1. `cn()` - 55 edges
2. `SectionIntro()` - 41 edges
3. `Section()` - 40 edges
4. `Button()` - 35 edges
5. `next` - 30 edges
6. `react` - 25 edges
7. `lucide-react` - 20 edges
8. `PageHero()` - 19 edges
9. `Process()` - 16 edges
10. `compilerOptions` - 16 edges

## Surprising Connections (you probably didn't know these)
- `ClosingCTA()` --calls--> `Button()`  [EXTRACTED]
  src/components/sections/ClosingCTA.tsx → src/components/ui/Button.tsx
- `ServiceDetail()` --calls--> `FaqList()`  [EXTRACTED]
  src/app/services/[slug]/page.tsx → src/components/sections/FaqList.tsx
- `ServiceDetail()` --calls--> `ServiceCapabilities()`  [EXTRACTED]
  src/app/services/[slug]/page.tsx → src/components/sections/ServiceCapabilities.tsx
- `ServiceDetail()` --calls--> `Section()`  [EXTRACTED]
  src/app/services/[slug]/page.tsx → src/components/shared/Section.tsx
- `ServiceDetail()` --calls--> `SectionIntro()`  [EXTRACTED]
  src/app/services/[slug]/page.tsx → src/components/shared/SectionIntro.tsx

## Import Cycles
- None detected.

## Communities (21 total, 2 thin omitted)

### Community 0 - "package.json"
Cohesion: 0.15
Nodes (17): devDependencies, tailwindcss@4.3.3, @tailwindcss/turbopack@4.3.3, @types/node@^20, @types/react@^19, @types/react-dom@^19, typescript@^5, name (+9 more)

### Community 1 - "compilerOptions"
Cohesion: 0.11
Nodes (18): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+10 more)

### Community 2 - "ContactForm.tsx"
Cohesion: 0.13
Nodes (27): react, ContactForm(), stateOf(), RevealProps, ChipProps, ChipTone, tones, Field() (+19 more)

### Community 3 - "Header.tsx"
Cohesion: 0.08
Nodes (30): metadata, RootLayout(), DesktopNav(), Footer(), FooterGroup(), getScrolled(), getServerScrolled(), Header() (+22 more)

### Community 5 - "content.ts"
Cohesion: 0.05
Nodes (37): AboutFact, aboutPage, AboutPrinciple, ClosingCtaContent, CodeWindowContent, ContactInfoContent, ContactInfoItem, faqCategories (+29 more)

### Community 6 - "allowBuilds"
Cohesion: 0.50
Nodes (3): allowBuilds, sharp, unrs-resolver

### Community 7 - "ProjectCard.tsx"
Cohesion: 0.10
Nodes (26): ContactFormProps, ContactFormSectionProps, chipLimits, layoutClasses(), ProjectCard(), ProjectTitle(), ProjectVisual(), spans (+18 more)

### Community 8 - "lib/projects.ts"
Cohesion: 0.10
Nodes (26): generateStaticParams(), sitemap(), staticRoutes, HeroProps, PageCtaContent, PortfolioGroups(), EyebrowProps, tones (+18 more)

### Community 9 - "dependencies"
Cohesion: 0.12
Nodes (16): dependencies, clsx@^2.1.1, embla-carousel-react@^8.6.0, @hookform/resolvers@^7.0.8, lucide-react@^1.77.0, motion@^14.14.0, next@16.4.6, react@19.3.0 (+8 more)

### Community 10 - "serviceDetails.ts"
Cohesion: 0.14
Nodes (15): getLogoSource(), TechCarousel(), TechMark(), TechItem, TechSection, techSection, aiLlmSolutions, allTech (+7 more)

### Community 11 - "SectionIntro"
Cohesion: 0.09
Nodes (50): FaqsPage(), metadata, CaseStudyPage(), generateMetadata(), AboutIntro(), AboutPrinciples(), AboutSkills(), CaseStudyApproach() (+42 more)

### Community 12 - "CardImage"
Cohesion: 0.67
Nodes (3): CardImage, AboutIntroContent, ServiceItem

### Community 13 - "contact.ts"
Cohesion: 0.18
Nodes (11): resend@^6.39.0, zod@^4.6.7, resend, zod, ContactResult, sendContact(), singleLine(), ContactFormValues (+3 more)

### Community 14 - "Footer.tsx"
Cohesion: 0.29
Nodes (7): FooterGroupProps, FooterLinks, footerLinks, NavLink, privacyLink, Site, site

### Community 15 - "ServiceStack.tsx"
Cohesion: 0.32
Nodes (6): FaqListProps, getLogoSource(), ServiceStackProps, StackTile(), FaqCategory, ServiceDetailPage

### Community 16 - "lucide-react"
Cohesion: 0.10
Nodes (31): lucide-react, Home(), CodeWindow(), CodeWindowEditor(), CodeWindowEditorProps, getAutocomplete(), getCodeLocation(), CodeWindowSelection (+23 more)

### Community 17 - "eslint.config.mjs"
Cohesion: 0.33
Nodes (5): eslintConfig, eslint@^9, eslint-config-next@16.4.6, eslint, eslint-config-next

### Community 18 - "next"
Cohesion: 0.09
Nodes (34): contentSecurityPolicy, nextConfig, securityHeaders, next, AboutPage(), metadata, ContactPage(), metadata (+26 more)

### Community 19 - "scripts"
Cohesion: 0.40
Nodes (5): scripts, build, dev, lint, start

## Knowledge Gaps
- **2 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `next` connect `next` to `package.json`, `Header.tsx`, `content.ts`, `ProjectCard.tsx`, `lib/projects.ts`, `dependencies`, `serviceDetails.ts`, `SectionIntro`, `Footer.tsx`, `ServiceStack.tsx`?**
  _High betweenness centrality (0.158) - this node is a cross-community bridge._
- **Should `compilerOptions` be split into smaller, more focused modules?**
  _Cohesion score 0.10526315789473684 - nodes in this community are weakly interconnected._
- **Why does `cn()` connect `ContactForm.tsx` to `Header.tsx`, `ProjectCard.tsx`, `lib/projects.ts`, `SectionIntro`, `Footer.tsx`, `ServiceStack.tsx`, `lucide-react`, `next`?**
  _High betweenness centrality (0.086) - this node is a cross-community bridge._
- **Should `ContactForm.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.13363363363363365 - nodes in this community are weakly interconnected._
- **Why does `lucide-react` connect `lucide-react` to `package.json`, `ContactForm.tsx`, `Header.tsx`, `content.ts`, `ProjectCard.tsx`, `dependencies`, `serviceDetails.ts`, `SectionIntro`, `Footer.tsx`, `ServiceStack.tsx`?**
  _High betweenness centrality (0.071) - this node is a cross-community bridge._
- **Should `Header.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.0824524312896406 - nodes in this community are weakly interconnected._
- **Should `content.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.05263157894736842 - nodes in this community are weakly interconnected._