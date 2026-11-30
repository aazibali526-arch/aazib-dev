# Graph Report - aazib-dev  (2026-11-30)

## Corpus Check
- 74 files · ~32,042 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 5 file(s) not represented in the graph (top: (none) 2, .example 1, .ico 1)

## Summary
- 364 nodes · 927 edges · 14 communities (13 shown, 1 thin omitted)
- Extraction: 100% EXTRACTED · 0% INFERRED · 0% AMBIGUOUS · INFERRED: 3 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `21261960`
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
- TechCarousel.tsx
- Button
- lucide-react
- data/contact.ts
- Footer.tsx

## God Nodes (most connected - your core abstractions)
1. `cn()` - 49 edges
2. `Button()` - 27 edges
3. `react` - 22 edges
4. `SectionIntro()` - 21 edges
5. `lucide-react` - 21 edges
6. `Section()` - 20 edges
7. `IntroContent` - 19 edges
8. `next` - 19 edges
9. `compilerOptions` - 16 edges
10. `NavLink` - 13 edges

## Surprising Connections (you probably didn't know these)
- `ContactForm()` --calls--> `sendContact()`  [EXTRACTED]
  src/components/sections/ContactForm.tsx → src/actions/contact.ts
- `ContactFormProps` --references--> `ContactFormContent`  [EXTRACTED]
  src/components/sections/ContactForm.tsx → src/data/contact.ts
- `ContactForm()` --calls--> `Button()`  [EXTRACTED]
  src/components/sections/ContactForm.tsx → src/components/ui/Button.tsx
- `ContactForm()` --calls--> `IconNode()`  [EXTRACTED]
  src/components/sections/ContactForm.tsx → src/components/ui/IconNode.tsx
- `ContactFormSection()` --calls--> `ContactForm()`  [EXTRACTED]
  src/components/sections/ContactFormSection.tsx → src/components/sections/ContactForm.tsx

## Import Cycles
- None detected.

## Communities (14 total, 1 thin omitted)

### Community 0 - "package.json"
Cohesion: 0.06
Nodes (45): eslintConfig, dependencies, clsx@^2.1.1, embla-carousel-react@^8.6.0, @hookform/resolvers@^7.0.8, lucide-react@^1.77.0, motion@^14.14.0, next@16.4.6 (+37 more)

### Community 1 - "compilerOptions"
Cohesion: 0.11
Nodes (18): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+10 more)

### Community 2 - "utils.ts"
Cohesion: 0.18
Nodes (22): react, ContactForm(), stateOf(), Reveal(), RevealProps, Field(), fieldControlClasses, FieldProps (+14 more)

### Community 3 - "MobileNav.tsx"
Cohesion: 0.09
Nodes (24): contentSecurityPolicy, nextConfig, securityHeaders, next, DesktopNav(), getScrolled(), getServerScrolled(), Header() (+16 more)

### Community 4 - "Button.tsx"
Cohesion: 0.14
Nodes (16): accent, ButtonAsButtonProps, ButtonAsLinkProps, ButtonOwnProps, ButtonProps, ButtonVariant, isInternal(), variants (+8 more)

### Community 5 - "ProjectCard.tsx"
Cohesion: 0.13
Nodes (20): chipLimits, layoutClasses(), ProjectCard(), ProjectTitle(), ProjectVisual(), spans, visualSizes, Chip() (+12 more)

### Community 6 - "allowBuilds"
Cohesion: 0.50
Nodes (3): allowBuilds, sharp, unrs-resolver

### Community 7 - "TestimonialCarousel.tsx"
Cohesion: 0.33
Nodes (9): Control(), ControlProps, TestimonialCarousel(), TestimonialCarouselProps, Testimonials(), Testimonial, testimonials, TestimonialsSection (+1 more)

### Community 10 - "TechCarousel.tsx"
Cohesion: 0.33
Nodes (7): getLogoSource(), TechMark(), TechCategory, TechHoverMode, TechItem, TechSection, techSection

### Community 11 - "Button"
Cohesion: 0.09
Nodes (45): ContactPage(), metadata, FaqsPage(), metadata, Home(), ClosingCTA(), ContactFormSection(), ContactInfo() (+37 more)

### Community 16 - "lucide-react"
Cohesion: 0.16
Nodes (20): lucide-react, CodeWindow(), CodeWindowEditor(), CodeWindowEditorProps, getAutocomplete(), getCodeLocation(), CodeWindowSelection, getTokenTone() (+12 more)

### Community 26 - "data/contact.ts"
Cohesion: 0.10
Nodes (27): resend@^6.39.0, zod@^4.6.7, resend, zod, ContactResult, sendContact(), singleLine(), ContactFormProps (+19 more)

### Community 40 - "Footer.tsx"
Cohesion: 0.10
Nodes (23): metadata, RootLayout(), Footer(), FooterGroup(), FooterGroupProps, ContactInfoItem, closingCta, ClosingCtaContent (+15 more)

## Knowledge Gaps
- **1 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `next` connect `MobileNav.tsx` to `package.json`, `Button.tsx`, `ProjectCard.tsx`, `Footer.tsx`, `TechCarousel.tsx`, `Button`, `data/contact.ts`?**
  _High betweenness centrality (0.152) - this node is a cross-community bridge._
- **Should `package.json` be split into smaller, more focused modules?**
  _Cohesion score 0.05735430157261795 - nodes in this community are weakly interconnected._
- **Why does `cn()` connect `utils.ts` to `MobileNav.tsx`, `Button.tsx`, `ProjectCard.tsx`, `TestimonialCarousel.tsx`, `Footer.tsx`, `Button`, `lucide-react`?**
  _High betweenness centrality (0.132) - this node is a cross-community bridge._
- **Should `compilerOptions` be split into smaller, more focused modules?**
  _Cohesion score 0.10526315789473684 - nodes in this community are weakly interconnected._
- **Why does `react` connect `utils.ts` to `package.json`, `MobileNav.tsx`, `Button.tsx`, `ProjectCard.tsx`, `TestimonialCarousel.tsx`, `TechCarousel.tsx`, `Button`, `lucide-react`, `data/contact.ts`?**
  _High betweenness centrality (0.129) - this node is a cross-community bridge._
- **Should `MobileNav.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.09358974358974359 - nodes in this community are weakly interconnected._
- **Should `Button.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.14285714285714285 - nodes in this community are weakly interconnected._