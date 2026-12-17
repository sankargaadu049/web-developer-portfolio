import { NAV_LINKS, STUDIO_NAME } from "@/lib/site-content";

export function Header() {
  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-border/40 bg-background/60 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-4 sm:px-10">
        <a
          href="#top"
          className="font-display text-sm font-extrabold tracking-[0.3em] text-foreground sm:text-base"
        >
          NEXORA <span className="text-bronze">STUDIO</span>
          <span className="sr-only">{STUDIO_NAME} home</span>
        </a>
        <nav className="hidden items-center gap-8 text-xs font-medium uppercase tracking-[0.2em] md:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-muted-foreground transition-colors hover:text-primary"
            >
              {link.label}
            </a>
          ))}
        </nav>
        <a
          href="#contact"
          className="shrink-0 whitespace-nowrap rounded-full border border-primary/50 px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-foreground transition-colors hover:bg-primary/10 md:hidden"
        >
          Let's Talk
        </a>
      </div>
    </header>
  );
}
