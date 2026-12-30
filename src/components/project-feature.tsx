import { ArrowRight, ArrowUpRight } from "lucide-react";
import type { CSSProperties } from "react";

import type { Project } from "@/data/portfolio";
import { getContent, localePath, type Locale } from "@/data/site";

export function ProjectFeature({
  project,
  index,
  locale,
}: {
  project: Project;
  index: number;
  locale: Locale;
}) {
  const { work } = getContent(locale).copy;
  const href = localePath(locale, `/work/${project.slug}/`);

  return (
    <article
      className="project-feature group relative border-t border-border py-12 last:border-b md:py-16"
      data-reveal
      style={{ "--reveal-delay": `${index * 70}ms` } as CSSProperties}
    >
      <div className="section-grid items-start">
        <div className="md:col-span-2">
          <span className="project-feature__index mono-label text-accent">
            / {String(index + 1).padStart(2, "0")}
          </span>
        </div>

        <div className="md:col-span-5">
          <div className="mb-4 flex flex-wrap items-center gap-3">
            <span className="mono-label text-muted-foreground">
              {project.status}
            </span>
            <span className="size-1 rounded-full bg-accent" aria-hidden="true" />
            <span className="mono-label text-muted-foreground">
              {project.date}
            </span>
          </div>
          <h3 className="mb-4 text-4xl font-semibold leading-none tracking-[-0.045em] md:text-6xl">
            <a
              href={href}
              className="project-feature__title transition-colors duration-150 group-hover:text-accent"
            >
              {project.title}
            </a>
          </h3>
          <p className="mb-0 max-w-xl text-muted-foreground">{project.summary}</p>
        </div>

        <div className="md:col-span-5 md:pl-6">
          <p className="mb-6 max-w-lg font-display text-2xl font-medium leading-tight tracking-[-0.025em] md:text-3xl">
            “{project.argument}”
          </p>
          <div className="mb-8 flex flex-wrap gap-x-4 gap-y-2">
            {project.technologies.slice(0, 4).map((technology) => (
              <span
                key={technology}
                className="mono-label text-muted-foreground"
              >
                {technology}
              </span>
            ))}
          </div>
          <a
            href={href}
            className="inline-flex min-h-11 items-center gap-2 font-medium text-foreground transition-colors duration-150 hover:text-accent"
          >
            {work.open}
            <ArrowRight
              aria-hidden="true"
              className="size-4 transition-transform duration-200 group-hover:translate-x-1"
            />
          </a>
          {project.url ? (
            <a
              href={project.url}
              target="_blank"
              rel="noreferrer"
              className="ml-5 inline-flex min-h-11 items-center gap-1.5 text-muted-foreground transition-colors duration-150 hover:text-foreground"
            >
              {work.visitSite}
              <ArrowUpRight aria-hidden="true" className="size-3.5" />
            </a>
          ) : null}
        </div>
      </div>
    </article>
  );
}
