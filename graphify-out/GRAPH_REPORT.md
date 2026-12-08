# Graph Report - aazib-dev  (2026-12-02)

## Corpus Check
- 67 files · ~35,025 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 5 file(s) not represented in the graph (top: (none) 2, .example 1, .ico 1)

## Summary
- 376 nodes · 1017 edges · 17 communities
- Extraction: 100% EXTRACTED · 0% INFERRED · 0% AMBIGUOUS · INFERRED: 3 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `b404c8fa`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- package.json
- compilerOptions
- utils.ts
- Header.tsx
- Button.tsx
- content.ts
- allowBuilds
- ServicesOverview.tsx
- PageCtaContent
- actions/contact.ts
- TechCarousel.tsx
- next
- next.config.ts
- ContactFormContent
- CardImage
- lucide-react
- Footer.tsx

## God Nodes (most connected - your core abstractions)
1. `cn()` - 53 edges
2. `Button()` - 33 edges
3. `SectionIntro()` - 29 edges
4. `Section()` - 28 edges
5. `next` - 23 edges
6. `react` - 22 edges
7. `compilerOptions` - 16 edges
8. `lucide-react` - 16 edges
9. `Process()` - 14 edges
10. `IconNode()` - 14 edges

## Surprising Connections (you probably didn't know these)
- `ContactForm()` --calls--> `sendContact()`  [EXTRACTED]
  src/components/sections/ContactForm.tsx → src/actions/contact.ts
- `AboutPage()` --calls--> `AboutIntro()`  [EXTRACTED]
  src/app/about/page.tsx → src/components/sections/AboutIntro.tsx
- `AboutPage()` --calls--> `AboutPrinciples()`  [EXTRACTED]
  src/app/about/page.tsx → src/components/sections/AboutPrinciples.tsx
- `AboutPage()` --calls--> `AboutSkills()`  [EXTRACTED]
  src/app/about/page.tsx → src/components/sections/AboutSkills.tsx
- `ContactPage()` --calls--> `MapEmbed()`  [EXTRACTED]
  src/app/contact/page.tsx → src/components/sections/MapEmbed.tsx

## Import Cycles
- None detected.

## Communities (17 total, 0 thin omitted)

### Community 0 - "package.json"
Cohesion: 0.06
Nodes (45): eslintConfig, dependencies, clsx@^2.1.1, @hookform/resolvers@^7.0.8, lucide-react@^1.77.0, motion@^14.14.0, next@16.4.6, react@19.3.0 (+37 more)

### Community 1 - "compilerOptions"
Cohesion: 0.11
Nodes (18): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+10 more)

### Community 2 - "utils.ts"
Cohesion: 0.12
Nodes (34): react, AboutSkills(), ContactForm(), stateOf(), chipLimits, layoutClasses(), ProjectCard(), ProjectTitle() (+26 more)

### Community 3 - "Header.tsx"
Cohesion: 0.13
Nodes (20): DesktopNav(), getScrolled(), getServerScrolled(), Header(), subscribe(), MobileNav(), closeMenu(), handleKeyDown() (+12 more)

### Community 4 - "Button.tsx"
Cohesion: 0.14
Nodes (29): Home(), AboutIntro(), AboutPrinciples(), ClosingCTA(), Hero(), HeroProps, Industries(), MapEmbed() (+21 more)

### Community 5 - "content.ts"
Cohesion: 0.06
Nodes (35): aboutPage, AboutPrinciple, closingCta, ClosingCtaContent, CodeWindowContent, ContactInfoItem, faqCategories, FaqItem (+27 more)

### Community 6 - "allowBuilds"
Cohesion: 0.50
Nodes (3): allowBuilds, sharp, unrs-resolver

### Community 7 - "ServicesOverview.tsx"
Cohesion: 0.09
Nodes (24): embla-carousel-react@^8.6.0, embla-carousel-react, lucide-react, FaqListProps, ServicesOverviewProps, Control(), ControlProps, TestimonialCarousel() (+16 more)

### Community 8 - "PageCtaContent"
Cohesion: 0.40
Nodes (5): PageCtaContent, AboutPage, ContactPage, FaqsPage, ServicesPage

### Community 9 - "actions/contact.ts"
Cohesion: 0.22
Nodes (9): resend@^6.39.0, resend, ContactResult, sendContact(), singleLine(), contactPage, ContactFormValues, contactSchema (+1 more)

### Community 10 - "TechCarousel.tsx"
Cohesion: 0.40
Nodes (5): getLogoSource(), TechMark(), TechItem, TechSection, techSection

### Community 11 - "next"
Cohesion: 0.12
Nodes (26): next, AboutPage(), metadata, ContactPage(), metadata, FaqsPage(), metadata, metadata (+18 more)

### Community 12 - "next.config.ts"
Cohesion: 0.50
Nodes (3): contentSecurityPolicy, nextConfig, securityHeaders

### Community 13 - "ContactFormContent"
Cohesion: 0.50
Nodes (4): ContactFormProps, ContactFormSectionProps, ContactFormContent, ServiceId

### Community 14 - "CardImage"
Cohesion: 0.67
Nodes (3): CardImage, AboutIntroContent, ServiceItem

### Community 16 - "lucide-react"
Cohesion: 0.17
Nodes (18): CodeWindow(), CodeWindowEditor(), CodeWindowEditorProps, getAutocomplete(), getCodeLocation(), CodeWindowSelection, getTokenTone(), renderCodeLine() (+10 more)

### Community 26 - "Footer.tsx"
Cohesion: 0.11
Nodes (18): metadata, RootLayout(), Footer(), FooterGroup(), FooterGroupProps, FooterLinks, footerLinks, NavLink (+10 more)

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `next` connect `next` to `package.json`, `utils.ts`, `Header.tsx`, `Button.tsx`, `content.ts`, `ServicesOverview.tsx`, `TechCarousel.tsx`, `next.config.ts`, `Footer.tsx`?**
  _High betweenness centrality (0.138) - this node is a cross-community bridge._
- **Should `package.json` be split into smaller, more focused modules?**
  _Cohesion score 0.05735430157261795 - nodes in this community are weakly interconnected._
- **Why does `cn()` connect `utils.ts` to `Header.tsx`, `Button.tsx`, `ServicesOverview.tsx`, `next`, `lucide-react`, `Footer.tsx`?**
  _High betweenness centrality (0.095) - this node is a cross-community bridge._
- **Should `compilerOptions` be split into smaller, more focused modules?**
  _Cohesion score 0.10526315789473684 - nodes in this community are weakly interconnected._
- **Why does `react` connect `utils.ts` to `package.json`, `Header.tsx`, `Button.tsx`, `ServicesOverview.tsx`, `TechCarousel.tsx`, `next`, `lucide-react`?**
  _High betweenness centrality (0.077) - this node is a cross-community bridge._
- **Should `utils.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.11733615221987315 - nodes in this community are weakly interconnected._
- **Should `Header.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.13118279569892474 - nodes in this community are weakly interconnected._