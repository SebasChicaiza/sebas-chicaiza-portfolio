"use client";

import { usePathname } from "next/navigation";

import type { Locale } from "@/data/site";

/** Links to the same page in the other language. */
export function LanguageLink({
  locale,
  label,
}: {
  locale: Locale;
  label: string;
}) {
  const pathname = usePathname();
  const target = locale === "es" ? "en" : "es";
  const href =
    locale === "es" ? pathname.replace(/^\/es(?=\/|$)/, "") || "/" : `/es${pathname}`;

  return (
    <a
      href={href}
      hrefLang={target}
      lang={target}
      aria-label={label}
      className="mono-label flex size-11 shrink-0 items-center justify-center border border-border transition-colors duration-150 hover:border-muted-foreground hover:bg-surface-raised"
    >
      {target.toUpperCase()}
    </a>
  );
}
