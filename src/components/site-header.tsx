import { ThemeToggle } from "@/components/theme-toggle";

const navItems = [
  { label: "Work", href: "/#work" },
  { label: "About", href: "/#about" },
  { label: "Contact", href: "/#contact" },
] as const;

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-border bg-[hsl(var(--nav-bg))]">
      <div className="site-shell flex min-h-16 items-center justify-between gap-3">
        <a
          href="/"
          className="mono-label flex min-h-11 items-center gap-2 whitespace-nowrap"
          aria-label="Sebastian Chicaiza — home"
        >
          <span className="text-accent" aria-hidden="true">
            /
          </span>
          SC · 26
        </a>

        <div className="flex items-center gap-1 sm:gap-3">
          <nav aria-label="Primary navigation">
            <ul className="flex list-none items-center gap-0 p-0">
              {navItems.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="mono-label flex min-h-11 items-center px-2.5 text-muted-foreground transition-colors duration-150 hover:text-foreground sm:px-3.5"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
