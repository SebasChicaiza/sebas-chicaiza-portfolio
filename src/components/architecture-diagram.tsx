import { ArrowDown, ArrowRight, Check, ShieldCheck } from "lucide-react";

type DiagramType = "quotation" | "agent" | "migration";

const boxClass =
  "diagram-node flex min-h-14 items-center justify-center border border-border bg-background px-3 py-3 text-center font-mono text-[0.68rem] font-medium uppercase leading-snug tracking-[0.08em] text-muted-foreground";

function QuotationDiagram() {
  const contexts = [
    "Customer",
    "Vehicle",
    "Garage",
    "Organization",
    "Pricing profile",
  ];

  return (
    <div className="grid gap-6">
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-5">
        {contexts.map((context) => (
          <div key={context} className={boxClass}>
            {context}
          </div>
        ))}
      </div>
      <span className="flow-arrow flow-arrow--down mx-auto inline-flex text-accent">
        <ArrowDown aria-hidden="true" className="size-5" />
      </span>
      <div className="diagram-gate mx-auto w-full max-w-lg border border-accent bg-accent/8 p-5 text-center">
        <p className="mono-label mb-2 text-accent">Quotation snapshot</p>
        <p className="mb-0 text-sm text-muted-foreground">
          Resolved relationships + preserved calculation
        </p>
      </div>
      <span className="flow-arrow flow-arrow--down mx-auto inline-flex text-accent">
        <ArrowDown aria-hidden="true" className="size-5" />
      </span>
      <div className="mx-auto flex min-h-16 w-full max-w-lg items-center justify-center gap-3 bg-foreground px-5 text-center text-background">
        <ShieldCheck aria-hidden="true" className="size-5 shrink-0 text-accent-strong" />
        <span className="font-mono text-xs font-semibold uppercase tracking-[0.08em]">
          Finalized · immutable · reproducible
        </span>
      </div>
    </div>
  );
}

function AgentDiagram() {
  const steps = ["Plan", "Govern", "Execute", "Reflect", "Respond"];

  return (
    <div>
      <div className="grid gap-2 md:grid-cols-[1fr_auto_1fr_auto_1fr_auto_1fr_auto_1fr] md:items-center">
        {steps.map((step, index) => (
          <div key={step} className="contents">
            <div
              className={`${boxClass} ${
                step === "Govern" || step === "Execute"
                  ? "border-accent text-foreground"
                  : ""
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
        <p className="mono-label mb-2 text-accent">Proof gate</p>
        <p className="mb-0 text-sm text-muted-foreground">
          A confirmation can pass only when the tool result proves the external
          action succeeded.
        </p>
      </div>
    </div>
  );
}

function MigrationDiagram() {
  return (
    <div className="grid items-stretch gap-3 md:grid-cols-[1fr_auto_1.25fr_auto_1fr] md:items-center">
      <div className={boxClass}>DigitalOcean production</div>
      <span className="flow-arrow flow-arrow--down mx-auto inline-flex text-accent md:hidden">
        <ArrowDown aria-hidden="true" className="size-4" />
      </span>
      <span className="flow-arrow mx-auto hidden text-accent md:inline-flex">
        <ArrowRight aria-hidden="true" className="size-4" />
      </span>
      <div className="diagram-gate border border-accent bg-accent/8 p-5 text-center">
        <p className="mono-label mb-3 text-accent">Continuity boundary</p>
        <ul className="m-0 grid list-none gap-2 p-0 text-sm text-muted-foreground">
          <li>Files + thousands of images</li>
          <li>~900 products + customer pages</li>
          <li>Transactional data + server configuration</li>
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
        Google Cloud · zero data loss
      </div>
    </div>
  );
}

export function ArchitectureDiagram({ type }: { type: DiagramType }) {
  return (
    <figure className="surface-panel m-0 p-5 md:p-8">
      <figcaption className="mb-8 flex items-center justify-between gap-4 border-b border-border pb-4">
        <span className="mono-label">Architecture view</span>
        <span className="mono-label text-muted-foreground">System / decision</span>
      </figcaption>
      {type === "quotation" ? <QuotationDiagram /> : null}
      {type === "agent" ? <AgentDiagram /> : null}
      {type === "migration" ? <MigrationDiagram /> : null}
    </figure>
  );
}
