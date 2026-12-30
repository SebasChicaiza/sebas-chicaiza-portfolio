import { ArrowDown, ArrowRight, Check, ShieldCheck } from "lucide-react";

import type { DiagramType } from "@/data/portfolio";
import { getContent, type Locale, type SiteCopy } from "@/data/site";

type Copy = SiteCopy["diagram"];

const boxClass =
  "diagram-node flex min-h-14 items-center justify-center border border-border bg-background px-3 py-3 text-center font-mono text-[0.68rem] font-medium uppercase leading-snug tracking-[0.08em] text-muted-foreground";

function QuotationDiagram({ copy }: { copy: Copy["quotation"] }) {
  return (
    <div className="grid gap-6">
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-5">
        {copy.contexts.map((context) => (
          <div key={context} className={boxClass}>
            {context}
          </div>
        ))}
      </div>
      <span className="flow-arrow flow-arrow--down mx-auto inline-flex text-accent">
        <ArrowDown aria-hidden="true" className="size-5" />
      </span>
      <div className="diagram-gate mx-auto w-full max-w-lg border border-accent bg-accent/8 p-5 text-center">
        <p className="mono-label mb-2 text-accent">{copy.gate}</p>
        <p className="mb-0 text-sm text-muted-foreground">
          {copy.gateText}
        </p>
      </div>
      <span className="flow-arrow flow-arrow--down mx-auto inline-flex text-accent">
        <ArrowDown aria-hidden="true" className="size-5" />
      </span>
      <div className="mx-auto flex min-h-16 w-full max-w-lg items-center justify-center gap-3 bg-foreground px-5 text-center text-background">
        <ShieldCheck aria-hidden="true" className="size-5 shrink-0 text-accent-strong" />
        <span className="font-mono text-xs font-semibold uppercase tracking-[0.08em]">
          {copy.result}
        </span>
      </div>
    </div>
  );
}

/** A row of steps with the rule that protects them underneath. */
function FlowDiagram({
  copy,
  accent,
}: {
  copy: { steps: readonly string[]; gate: string; gateText: string };
  accent: readonly number[];
}) {
  const { steps } = copy;
  const columns =
    steps.length === 5
      ? "md:grid-cols-[1fr_auto_1fr_auto_1fr_auto_1fr_auto_1fr]"
      : "md:grid-cols-[1fr_auto_1fr_auto_1fr_auto_1fr]";

  return (
    <div>
      <div className={`grid gap-2 md:items-center ${columns}`}>
        {steps.map((step, index) => (
          <div key={step} className="contents">
            <div
              className={`${boxClass} ${
                accent.includes(index) ? "border-accent text-foreground" : ""
              }`}
            >
              {step}
            </div>
            {index < steps.length - 1 ? (
              <>
                <span className="flow-arrow flow-arrow--down mx-auto inline-flex text-accent md:hidden">
                  <ArrowDown aria-hidden="true" className="size-4" />
                </span>
                <span className="flow-arrow mx-auto hidden text-accent md:inline-flex">
                  <ArrowRight aria-hidden="true" className="size-4" />
                </span>
              </>
            ) : null}
          </div>
        ))}
      </div>
      <div className="mx-auto h-8 w-px bg-accent" aria-hidden="true" />
      <div className="diagram-gate mx-auto max-w-xl border border-accent bg-accent/8 p-5 text-center">
        <p className="mono-label mb-2 text-accent">{copy.gate}</p>
        <p className="mb-0 text-sm text-muted-foreground">
          {copy.gateText}
        </p>
      </div>
    </div>
  );
}

function MigrationDiagram({ copy }: { copy: Copy["migration"] }) {
  return (
    <div className="grid items-stretch gap-3 md:grid-cols-[1fr_auto_1.25fr_auto_1fr] md:items-center">
      <div className={boxClass}>{copy.from}</div>
      <span className="flow-arrow flow-arrow--down mx-auto inline-flex text-accent md:hidden">
        <ArrowDown aria-hidden="true" className="size-4" />
      </span>
      <span className="flow-arrow mx-auto hidden text-accent md:inline-flex">
        <ArrowRight aria-hidden="true" className="size-4" />
      </span>
      <div className="diagram-gate border border-accent bg-accent/8 p-5 text-center">
        <p className="mono-label mb-3 text-accent">{copy.gate}</p>
        <ul className="m-0 grid list-none gap-2 p-0 text-sm text-muted-foreground">
          {copy.items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </div>
      <span className="flow-arrow flow-arrow--down mx-auto inline-flex text-accent md:hidden">
        <ArrowDown aria-hidden="true" className="size-4" />
      </span>
      <span className="flow-arrow mx-auto hidden text-accent md:inline-flex">
        <ArrowRight aria-hidden="true" className="size-4" />
      </span>
      <div className={`${boxClass} gap-2 text-foreground`}>
        <Check aria-hidden="true" className="size-4 text-accent" />
        {copy.to}
      </div>
    </div>
  );
}

export function ArchitectureDiagram({
  type,
  locale,
}: {
  type: DiagramType;
  locale: Locale;
}) {
  const { study, diagram } = getContent(locale).copy;

  return (
    <figure className="surface-panel m-0 p-5 md:p-8">
      <figcaption className="mb-8 flex items-center justify-between gap-4 border-b border-border pb-4">
        <span className="mono-label">{study.diagram}</span>
        <span className="mono-label text-muted-foreground">{study.diagramNote}</span>
      </figcaption>
      {type === "quotation" ? <QuotationDiagram copy={diagram.quotation} /> : null}
      {type === "agent" ? <FlowDiagram copy={diagram.agent} accent={[1, 2]} /> : null}
      {type === "migration" ? <MigrationDiagram copy={diagram.migration} /> : null}
      {type === "marketplace" ? (
        <FlowDiagram copy={diagram.marketplace} accent={[2]} />
      ) : null}
      {type === "operations" ? (
        <FlowDiagram copy={diagram.operations} accent={[1]} />
      ) : null}
    </figure>
  );
}
