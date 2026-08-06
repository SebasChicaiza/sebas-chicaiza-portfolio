# Workflows

Validated commands only. A command earns a place here after it has been run in
this repo and worked; until then it belongs in
[open-questions.md](open-questions.md).

## Contract sync check
The root contracts must stay byte-identical: `AGENTS.md`, `CLAUDE.md`, `CODEX.md`.
After editing any one, copy it to the other two.

- Command: `diff -q AGENTS.md CLAUDE.md && diff -q AGENTS.md CODEX.md`
- Evidence: AGENTS.md (header); verified on the 2026-08-05 scaffold commit
- Updated: 2026-08-05

## UI/UX design search
`ui-ux-pro-max` is a searchable CSV database, not prose. Query it instead of
guessing at styles, palettes, or font pairings.

- Command: `cd .agents/skills/ui-ux-pro-max && python3 scripts/search.py "<query>" --domain style --max-results 5`
- Notes: `--domain` accepts style, color, chart, landing, product, ux,
  typography, icons, gsap, react, web, google-fonts. `--stack nextjs` (and 21
  others) gives stack-specific results. Bare positional queries with extra words
  need quoting — unquoted words are parsed as arguments and error out.
- Evidence: run 2026-08-05, `--domain style` returned results; `scripts/search.py --help`
- Updated: 2026-08-05

## Browser verification of a UI change
`AGENTS.md` says a UI change is unverified until looked at. `agent-browser` is
the tool for it, and the CLI is installed globally.

- Command: `agent-browser open <url>` then `agent-browser snapshot -i`, then
  `agent-browser screenshot`
- Evidence: `which agent-browser` -> ~/.local/share/pnpm/agent-browser;
  .agents/skills/agent-browser/SKILL.md
- Updated: 2026-08-05

## Hydration regression check
Run the development server through `localhost`, save `theme=light`, clear the
browser console, and reload. Verify the root is light, the toggle announces the
dark-theme action, reveal motion initializes after hydration, and the console
contains no hydration mismatch. Repeat once without a saved theme for the dark
default.

- Commands: `pnpm dev`; agent-browser against `http://localhost:3000`; set or
  remove `localStorage.theme`; reload; inspect `console` and `errors`
- Evidence: src/app/layout.tsx; src/components/theme-toggle.tsx;
  src/components/motion-controller.tsx; checks passed 2026-08-06
- Updated: 2026-08-06

## Skill symlink check
`.agents/skills/` is canonical; `.claude/skills/` and `.codex/skills/` are
symlinks into it. A copied directory instead of a symlink means the two harnesses
drift apart.

- Command: `ls -l .claude/skills .codex/skills`
- Evidence: .claude/skills/ (symlinks); ~/nexi-system/nexi/.claude/skills/ (same
  layout)
- Updated: 2026-08-05

## Build and lint
Install with pnpm, then run typecheck, lint, and production build. The build must
list `/`, `/_not-found`, and all three `/work/[slug]` pages as static or SSG.

- Commands: `pnpm install`; `pnpm typecheck`; `pnpm lint`; `pnpm build`
- Evidence: package.json; all four commands passed 2026-08-05
- Updated: 2026-08-05

## Serve the static export locally
Use the exported `out/` tree for browser and Lighthouse checks rather than
claiming that development-server output proves the deployable artifact.

- Command: `python3 -m http.server 3000 --directory out`
- Evidence: served and loaded at `http://127.0.0.1:3000` with agent-browser on
  2026-08-05
- Updated: 2026-08-05

## Lighthouse validation
Run Lighthouse against the exported local site. After the copy and motion pass,
the validated baseline is 90 performance, 100 accessibility, 100 best
practices, 100 SEO, LCP 3.5s, CLS 0, and TBT 70ms. Lighthouse warns that Node
22.19+ is preferred; it still completed on the current Node 22.16 runtime.

- Command: `pnpm dlx lighthouse http://127.0.0.1:3000 --quiet --chrome-path=<chromium> --chrome-flags="--headless --no-sandbox" --only-categories=performance,accessibility,best-practices,seo --output=json --output-path=<report>`
- Evidence: `/tmp/portfolio-lighthouse-final.json` generated 2026-08-05
- Updated: 2026-08-05

## Session end
When a session learns something durable, run the `session-wrapup` skill and end
with a `Memory candidates` section; apply scoped edits to `memory/` in the same
commit. Batch maintenance runs through the `dream-pass` skill.

- Evidence: .agents/skills/session-wrapup/SKILL.md; AGENTS.md ("Memory Protocol")
- Updated: 2026-08-05
