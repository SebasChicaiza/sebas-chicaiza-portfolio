import type { Metadata, Viewport } from "next";
import { Archivo, DM_Sans, JetBrains_Mono } from "next/font/google";

import { MotionController } from "@/components/motion-controller";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { profile } from "@/data/portfolio";
import { getContent, localePath, siteUrl, type Locale } from "@/data/site";

import "@/app/globals.css";

const archivo = Archivo({
  variable: "--font-archivo",
  subsets: ["latin"],
  display: "optional",
});

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  display: "optional",
});

const jetBrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  display: "optional",
  preload: false,
});

export function rootMetadata(locale: Locale): Metadata {
  const { meta } = getContent(locale).copy;

  return {
    metadataBase: new URL(siteUrl),
    title: { default: meta.title, template: "%s — Sebastian Chicaiza" },
    description: meta.description,
    applicationName: "Sebastian Chicaiza Portfolio",
    authors: [{ name: profile.name }],
    creator: profile.name,
    alternates: {
      canonical: localePath(locale),
      languages: { en: "/", es: "/es/", "x-default": "/" },
    },
    openGraph: {
      type: "profile",
      locale: meta.ogLocale,
      url: localePath(locale),
      title: meta.title,
      description: meta.description,
      firstName: "Sebastian",
      lastName: "Chicaiza",
    },
    twitter: {
      card: "summary_large_image",
      title: meta.title,
      description: meta.description,
    },
    robots: { index: true, follow: true },
  };
}

export const rootViewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#080808",
};

export function RootDocument({
  locale,
  children,
}: {
  locale: Locale;
  children: React.ReactNode;
}) {
  const { copy } = getContent(locale);
  const personSchema = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: profile.name,
    jobTitle: copy.meta.jobTitle,
    email: profile.email,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Quito",
      addressCountry: "EC",
    },
    sameAs: [profile.linkedin, profile.github],
    knowsLanguage: ["Spanish", "English"],
  };

  return (
    <html
      lang={locale}
      className={`dark ${archivo.variable} ${dmSans.variable} ${jetBrainsMono.variable}`}
      suppressHydrationWarning
    >
      {/* App Router root layout shared by both languages; next/head does not apply. */}
      {/* eslint-disable-next-line @next/next/no-head-element */}
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `try {
              const theme = localStorage.getItem("theme") === "light" ? "light" : "dark";
              document.documentElement.classList.remove("dark", "light");
              document.documentElement.classList.add(theme);
            } catch {}`,
          }}
        />
      </head>
      <body>
        <a href="#main-content" className="skip-link">
          {copy.nav.skip}
        </a>
        <SiteHeader locale={locale} />
        {children}
        <SiteFooter />
        <MotionController />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
        />
      </body>
    </html>
  );
}
