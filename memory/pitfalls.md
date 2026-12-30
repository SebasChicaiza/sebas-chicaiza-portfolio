# Pitfalls

Traps and bugs already hit in this repo, each with the signal that avoids it.
One entry per pitfall, in this shape:

```md
## Short statement of what went wrong
What happened, concretely, and what it cost.
- Avoiding signal: the check, rule, or pattern that catches it next time.
- Evidence: commit hash; file path; test output
- Updated: YYYY-MM-DD
```

Only record something after it has actually bitten. A hypothetical belongs in
[open-questions.md](open-questions.md); a permanent rule belongs in `AGENTS.md`.

## Tailwind scanned vendored skill examples
Tailwind's automatic source discovery included `.agents/skills/` and emitted
demonstration utilities, producing a roughly 65KB stylesheet. Explicitly using
`source(none)` and `@source "../"` from `src/app/globals.css` reduced it to about
30KB.

- Avoiding signal: check generated CSS size after adding large documentation or
  vendored tool trees; keep Tailwind's source scope limited to application code.
- Evidence: src/app/globals.css; `wc -c out/_next/static/chunks/*.css` returned
  30505 after the fix on 2026-08-05
- Updated: 2026-08-05

## An unlayered anchor rule defeated semantic color utilities
Global `a { color: inherit }` lived outside Tailwind's cascade layers and
overrode the inverted contact button's explicit text color, causing a Lighthouse
contrast failure. Moving the rule into `@layer base` restored utility priority.

- Avoiding signal: base element defaults belong in `@layer base`; inspect
  computed styles when a semantic token appears correct but Lighthouse disagrees.
- Evidence: src/app/globals.css; Lighthouse accessibility improved from 96 to
  100 on 2026-08-05
- Updated: 2026-08-05

## Above-the-fold autonomous animation delayed LCP
The initial staggered reveal made hero content become a late LCP candidate under
mobile throttling. A later pass showed that even autonomous transform/opacity
loops on the adjacent hero system graphic could reproduce the regression,
dropping Lighthouse from 90 to 81. Hero motion now starts on hover/press, and
below-fold flow animations are not assigned until their section becomes visible.

- Avoiding signal: do not run autonomous animation above the fold on initial
  load, and do not leave below-fold CSS animations merely paused—assign them
  only after intersection. Measure LCP before keeping any hero choreography.
- Evidence: src/app/page.tsx; src/app/globals.css;
  `/tmp/portfolio-lighthouse-final5.json`;
  `/tmp/portfolio-lighthouse-final-motion-copy.json`;
  `/tmp/portfolio-lighthouse-final.json`
- Updated: 2026-08-05

## Pre-hydration DOM mutations caused React attribute mismatches
Inline scripts changed the root theme class, theme-toggle attributes, and
`data-visible` markers before React hydrated in development. React then compared
the server tree with already-mutated DOM and reported mismatched attributes.
The pre-paint theme class remains the only intentional early mutation and the
root carries `suppressHydrationWarning`; toggle synchronization and reveal
observation now run from client effects after hydration.

- Avoiding signal: do not let inline scripts mutate attributes on React-owned
  descendants before hydration. Reproduce with a saved light theme in `next
  dev`, clear the browser console, reload, and check for hydration warnings.
- Evidence: user-provided Next.js hydration trace; src/app/layout.tsx;
  src/components/theme-toggle.tsx; src/components/motion-controller.tsx;
  agent-browser development-console check on 2026-08-06
- Updated: 2026-08-06

## Next dev appended generated rules to the root contract
Next.js 16.3 added a generated rules block to `AGENTS.md` when the development
server started, immediately breaking the required byte parity with `CLAUDE.md`
and `CODEX.md`. Setting `agentRules: false` prevents the framework from editing
the repository contract.

- Avoiding signal: keep `agentRules: false` in `next.config.ts` and run the
  contract diff after starting the development server.
- Evidence: Next development-server output on 2026-08-06; next.config.ts;
  `diff -q AGENTS.md CLAUDE.md && diff -q AGENTS.md CODEX.md`
- Updated: 2026-08-06

## Moving routes left stale generated types
After moving `page.tsx` files, the type check failed on the old paths inside `.next`.
- Avoiding signal: when errors point to `.next/**/validator.ts`, delete `.next/types` and `.next/dev/types`, then
  build again.
- Evidence: build output 2026-12-30
- Updated: 2026-12-30
