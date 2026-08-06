---
name: session-wrapup
description: Use at the end of a working session or change in portfolio-sebas to produce a concise Memory candidates section with durable facts learned, proposed memory edits, and stale-memory observations. Optional when nothing durable was learned.
---

# Session Wrap-Up

Use at the end of a session or substantial change when the work may have produced
durable knowledge about this site. Skip it when nothing durable was learned.

## Output

Add a `Memory candidates` section to the final report or commit message:

```md
## Memory candidates
- Facts learned: ...
- Memory edits proposed: ...
- Stale memory or contract lines observed: ...
```

Use `none` for categories with no candidate.

## Rules

- Every proposed addition, edit, or deletion must cite evidence: commit hash,
  file path, command output, or a deployed URL you actually loaded.
- Do not turn guesses into memory. Put unresolved assumptions in
  `memory/open-questions.md`.
- Apply small, scoped memory edits in the same commit when the work directly
  supports them. Otherwise list them as candidates for the next dream pass.
- Always-binding rules belong in `AGENTS.md`/`CLAUDE.md`/`CODEX.md`, not `memory/`.
- Career facts (roles, dates, projects) belong to `../career-ops/cv.md`. If the
  session revealed one, note that the CV needs updating — do not copy it here.
- Every memory line carries `- Evidence:` and `- Updated: YYYY-MM-DD`.
- If there are no durable learnings, write `Memory candidates: none`.
