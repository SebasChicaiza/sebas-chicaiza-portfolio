# Agent Memory Index

Read this file at session start. Open topic files only when they are relevant to
the current task.

- [current-truth.md](current-truth.md): what this repo is right now — implemented site, audience, approved content scope, and source boundaries.
- [decisions.md](decisions.md): the load-bearing decisions and why each was made.
- [pitfalls.md](pitfalls.md): traps and bugs already hit, and the signal or rule that avoids each one.
- [workflows.md](workflows.md): validated commands and the build/check flow.
- [open-questions.md](open-questions.md): unvalidated assumptions that are explicitly not truth.
- [dreams/](dreams/README.md): dated memory-maintenance reports.

Rules of use:
- Trust only memory claims with Evidence and Updated lines.
- If memory conflicts with repo truth (git, source, `package.json`), trust the repo and report the conflict.
- Do not add always-binding rules here; they belong in AGENTS.md/CLAUDE.md/CODEX.md.
- Do not duplicate the README here; link to it and record what was learned.
- Career facts use `../career-ops/cv.md` as the baseline plus explicitly approved newer site content; they do not belong in memory. Record here only what is true about *the site* and its source boundaries.
