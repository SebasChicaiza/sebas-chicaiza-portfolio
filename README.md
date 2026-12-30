# portfolio-sebas

Personal portfolio site for **Sebastian Chicaiza** — backend systems, API
integrations, automation, and LLM/agent architecture.

Audience, in order: recruiters and hiring teams evaluating Sebastian for
full-time engineering roles, then prospective freelance and consulting clients.
This is a personal job-search portfolio, not an agency or services site.

## Status

Implemented as a static-exported Next.js application. The homepage and the five
flagship case-study routes, in English (`/`) and Spanish (`/es/`), are generated from typed repository content. No
backend, CMS, analytics, or third-party tracking is included.

Visual direction: **Redline Editorial** — dark-first black, red, and warm-white
themes; oversized technical typography; restrained motion; accessible diagrams
in place of screenshot-heavy cards.

## Stack

- Next.js 16 + React 19 + TypeScript
- Tailwind CSS 4
- A small inline controller for the persisted dark/light preference
- Lucide icons
- Static export (`out/`) for Vercel, Netlify, or GitHub Pages

## Layout

```
AGENTS.md / CLAUDE.md / CODEX.md   agent operating rules (byte-identical)
README.md                          this file
docs/                              brand and design-system decisions
src/app/(en)/, src/app/(es)/es/    one root layout and route set per language
src/app/global-not-found.tsx       shared 404
src/components/                    navigation, theme, project, and diagram UI
src/data/portfolio.ts              typed content source (English)
src/data/portfolio.es.ts           the same content in Spanish; edit both together
src/data/site.ts                   interface copy, locales, and content lookup
memory/                            evidence-linked project memory
  MEMORY.md                        index — read first
  current-truth.md                 what is true right now
  decisions.md                     load-bearing decisions and why
  pitfalls.md                      traps already hit, and the signal that avoids each
  workflows.md                     validated commands
  open-questions.md                assumptions that are explicitly not truth
  dreams/                          dated memory-maintenance reports
.agents/skills/                    canonical skills (12 — see AGENTS.md)
.claude/skills/                    symlinks -> .agents/skills
.codex/skills/                     symlinks -> .agents/skills
```

Skills are vendored copies, so the repo is self-contained: design
(`ui-ux-pro-max`, `frontend-design`, `ui-styling`, `design-system`, `brand`),
review (`web-design-guidelines`, `vercel-react-best-practices`, `seo-audit`),
verification (`agent-browser`), content (`case-study`), and memory
(`session-wrapup`, `dream-pass`). `AGENTS.md` has the when-to-use table.

## Working here

Read `AGENTS.md`, then `memory/MEMORY.md`. Career facts come from
`../career-ops/cv.md` as a baseline. The user-approved 2026-08-05 portfolio
brief is newer; its approved additions are encoded in `src/data/portfolio.ts`.

```sh
pnpm install
pnpm dev
pnpm typecheck
pnpm lint
pnpm build
```

`pnpm build` must finish with every route shown as static or SSG. UI changes are
not complete until checked at 375px and desktop, in light and dark themes, and
with keyboard-only navigation.

Keep the three contract files identical:

```sh
diff -q AGENTS.md CLAUDE.md && diff -q AGENTS.md CODEX.md
```
