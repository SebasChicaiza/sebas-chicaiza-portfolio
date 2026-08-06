# portfolio-sebas Agent Operating Rules

`AGENTS.md`, `CLAUDE.md`, and `CODEX.md` must stay byte-identical.

This repo is **Sebastian Chicaiza's personal portfolio site**. It is its own
product. It is not part of Nexi, not part of Nexal Forge's landing site, and not
part of `../career-ops`. Never import from, write to, or deploy any of those
from here — read them for facts, and copy the fact across by hand.

## Memory Protocol

- Read `memory/MEMORY.md` at session start; open topic files when relevant.
- Trust a claim only when it carries `- Evidence:` and `- Updated: YYYY-MM-DD`.
  If the repo contradicts memory or this file, trust the repo and say so.
- Never put always-binding rules in `memory/` — they belong here.
- Ending a session that learned something durable: use the `session-wrapup`
  skill. Batch memory maintenance: the `dream-pass` skill.

## What This Site Is

A personal portfolio that sells **engineering judgment** — backend systems, API
integrations, automation, and LLM/agent architecture — to two audiences, in this
order:

1. Recruiters and hiring teams evaluating Sebastian for full-time engineering
   roles.
2. Prospective freelance and consulting clients.

When the two conflict, the hiring reader wins. `../career-ops` owns application
operations and the tailored CV; this repo is the public portfolio used in the
job search and does not duplicate those operations.

It is **not** an agency or services site, not a blog platform, not a CMS, not a
CRM, and not a lead funnel with behavioural tracking. No pricing, service
packages, studio-first branding, or client-acquisition CTA. A visitor should be
able to understand what Sebastian builds, see proof, confirm that he is
available for full-time work, and reach him. That is the whole job.

## Content Truth

This is the rule that matters most here: a portfolio is a claim about a real
person, so **every claim on the site must be traceable to something that exists.**

- The baseline source for career facts — roles, dates, employers, stack, shipped
  projects — is `../career-ops/cv.md`. Read it; do not restate it from memory.
  The user-approved portfolio brief from 2026-08-05 is newer and may add facts
  omitted from that CV; facts encoded in the site's typed content from that
  brief are approved evidence unless the repo later contradicts them.
- **Never invent** metrics, client names, testimonials, headcounts, dates,
  awards, or "trusted by" logos. If a number is not in the CV or in a shipped
  artifact you can point at, it does not ship. Placeholder lorem is fine while
  building; fake specifics are not.
- Client work is real and partly confidential (Nexal Forge / Nexi clients,
  Nurburg IMP, Astrowest, Planeiro, Grupo Ecuacopia). Publish outcomes and the
  shape of the architecture. Never publish client credentials, internal URLs,
  private repo contents, unreleased pricing, or screenshots containing real
  customer data. When a case study gets specific about a client, ask before
  publishing.
- Case studies describe what was built and why it was hard. Superlatives the
  artifact cannot back are worse than plain description.
- Public contact surface is deliberate: email, LinkedIn, GitHub. Do not add a
  phone number, home address, or a raw `mailto:` scrape target without asking.

## Stack and Conventions

- Read `package.json` and the tree for the stack, scripts, and layout. Do not
  trust a list written here — it goes stale.
- Static-first. Prefer content in the repo over a database. Do not add a
  backend, an admin panel, or a CMS unless it is explicitly requested.
- Design work goes through this repo's own skills (see "Skills" below). They are
  copies, not links: nothing here reaches into `~/nexi-system`, so the repo stays
  standalone when cloned.
- The site must not read as a template. Intentional typography, spacing, and one
  committed visual idea beat a component-library default.
- Accessibility and performance are part of correctness, not polish: semantic
  landmarks, keyboard reachability, visible focus, real alt text, no
  layout-shifting hero, images sized and modern-format.
- Bilingual EN/ES is a live possibility, not a current fact — check the tree
  before assuming either way, and if you add i18n, add `hreflang` with it.

## Validation

- Run whatever `package.json` defines — typically build and lint — before
  claiming a change works. Passing a build is necessary, not sufficient.
- A UI change is unverified until you have looked at it: 375px wide, desktop,
  light and dark, and keyboard-only navigation.
- Never say the site is live or deployed unless you loaded the deployed URL and
  saw the change. Local dev output is not deployment evidence.

## Execution Safety

- No analytics, tracking pixels, session recorders, chat widgets, or third-party
  scripts without an explicit request. Each one is a privacy decision, not a
  feature.
- No secrets in the repo. `.env` stays untracked; keys live in the host's env.
- Keep a diff scoped to the change it owns. Do not bundle a redesign into a copy
  fix.
- Preserve user and teammate edits in the worktree; do not revert unrelated
  changes.

## Skills

`.agents/skills/` is canonical; `.claude/skills/` and `.codex/skills/` are
symlinks into it, so both harnesses see the same set.

| Skill | Reach for it when |
|---|---|
| `ui-ux-pro-max` | Choosing a style, palette, font pairing, or layout. Searchable database — run `scripts/search.py`, don't guess. |
| `frontend-design` | Building a page or component that must not read as a template. |
| `ui-styling` | Implementing with Tailwind / shadcn / Radix. |
| `design-system` | Tokens and component specs — do this before the second page exists, not after the fifth. |
| `brand` | Personal brand voice, tone, and visual identity decisions. |
| `web-design-guidelines` | Reviewing finished UI against Web Interface Guidelines. |
| `vercel-react-best-practices` | Any React/Next.js work — data fetching, bundle size, rendering. |
| `agent-browser` | Verifying a UI change in a real browser. This is how the Validation rule above gets satisfied. |
| `seo-audit` | Metadata, crawlability, structured data, "why doesn't this rank". |
| `case-study` | **Mandatory** for any copy naming a client, metric, date, or outcome. |
| `session-wrapup` | Ending a session that learned something durable. |
| `dream-pass` | Periodic memory maintenance. |

`case-study` is repo-local and load-bearing: it is how the Content Truth rules
above get applied to actual sentences. Do not write client-facing copy without it.

## Local Scope Files

- `memory/` — evidence-linked learned truth, decisions, pitfalls, workflows.
- `.agents/skills/` — the table above.
