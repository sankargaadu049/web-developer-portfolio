import { STUDIO_NAME } from "@/lib/site-content";

export function Footer() {
  return (
    <footer className="border-t border-border px-5 py-8 sm:px-10">
      <div className="mx-auto flex max-w-7xl flex-col gap-2 text-xs uppercase tracking-[0.2em] text-muted-foreground sm:flex-row sm:justify-between">
        <p>© 2026 {STUDIO_NAME}</p>
        <p>Where creativity meets technology.</p>
      </div>
    </footer>
  );
}
