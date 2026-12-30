import { ArrowLeft } from "lucide-react";

import { RootDocument } from "@/components/root-document";

export const metadata = { title: "404 — Sebastian Chicaiza" };

export default function GlobalNotFound() {
  return (
    <RootDocument locale="en">
    <main
      id="main-content"
      tabIndex={-1}
      className="site-shell flex min-h-[70dvh] items-center py-20"
    >
      <div>
        <p className="eyebrow">404</p>
        <h1 className="section-title">This page isn’t here.</h1>
        <p className="body-large mb-8">
          The link might be outdated, or the address has a typo.
          <span lang="es" className="mt-2 block">
            Esta página no existe. Puedes volver al inicio.
          </span>
        </p>
        <a href="/" className="button-primary">
          <ArrowLeft aria-hidden="true" className="size-4" />
          Back to home
        </a>
        <a href="/es/" lang="es" className="button-secondary ml-3">
          Volver al inicio
        </a>
      </div>
    </main>
    </RootDocument>
  );
}
