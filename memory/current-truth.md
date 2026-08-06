# Current Truth

## Repo state: implemented static portfolio

The repo contains a Next.js application with a typed homepage, three static
case-study routes, dark/light themes, architecture diagrams, SEO metadata, and a
static export. It has been built and checked locally, but it has not been
deployed and no live claim is valid yet.

- Evidence: package.json; src/app/; src/data/portfolio.ts; `pnpm typecheck`,
  `pnpm lint`, and `pnpm build` passed 2026-08-05; `out/` contains the export
- Updated: 2026-08-05

## What the site is for

A personal job-search portfolio selling engineering judgment — backend systems,
API integrations, automation, and LLM/agent architecture — to recruiters and
hiring teams first, with freelance prospects secondary. It must read as an
available engineer, not as an agency or services business.

- Evidence: author confirmation in the 2026-08-05 build session; AGENTS.md
  ("What This Site Is"); src/app/page.tsx
- Updated: 2026-08-05

## Career facts are owned elsewhere

`../career-ops/cv.md` remains the baseline for career facts. The author confirmed
that the 2026-08-05 portfolio brief is newer and approved its additions where
the CV is silent; those approved facts live in `src/data/portfolio.ts`, not in
memory. Future copy work must read both and must not treat memory as a résumé.

- Evidence: author confirmation in the 2026-08-05 build session;
  src/data/portfolio.ts; AGENTS.md ("Content Truth")
- Updated: 2026-08-05

## Public case-study scope is cleared

The author cleared the named projects and architecture depth in the approved
brief for public disclosure, including Nurburg Imports, Sonora Red, Astrowest,
Nexi, and Planeiro. This does not clear credentials, internal URLs, private
repository content, customer data, or details beyond the approved typed content.

- Evidence: author confirmation in the 2026-08-05 build session;
  src/data/portfolio.ts
- Updated: 2026-08-05

## Implemented visual and technical direction

The visual system is Redline Editorial: dark by default, light toggle, near
black / warm white / red, technical typography, and semantic diagrams instead
of screenshot-heavy cards. Motion now includes one-time below-fold reveals,
diagram flow signals, native page crossfades, and an interactive hero system
trace; autonomous hero loops are deliberately avoided to protect LCP. The
application uses Next.js, React, TypeScript, Tailwind CSS, and native static
navigation; project content is typed data rather than JSX.

- Evidence: docs/brand-guidelines.md; docs/design-system.md; package.json;
  src/app/globals.css; src/components/system-trace.tsx; browser screenshots and
  `/tmp/portfolio-lighthouse-final.json` inspected 2026-08-05
- Updated: 2026-08-05

## Public identity surface

Public handles are `github.com/SebasChicaiza`, `linkedin.com/in/sebastian-chicaiza`,
and `sebastian.erazo275@gmail.com`. The CV also carries a phone number and city —
those are CV-only and are not automatically site content.

- Evidence: ../career-ops/cv.md (header); AGENTS.md ("Content Truth")
- Updated: 2026-08-05

## Related repos, and the wall between them

`~/nexi-system/` (nexi, gtm-nexi, landing-nexal) and `../career-ops` are read-only
neighbours from here: useful for facts and for design conventions, never imported
and never modified from this repo. `landing-nexal` is the closest stylistic
reference (Next.js marketing site, same author).

- Evidence: AGENTS.md (header); ~/nexi-system/CLAUDE.md (workspace router)
- Updated: 2026-08-05

## Skills are vendored, not inherited

Skill discovery does not cross workspaces: `~/nexi-system/.claude/skills/` is a
different directory tree and is **not** visible from `~/sebasfreelance/`. So the
twelve skills in `.agents/skills/` are copies taken on 2026-08-05, not symlinks
out of nexi-system. The repo is self-contained and stays that way when cloned.

The cost is drift: upgrading `ui-ux-pro-max` in nexi-system does not upgrade it
here. Re-copy deliberately when that matters.

- Evidence: .agents/skills/ (12 real directories); .claude/skills/ +
  .codex/skills/ (symlinks into .agents/skills)
- Updated: 2026-08-05

## Two versions of ui-ux-pro-max exist; this repo has the newer one

`~/nexi-system/.claude/skills/ui-ux-pro-max` (67 styles, 161 palettes, 57 font
pairings, 25 charts, 21 stacks, 1.8M) is a later build than
`landing-nexal/.agents/skills/ui-ux-pro-max` (50/21/50/20/9, 564K). This repo
copied the workspace-level one. Verified running:
`python3 scripts/search.py "<query>" --domain style`.

- Evidence: both SKILL.md descriptions; `diff -rq` between the two trees;
  search.py executed successfully 2026-08-05
- Updated: 2026-08-05

## seo-audit arrived without its baseline

The copy came from `landing-nexal`, whose `references/gsc-baseline-2026-07.md`
is that site's Search Console data. It was deleted on copy — this site has no
baseline and no Search Console property yet.

- Evidence: .agents/skills/seo-audit/references/ (two files, no gsc-baseline);
  ~/nexi-system/landing-nexal/.claude/skills/seo-audit/references/
- Updated: 2026-08-05
