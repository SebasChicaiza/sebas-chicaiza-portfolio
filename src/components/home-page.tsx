import { ArrowRight, ArrowUpRight, Mail } from "lucide-react";
import type { CSSProperties } from "react";

import { ProjectFeature } from "@/components/project-feature";
import { SystemTrace } from "@/components/system-trace";
import { profile } from "@/data/portfolio";
import { getContent, type Locale } from "@/data/site";

export function HomePage({ locale }: { locale: Locale }) {
  const { copy, featured, additional, skillGroups, education, certifications } =
    getContent(locale);

  return (
    <main id="main-content" tabIndex={-1}>
      <section className="site-shell flex min-h-[calc(100dvh-4rem)] items-center py-16 md:py-24">
        <div className="section-grid w-full items-end">
          <div className="md:col-span-8">
            <p className="eyebrow">{copy.hero.eyebrow}</p>
            <h1 className="display-title">
              Sebastian
              <span className="block text-accent">Chicaiza.</span>
            </h1>
            <p className="mb-5 max-w-3xl font-display text-xl font-medium leading-snug tracking-[-0.025em] text-foreground md:text-3xl">
              {copy.hero.lead}
            </p>
            <p className="body-large mb-9">
              {copy.hero.sub}
            </p>
            <div className="flex flex-wrap gap-3">
              <a
                href={`mailto:${profile.email}`}
                className="button-primary"
              >
                <Mail aria-hidden="true" className="size-4" />
                {copy.hero.email}
              </a>
              <a
                href={profile.github}
                target="_blank"
                rel="noreferrer"
                className="button-secondary"
              >
                GitHub
                <ArrowUpRight aria-hidden="true" className="size-4" />
              </a>
            </div>
          </div>

          <aside className="surface-panel hero-console mt-4 p-5 md:col-span-4 md:mt-0 md:p-7">
            <div className="mb-8 flex items-center justify-between gap-4 border-b border-border pb-4">
              <span className="mono-label">{copy.hero.signal}</span>
              <span className="flex items-center gap-2 text-xs font-medium text-muted-foreground">
                <span
                  className="availability-pulse size-2 rounded-full bg-accent"
                  aria-hidden="true"
                />
                {copy.hero.available}
              </span>
            </div>
            <SystemTrace locale={locale} />
            <dl className="grid gap-6">
              {copy.hero.facts.map(([term, detail]) => (
                <div key={term}>
                  <dt className="mono-label mb-2 text-muted-foreground">
                    {term}
                  </dt>
                  <dd className="m-0 leading-snug">{detail}</dd>
                </div>
              ))}
            </dl>
          </aside>
        </div>
      </section>

      <section id="work" className="section-space scroll-mt-16">
        <div className="site-shell">
          <div
            className="section-grid mb-16 items-end md:mb-24"
            data-reveal
          >
            <div className="md:col-span-7">
              <p className="eyebrow">{copy.work.eyebrow}</p>
              <h2 className="section-title mb-0">
                {copy.work.title}
              </h2>
            </div>
            <div className="md:col-span-4 md:col-start-9">
              <p className="body-large mb-0">
                {copy.work.intro}
              </p>
            </div>
          </div>

          <div>
            {featured.map((project, index) => (
              <ProjectFeature
                key={project.slug}
                project={project}
                index={index}
                locale={locale}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="section-space border-y border-border bg-surface/50">
        <div className="site-shell">
          <div className="section-grid mb-14 md:mb-20" data-reveal>
            <div className="md:col-span-7">
              <p className="eyebrow">{copy.more.eyebrow}</p>
              <h2 className="section-title mb-0">{copy.more.title}</h2>
            </div>
            <p className="body-large mb-0 md:col-span-4 md:col-start-9">
              {copy.more.intro}
            </p>
          </div>

          <div className="border-t border-border">
            {additional.map((project, index) => (
              <article
                key={project.slug}
                className="work-index-row group grid gap-4 border-b border-border py-7 md:grid-cols-12 md:items-start md:gap-6"
                data-reveal
                style={
                  {
                    "--reveal-delay": `${Math.min(index, 4) * 45}ms`,
                  } as CSSProperties
                }
              >
                <div className="md:col-span-1">
                  <span className="mono-label text-muted-foreground">
                    {String(index + featured.length + 1).padStart(2, "0")}
                  </span>
                </div>
                <div className="md:col-span-3">
                  <h3 className="work-index-row__title mb-1 text-2xl font-semibold tracking-[-0.035em]">
                    {project.title}
                  </h3>
                  <p className="mono-label mb-0 text-muted-foreground">
                    {project.status} · {project.date}
                  </p>
                </div>
                <p className="mb-0 max-w-2xl text-muted-foreground md:col-span-5">
                  {project.summary}
                </p>
                <div className="flex items-center md:col-span-3 md:justify-end">
                  {project.url ? (
                    <a
                      href={project.url}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex min-h-11 items-center gap-2 font-medium transition-colors duration-150 hover:text-accent"
                    >
                      {copy.work.visitProject}
                      <ArrowUpRight aria-hidden="true" className="size-4" />
                    </a>
                  ) : (
                    <span className="mono-label text-muted-foreground">
                      {project.kicker}
                    </span>
                  )}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="about" className="section-space scroll-mt-16">
        <div className="site-shell section-grid" data-reveal>
          <div className="md:col-span-4">
            <p className="eyebrow">{copy.about.eyebrow}</p>
            <h2 className="section-title mb-0">
              {copy.about.title}
            </h2>
          </div>
          <div className="redline-panel md:col-span-7 md:col-start-6">
            <div className="reading-measure space-y-6 text-lg leading-relaxed text-muted-foreground md:text-xl">
              {copy.about.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section-space border-y border-border bg-surface/50">
        <div className="site-shell">
          <div className="section-grid mb-16 md:mb-24" data-reveal>
            <div className="md:col-span-7">
              <p className="eyebrow">{copy.skills.eyebrow}</p>
              <h2 className="section-title mb-0">{copy.skills.title}</h2>
            </div>
            <p className="body-large mb-0 md:col-span-4 md:col-start-9">
              {copy.skills.intro}
            </p>
          </div>

          <div className="grid gap-px border border-border bg-border md:grid-cols-2">
            {skillGroups.map((group, index) => (
              <section
                key={group.title}
                className="skill-panel bg-background p-6 md:p-9"
                data-reveal
                style={{ "--reveal-delay": `${index * 55}ms` } as CSSProperties}
              >
                <h3 className="mb-7 text-2xl font-semibold tracking-[-0.035em]">
                  {group.title}
                </h3>
                <ul className="m-0 flex list-none flex-wrap gap-2 p-0">
                  {group.items.map((skill) => (
                    <li
                      key={skill}
                      className="border border-border px-3 py-1.5 text-sm text-muted-foreground"
                    >
                      {skill}
                    </li>
                  ))}
                </ul>
              </section>
            ))}
          </div>
        </div>
      </section>

      <section className="section-space">
        <div className="site-shell">
          <div className="section-grid" data-reveal>
            <div className="md:col-span-4">
              <p className="eyebrow">{copy.foundation.eyebrow}</p>
              <h2 className="section-title mb-0">{copy.foundation.title}</h2>
            </div>
            <div className="md:col-span-7 md:col-start-6">
              <section className="mb-14">
                <h3 className="mono-label mb-6 text-muted-foreground">{copy.foundation.education}</h3>
                <div className="border-t border-border">
                  {education.map((item) => (
                    <div
                      key={item.credential}
                      className="grid gap-2 border-b border-border py-6 sm:grid-cols-[1fr_auto] sm:gap-8"
                    >
                      <div>
                        <p className="mb-1 font-display text-xl font-semibold tracking-[-0.025em]">
                          {item.credential}
                        </p>
                        <p className="mb-0 text-muted-foreground">
                          {item.institution}
                        </p>
                      </div>
                      <p className="mono-label mb-0 text-muted-foreground">
                        {item.date}
                      </p>
                    </div>
                  ))}
                </div>
              </section>

              <section>
                <h3 className="mono-label mb-6 text-muted-foreground">
                  {copy.foundation.certifications}
                </h3>
                <div className="border-t border-border">
                  {certifications.map((item) => (
                    <div
                      key={item.name}
                      className="grid gap-3 border-b border-border py-6 sm:grid-cols-[1fr_auto] sm:gap-8"
                    >
                      <div>
                        <div className="mb-1 flex flex-wrap items-center gap-3">
                          <p className="mb-0 font-display text-xl font-semibold tracking-[-0.025em]">
                            {item.name}
                          </p>
                          {item.state !== "completed" ? (
                            <span
                              className={
                                item.state === "in-progress"
                                  ? "mono-label border border-accent px-2 py-0.5 text-accent"
                                  : "mono-label border border-border px-2 py-0.5 text-muted-foreground"
                              }
                            >
                              {item.state === "expired"
                                ? copy.foundation.expired
                                : copy.foundation.inProgress}
                            </span>
                          ) : null}
                        </div>
                        <p className="mb-0 text-muted-foreground">{item.detail}</p>
                      </div>
                      <p className="mono-label mb-0 text-muted-foreground">
                        {item.date}
                      </p>
                    </div>
                  ))}
                </div>
              </section>
            </div>
          </div>
        </div>
      </section>

      <section
        id="contact"
        className="scroll-mt-16 border-t border-border bg-foreground text-background"
      >
        <div className="site-shell py-20 md:py-32" data-reveal>
          <p className="mono-label mb-5 text-accent-inverted">
            {copy.contact.eyebrow}
          </p>
          <h2 className="mb-8 max-w-5xl font-display text-[clamp(3rem,8vw,8rem)] font-bold leading-[0.88] tracking-[-0.065em]">
            {copy.contact.title}
          </h2>
          <p className="mb-8 max-w-2xl text-lg opacity-70 md:text-xl">
            {copy.contact.body}
          </p>
          <div className="flex flex-wrap gap-3">
            <a
              href={`mailto:${profile.email}`}
              className="inline-flex min-h-12 items-center gap-2 bg-accent-inverted px-5 font-mono text-sm font-semibold text-accent-inverted-foreground transition-colors duration-150 hover:bg-background hover:text-foreground"
            >
              {profile.email}
              <ArrowRight aria-hidden="true" className="size-4" />
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-12 items-center gap-2 border border-background/30 px-5 font-mono text-sm font-semibold transition-colors duration-150 hover:bg-background hover:text-foreground"
            >
              LinkedIn
              <ArrowUpRight aria-hidden="true" className="size-4" />
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
