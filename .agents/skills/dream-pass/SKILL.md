---
name: dream-pass
description: Run a periodic memory-maintenance pass for portfolio-sebas: sweep memory and contracts for contradictions against git and source, find repeated patterns, classify findings, and produce one evidence-backed change with a dated report in memory/dreams/.
---

# Dream Pass

A periodic (e.g. after every few working sessions, or when memory feels stale)
maintenance pass. The output is one reviewable change: `memory/` edits, contract
edits if needed, and a dated report in `memory/dreams/`. Never auto-apply without
review.

## Inputs

- `git log` since the last dated report in `memory/dreams/`.
- Current `memory/` files, the root contracts, and the README.
- `Memory candidates` sections from recent commits.
- The live site, if one is deployed.

## Process

1. Contradiction sweep first, every pass: compare `memory/` and the contracts
   against repo truth from git, source, `package.json`, and the README. The
   highest-value things to re-verify are the ones that move: stack and scripts,
   what is actually deployed, and which case studies are cleared to publish.
2. Cross-check the site's factual claims against `../career-ops/cv.md`. A stale
   role, date, or project on a live portfolio is the most expensive error this
   repo can ship.
3. Pattern sweep: repeated mistakes, re-explanations, or workflows. A pattern
   claim needs at least two concrete occurrences.
4. Classify every finding: memory edit, contract edit, content fix, skill,
   README fix, or no-op.
5. Prefer graduation over accumulation. A finding that recurs in two consecutive
   reports should graduate to a check or a contract rule.
6. Delete first: remove stale, duplicate, or unproven memories, or demote them to
   `memory/open-questions.md`.

## Report Format

Create `memory/dreams/YYYY-MM-DD-<slug>.md`:

```md
# Dream Pass - YYYY-MM-DD

## Inputs
## Contradiction Sweep
## Pattern Sweep
## Classified Findings
## Changes Proposed
## Repeat Findings Count
## Memory Candidates Consumed
```

Every proposed change cites evidence: commit hash, file path, command output, or
a URL you loaded. If no change is needed, say so explicitly.

## Grounding Rules

- Do not cite raw belief as evidence. Prefer git commits and source paths.
- Treat evidence-free memories as suspect.
- Do not duplicate the README; memory links to it and records what was learned.
- Never promote a marketing claim to truth. Copy on the site is a claim about a
  real person and must trace to the CV or a shipped artifact.
