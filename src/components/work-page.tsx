import type { Metadata } from "next";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { notFound } from "next/navigation";

import { ArchitectureDiagram } from "@/components/architecture-diagram";
import { getContent, localePath, type Locale } from "@/data/site";

export function workParams(locale: Locale) {
  return getContent(locale).featured.map(({ slug }) => ({ slug }));
}

export function workMetadata(locale: Locale, slug: string): Metadata {
  const { copy, featured } = getContent(locale);
  const project = featured.find((item) => item.slug === slug);

  if (!project) {
    return {};
  }

  const path = `/work/${slug}/`;
  return {
    title: project.title,
    description: project.summary,
    alternates: {
      canonical: localePath(locale, path),
      languages: {
        en: localePath("en", path),
        es: localePath("es", path),
        "x-default": localePath("en", path),
      },
    },
    openGraph: {
      title: `${project.title} — Sebastian Chicaiza`,
      description: project.summary,
      type: "article",
      locale: copy.meta.ogLocale,
      url: localePath(locale, path),
    },
  };
}

export function WorkPage({ locale, slug }: { locale: Locale; slug: string }) {
  const { copy, featured } = getContent(locale);
  const project = featured.find((item) => item.slug === slug);

  if (!project?.caseStudy) {
    notFound();
  }

  const currentIndex = featured.findIndex((item) => item.slug === project.slug);
  const nextProject = featured[(currentIndex + 1) % featured.length];
  const sections = [
    project.caseStudy.problem,
    project.caseStudy.constraint,
    project.caseStudy.decision,
    project.caseStudy.outcome,
  ];

  return (
    <main id="main-content" tabIndex={-1}>
      <article>
        <header className="site-shell pb-20 pt-12 md:pb-28 md:pt-20">
          <a
            href={localePath(locale, "/#work")}
            className="mono-label mb-14 inline-flex min-h-11 items-center gap-2 text-muted-foreground transition-colors duration-150 hover:text-foreground"
          >
            <ArrowLeft aria-hidden="true" className="size-4" />
            {copy.study.back}
          </a>

          <div className="section-grid items-end">
            <div className="md:col-span-8">
              <p className="eyebrow">{project.kicker}</p>
              <h1 className="mb-8 max-w-[11ch] font-display text-[clamp(3.7rem,10vw,9rem)] font-bold leading-[0.85] tracking-[-0.07em]">
                {project.title}
                <span className="text-accent">.</span>
              </h1>
              <p className="body-large mb-0">{project.caseStudy.intro}</p>
            </div>

            <dl className="surface-panel mt-8 grid gap-5 p-5 md:col-span-4 md:mt-0 md:p-7">
              <div>
                <dt className="mono-label mb-1.5 text-muted-foreground">{copy.study.status}</dt>
                <dd className="m-0">{project.status}</dd>
              </div>
              <div>
                <dt className="mono-label mb-1.5 text-muted-foreground">{copy.study.date}</dt>
                <dd className="m-0">{project.date}</dd>
              </div>
              <div>
                <dt className="mono-label mb-1.5 text-muted-foreground">{copy.study.role}</dt>
                <dd className="m-0">{project.role}</dd>
              </div>
              {project.location ? (
                <div>
                  <dt className="mono-label mb-1.5 text-muted-foreground">
                    {copy.study.context}
                  </dt>
                  <dd className="m-0">{project.location}</dd>
                </div>
              ) : null}
              {project.url ? (
                <div className="border-t border-border pt-4">
                  <a
                    href={project.url}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex min-h-11 items-center gap-2 font-medium transition-colors duration-150 hover:text-accent"
                  >
                    {copy.work.visitProject}
                    <ArrowUpRight aria-hidden="true" className="size-4" />
                  </a>
                </div>
              ) : null}
            </dl>
          </div>
        </header>

        <section className="border-y border-border bg-surface/50 py-10 md:py-16">
          <div className="site-shell" data-reveal>
            <ArchitectureDiagram
              type={project.caseStudy.diagram}
              locale={locale}
            />
          </div>
        </section>

        <div className="site-shell section-space">
          <div className="grid gap-20 md:gap-28">
            {sections.map((paragraphs, index) => (
              <section
                key={copy.study.sections[index]}
                className="section-grid"
                data-reveal
              >
                <div className="md:col-span-3">
                  <h2 className="eyebrow">{copy.study.sections[index]}</h2>
                  <span className="mono-label text-muted-foreground">
                    / {String(index + 1).padStart(2, "0")}
                  </span>
                </div>
                <div className="reading-measure space-y-6 text-lg leading-relaxed text-muted-foreground md:col-span-7 md:col-start-5 md:text-xl">
                  {paragraphs.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>
              </section>
            ))}
          </div>

          <blockquote className="redline-panel my-24 md:my-36" data-reveal>
            <p className="mb-0 max-w-5xl font-display text-[clamp(2rem,5vw,5rem)] font-semibold leading-[1.02] tracking-[-0.05em]">
              “{project.caseStudy.decisionQuote}”
            </p>
          </blockquote>

          <section className="border-t border-border pt-8" data-reveal>
            <h2 className="mono-label mb-6 text-muted-foreground">{copy.study.builtWith}</h2>
            <ul className="m-0 flex list-none flex-wrap gap-2 p-0">
              {project.technologies.map((technology) => (
                <li
                  key={technology}
                  className="border border-border px-3 py-2 text-sm text-muted-foreground"
                >
                  {technology}
                </li>
              ))}
            </ul>
          </section>
        </div>

        <nav
          aria-label={copy.study.navLabel}
          className="border-t border-border bg-foreground text-background"
        >
          <a
            href={localePath(locale, `/work/${nextProject.slug}/`)}
            className="site-shell group flex min-h-56 items-center justify-between gap-8 py-16"
          >
            <div>
              <span className="mono-label mb-4 block opacity-55">{copy.study.next}</span>
              <span className="font-display text-4xl font-semibold tracking-[-0.045em] md:text-6xl">
                {nextProject.title}
              </span>
            </div>
            <ArrowRight
              aria-hidden="true"
              className="size-8 shrink-0 text-accent-inverted transition-transform duration-200 group-hover:translate-x-2 md:size-12"
            />
          </a>
        </nav>
      </article>
    </main>
  );
}
