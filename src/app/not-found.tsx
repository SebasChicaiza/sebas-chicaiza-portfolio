import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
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
        </p>
        <a href="/" className="button-primary">
          <ArrowLeft aria-hidden="true" className="size-4" />
          Return home
        </a>
      </div>
    </main>
  );
}
