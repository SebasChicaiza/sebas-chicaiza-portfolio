import type { Metadata, Viewport } from "next";
import { Archivo, DM_Sans, JetBrains_Mono } from "next/font/google";

import { MotionController } from "@/components/motion-controller";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { profile } from "@/data/portfolio";

import "./globals.css";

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

const description =
  "Sebastian Chicaiza is an AI-first software engineer in Quito building backend systems, automations, integrations, and governed LLM agents.";

export const metadata: Metadata = {
  title: {
    default: "Sebastian Chicaiza — AI-First Software Engineer",
    template: "%s — Sebastian Chicaiza",
  },
  description,
  applicationName: "Sebastian Chicaiza Portfolio",
  authors: [{ name: profile.name }],
  creator: profile.name,
  keywords: [
    "Sebastian Chicaiza",
    "software engineer Ecuador",
    "backend engineer",
    "AI engineer",
    "LangGraph engineer",
    "automation engineer",
  ],
  openGraph: {
    type: "profile",
    locale: "en_US",
    title: "Sebastian Chicaiza — AI-First Software Engineer",
    description,
    firstName: "Sebastian",
    lastName: "Chicaiza",
  },
  twitter: {
    card: "summary_large_image",
    title: "Sebastian Chicaiza — AI-First Software Engineer",
    description,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#080808",
};

const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  jobTitle: "AI-First Software Engineer",
  email: profile.email,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Quito",
    addressCountry: "EC",
  },
  sameAs: [profile.linkedin, profile.github],
  knowsLanguage: ["Spanish", "English"],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`dark ${archivo.variable} ${dmSans.variable} ${jetBrainsMono.variable}`}
      suppressHydrationWarning
    >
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
          Skip to content
        </a>
        <SiteHeader />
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
