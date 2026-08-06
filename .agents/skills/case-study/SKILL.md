---
name: case-study
description: Write or review a portfolio case study for portfolio-sebas so every claim traces to a real artifact. Use when adding or editing project/work pages, the homepage proof section, the about page, or any copy that names a client, a metric, a date, or a technology.
---

# Case Study

A portfolio case study is a factual claim about a real person and real client
work. This skill exists so writing one cannot quietly invent proof. It
operationalizes the Content Truth section of `AGENTS.md` — read that first; this
is the procedure, not the rule.

## Before writing

1. Open `../career-ops/cv.md` and find the entry. Role, employer, dates, and
   stack come from there verbatim — never from memory or from an earlier draft
   of the site.
2. Identify the artifact behind each claim: a repo, a deployed URL, a shipped
   feature, a document. A claim with no artifact does not go on the page.
3. Check `memory/open-questions.md` for whether this client is cleared to be
   named at all. If publishing depth has not been confirmed for that client,
   ask before writing — do not guess a safe level of detail.

## Structure that works

Lead with the problem in the client's language, not the stack. Then:

- **Context** — what the business does, what was breaking, why it mattered.
- **Constraint** — the thing that made it hard. This is the part that proves
  engineering judgment; a case study without a real constraint reads as a
  feature list.
- **What was built** — architecture shape and the decisions inside it. Name the
  trade-off you took and the one you rejected.
- **Outcome** — what changed. Only what you can point at.

Two to four paragraphs beats a wall. A reader deciding whether to hire is
scanning for whether you have seen their problem before.

## Claim rules

- **Numbers**: only from the CV or a measurement you can name. "Recovered ~40
  hours of team effort" is in the CV and is fair. "Cut costs 60%" invented for
  rhythm is not, ever.
- **Clients**: publish outcomes and architecture shape. Never credentials,
  internal URLs, unreleased pricing, private repo contents, or screenshots
  holding real customer data.
- **Superlatives**: drop them. "Designed a four-layer authorization model with
  permission versioning and audit events" outperforms "built a world-class
  security system" with exactly the reader you want.
- **Tense and status**: shipped work is past tense with a date; in-progress work
  says so. A project that is live says live only if you loaded the URL.
- **Attribution**: on team or co-founded work, say what *you* owned. Claiming a
  team's whole scope is the failure mode that gets caught in an interview.

## Reviewing an existing case study

Walk every sentence and mark it `cv` (traceable to the CV), `artifact` (points
at something loadable), or `unsourced`. Every `unsourced` sentence gets a source
or gets cut. Then re-read the page as a prospective client who has never heard
of Sebastian: does it say what he does, show that he has done it, and make
contact obvious?

## After writing

If the work established something durable — a client cleared for publication, a
confirmed metric, a decision about depth — run `session-wrapup` and record it
with Evidence and Updated lines. If the CV turned out to be stale, say so; fix
it in `../career-ops`, not here.
