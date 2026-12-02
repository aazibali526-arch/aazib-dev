# aazib-dev

Personal portfolio and lead-generation website for **Aazib Ali** (freelance web, mobile, and AI/LLM developer in Islamabad, Pakistan).

Built with **Next.js 16 (App Router, Turbopack)**, **React 19**, **TypeScript**, and **Tailwind CSS v4**.

## Commands

Use `pnpm` only:

```bash
pnpm dev                 # Start local dev server
pnpm lint                # Run ESLint
pnpm exec tsc --noEmit   # Run strict TypeScript check
pnpm build               # Production build (requires network for next/font/google)
```

## Documentation

Project rules, design tokens, SEO copy standards, and progress live in `docs/`:

- `docs/DESIGN.md` — Visual system, tokens, typography, spacing, and component specs
- `docs/STATE.md` — Current build progress, route map, audit issues, open items, and decision log
- `docs/PROJECT.md` — Site map, page specs, navigation, and feature architecture
- `docs/CONTENT.md` — SEO architecture and human copywriting rules
- `docs/CLAUDE.md` / `docs/AGENTS.md` — Coding conventions and agent workflow

## Status (2026-12-02)

Implemented: Home, About, Services, FAQs, Contact (form + Resend action + map), Schedule (form only).
Missing routes that are already linked: `/portfolio`, `/services/[slug]` (×3), `/privacy`, `not-found`.
See `docs/STATE.md` for the full audit and next steps.

## Environment

Copy `.env.example` to `.env.local` and set `RESEND_API_KEY`, `CONTACT_TO_EMAIL`, `CONTACT_FROM_EMAIL`, and `NEXT_PUBLIC_SITE_URL`.