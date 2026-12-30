# Decisions

## The portfolio is a separate repo, not a page inside landing-nexal
Nexal Forge's landing site sells Nexi to businesses; this site presents
Sebastian to hiring teams first and freelance prospects second. Different
audience, different claim, different lifecycle — folding one into the other
would make Sebastian look unavailable for employment. It also keeps the
personal site out of the company repo's deploy path.

- Evidence: ~/nexi-system/landing-nexal/CLAUDE.md ("The 'Nexi' positioning");
  AGENTS.md ("What This Site Is")
- Updated: 2026-08-05

## Adopted the nexi/gtm-nexi agent contract shape
`AGENTS.md`/`CLAUDE.md`/`CODEX.md` byte-identical, plus `memory/` with
current-truth / decisions / pitfalls / workflows / open-questions / dreams, plus
`.agents/skills/` canonical with `.claude/` and `.codex/` symlinks. Reason: the
author already runs three repos on this convention, so an agent session that
starts here behaves the same way it does there, and memory maintenance uses the
same two skills.

- Evidence: ~/nexi-system/gtm-nexi/AGENTS.md; ~/nexi-system/nexi/memory/MEMORY.md;
  ~/nexi-system/nexi/.claude/skills/ (symlink layout)
- Updated: 2026-08-05

## Career facts stay out of memory
`../career-ops/cv.md` remains the baseline, while the author-approved 2026-08-05
portfolio brief is newer where it adds facts the CV omits. Approved site content
is encoded in typed data so the application can render it; memory keeps pointers
and scope decisions, not another résumé summary.

- Evidence: memory/current-truth.md ("Career facts are owned elsewhere");
  AGENTS.md ("Content Truth"); src/data/portfolio.ts
- Updated: 2026-08-05

## Hiring teams are the primary reader
The author explicitly selected the job-search brief over the scaffold's earlier
freelance-first assumption. The hero is Sebastian, availability is above the
fold, Nexal Forge appears once as the vehicle for client delivery, and the site
has no services, pricing, or client-acquisition CTA.

- Evidence: author confirmation in the 2026-08-05 build session; AGENTS.md;
  src/app/page.tsx
- Updated: 2026-08-05

## Redline Editorial is the approved visual system
The author approved a technical, premium, minimal black/red/white direction,
dark by default and English-only for the first version. The committed expression
uses oversized type, mono system labels, precision rules, warm-white light mode,
content-led architecture diagrams, and motion that behaves like a system signal:
scroll reveals below the fold, flow arrows after diagrams enter the viewport,
and a hero trace that animates only on interaction.

- Evidence: author confirmation in the 2026-08-05 build session;
  docs/brand-guidelines.md; docs/design-system.md; src/app/globals.css;
  src/components/system-trace.tsx
- Updated: 2026-08-05

## Static export over application infrastructure
The portfolio uses Next.js App Router with static export, typed repository data,
and native document navigation. There is no backend, database, CMS, analytics,
or client router needed for content navigation. A small inline controller owns
the persisted theme preference without hydrating the page.

- Evidence: next.config.ts; src/data/portfolio.ts;
  src/components/theme-toggle.tsx; `pnpm build` route output on 2026-08-05
- Updated: 2026-08-05

## Skills vendored as copies, not symlinked across workspaces
Skill discovery does not reach from `~/sebasfreelance/` into `~/nexi-system/`,
so linking would have failed outright; and even if it worked, a symlink out of
the repo breaks the moment this is cloned to another machine. Copies keep the
repo standalone. Accepted cost: upgrades in nexi-system do not propagate here.

- Evidence: .agents/skills/ (real directories); memory/current-truth.md
  ("Skills are vendored, not inherited")
- Updated: 2026-08-05

## Skill set chosen for a portfolio, not copied wholesale
Installed: ui-ux-pro-max, frontend-design, ui-styling, design-system, brand,
web-design-guidelines, vercel-react-best-practices, agent-browser, seo-audit,
plus repo-local case-study. Deliberately skipped: `design` (a 356K umbrella that
re-covers brand + design-system + banner + slides), `banner-design` (ad/social
banner work, and its SKILL.md depends on `ai-artist`/`ai-multimodal` which are
not installed anywhere here — it would half-work), `slides` (presentations, not
a website), and nexi's runtime skills (`validation`, `evidence-integrity`,
`tenant-onboarding`, `multilingual-architecture-guardrails`,
`real-behavior-test-integrity`) which encode Nexi runtime rules that mean
nothing here.

- Evidence: .agents/skills/ listing; ~/nexi-system/.claude/skills/banner-design/SKILL.md
  ("Uses ui-ux-pro-max, frontend-design, ai-artist, ai-multimodal skills")
- Updated: 2026-08-05

## case-study is a repo-local skill, written not copied
The Content Truth section of AGENTS.md is the highest-stakes rule here, and a
rule that only exists as prose gets skipped under deadline. `case-study` turns it
into a procedure — check the CV, identify the artifact, mark every sentence
cv/artifact/unsourced — so writing copy has a checklist attached.

- Evidence: .agents/skills/case-study/SKILL.md; AGENTS.md ("Content Truth")
- Updated: 2026-08-05

## Contracts scaffolded before any code
The rules that matter for a portfolio — no invented metrics, no client
confidentiality leaks, no unrequested tracking — are hardest to retrofit once
copy exists. Writing them first means the first content pass is already
constrained.

- Evidence: AGENTS.md ("Content Truth", "Execution Safety"); empty app tree
- Updated: 2026-08-05

## Positioning is end-to-end product engineer
The hero and metadata describe the full path: understand the business, design the solution, deliver it working.
Nurburg Imports is credited as a two-person project.
- Evidence: src/data/site.ts; src/data/portfolio.ts; docs/brand-guidelines.md
- Updated: 2026-12-30

## Each language has its own root layout
English lives in `src/app/(en)` and Spanish in `src/app/(es)/es`, so each page has the right `lang`. The shared
404 needs `experimental.globalNotFound`. Edit `portfolio.ts` and `portfolio.es.ts` together.
- Evidence: next.config.ts; src/components/root-document.tsx
- Updated: 2026-12-30
