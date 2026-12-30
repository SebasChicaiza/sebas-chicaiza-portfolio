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
        <p className="eyebrow">404 / Route not found</p>
        <h1 className="section-title">This path doesn’t resolve.</h1>
        <p className="body-large mb-8">
          The system is working. The requested page is not part of it.
          <span lang="es" className="mt-2 block">
            Esta página no existe.
          </span>
        </p>
        <a href="/" className="button-primary">
          <ArrowLeft aria-hidden="true" className="size-4" />
          Return home
        </a>
        <a href="/es/" lang="es" className="button-secondary ml-3">
          Ir al inicio
        </a>
      </div>
    </main>
    </RootDocument>
  );
}
