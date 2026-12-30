import { LanguageLink } from "@/components/language-link";
import { ThemeToggle } from "@/components/theme-toggle";
import { getContent, localePath, type Locale } from "@/data/site";

export function SiteHeader({ locale }: { locale: Locale }) {
  const { nav } = getContent(locale).copy;
  const navItems = [
    { label: nav.work, href: localePath(locale, "/#work") },
    { label: nav.about, href: localePath(locale, "/#about") },
    { label: nav.contact, href: localePath(locale, "/#contact") },
  ];

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-[hsl(var(--nav-bg))]">
      <div className="site-shell flex min-h-16 items-center justify-between gap-3">
        <a
          href={localePath(locale)}
          className="mono-label flex min-h-11 items-center gap-2 whitespace-nowrap"
          aria-label={nav.home}
        >
          <span className="text-accent" aria-hidden="true">
            /
          </span>
          <span>
            SC<span className="hidden sm:inline"> · 26</span>
          </span>
        </a>

        <div className="flex items-center gap-1 sm:gap-3">
          <nav aria-label={nav.label}>
            <ul className="flex list-none items-center gap-0 p-0">
              {navItems.map((item, index) => (
                // Work sits right below the hero, so phones can skip its link.
                <li
                  key={item.href}
                  className={index === 0 ? "hidden sm:block" : undefined}
                >
                  <a
                    href={item.href}
                    className="mono-label flex min-h-11 items-center whitespace-nowrap px-1.5 text-muted-foreground transition-colors duration-150 hover:text-foreground sm:px-3.5"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <LanguageLink locale={locale} label={nav.switchLabel} />
          <ThemeToggle toLight={nav.toLight} toDark={nav.toDark} />
        </div>
      </div>
    </header>
  );
}
