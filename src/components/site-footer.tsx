import { ArrowUpRight } from "lucide-react";

import { profile } from "@/data/portfolio";

export function SiteFooter() {
  return (
    <footer className="border-t border-border py-8">
      <div className="site-shell flex flex-col gap-5 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
        <p className="mb-0">© 2026 Sebastian Chicaiza · Quito, Ecuador</p>
        <div className="flex flex-wrap gap-x-5 gap-y-2">
          <a
            className="inline-flex min-h-11 items-center gap-1.5 transition-colors hover:text-foreground"
            href={profile.github}
            target="_blank"
            rel="noreferrer"
          >
            GitHub <ArrowUpRight aria-hidden="true" className="size-3.5" />
          </a>
          <a
            className="inline-flex min-h-11 items-center gap-1.5 transition-colors hover:text-foreground"
            href={profile.linkedin}
            target="_blank"
            rel="noreferrer"
          >
            LinkedIn <ArrowUpRight aria-hidden="true" className="size-3.5" />
          </a>
        </div>
      </div>
    </footer>
  );
}
