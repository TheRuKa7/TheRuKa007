# Rushil Kaul Portfolio

## Vision
An Awwwards-level, scroll-driven portfolio site that narrates Rushil Kaul's career from 2018 science-fair finalist to APM at TestMU AI — a 2D character grows in a square center window as the user scrolls, with context panels on the sides and a click-navigable timeline pinned to the bottom.

## Problem
Resume text and LinkedIn summaries flatten a multi-year story into bullet points. For PM roles at Adobe, Anthropic, Google, Microsoft, Vercel, etc., the bar is differentiation through craft — a candidate's site should demonstrate product taste, narrative instinct, and attention to detail before the resume is even read.

## Target Users
- **Primary:** recruiters and hiring managers at AI/DevTools/B2B-SaaS companies evaluating Rushil for PM or AI-Engineer roles.
- **Secondary:** the PM community and design-curious engineers who'd share the site and amplify reach.

## Tech Stack
| Layer | Choice | Why |
|---|---|---|
| Framework | Next.js 16 App Router (static export) | RSC for crawlable fallback content; single-HTML build for free CDN hosting |
| Language | TypeScript 5 | strict types end-to-end |
| Styling | Tailwind CSS v4 (Oxide, CSS-first `@theme`) | per-stage palette tokens as CSS vars |
| Scroll animation | GSAP 3 + ScrollTrigger | scrubbed master timeline with labels, click-to-jump |
| Smooth scroll | Lenis | programmatic `scrollTo` with eased duration |
| Character | Procedural SVG + flubber | code-authored layered SVG; flubber for path morphs |
| State | Zustand | minimal client state (`activeStageIndex`) off the GSAP hot path |
| Fonts | Fraunces, Inter, JetBrains Mono (`next/font/google`) | editorial warm typography |
| Tests | Vitest 4, Playwright, axe-core | unit + smoke + a11y |

## Domains Involved
- [x] web-development
- [x] web-design
- [x] product-management — the site itself is a product artifact
- [x] career — positioning asset for Rushil's job search
- [ ] app-development
- [ ] ai-development
- [ ] game-development
- [ ] architecture-design
- [ ] system-design
- [ ] marketing
- [ ] business-research
- [ ] prompt-engineering

## Current Phase
`BUILD`

## Status
Phase 0 scaffold complete: Next.js 16.2.4 + React 19.2 + TypeScript 5 + Tailwind v4 + all runtime/dev deps installed. Static export configured. Editorial-warm theme tokens wired. Fonts loaded via `next/font/google`.

Next: Phase 1 — content model and timeline data.

## Key Decisions
| Decision | Choice | Rationale | Date |
|---|---|---|---|
| Framework | Next.js 16 App Router with `output: 'export'` | static hosting, RSC for SEO, upgrade-path to dynamic if ever needed | 2026-04-19 |
| Character technique | Procedural SVG with per-part state tables, flubber for path morphs | no illustrator dependency; art is data-driven and version-controlled | 2026-04-19 |
| Visual mood | Editorial warm (paper, serifs, oklch ink-wash palettes, one dark crescendo stage) | signals craft + taste for PM roles; continuous palette deepening mirrors career arc | 2026-04-19 |
| Scope | Narrative page only (v1) — no case-study sub-routes | ship the killer page first; case studies can land as v2 | 2026-04-19 |
| Smooth scroll | Lenis over native CSS | programmatic scrollTo with ease curves for click-to-jump timeline nav | 2026-04-19 |
