import { ClientOnly } from "@tanstack/react-router";
import { Component, lazy, Suspense, type CSSProperties, type ReactNode } from "react";
import { ArrowDown, ArrowUpRight } from "lucide-react";

// The 3D scene only runs in the browser, so it loads separately from the page.
const HeroScene = lazy(() => import("./HeroScene"));

// If the device cannot draw 3D, the page still shows; only the sculpture is left out.
class SceneBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  override state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  override componentDidCatch(error: unknown) {
    console.error(error);
  }
  override render() {
    return this.state.failed ? null : this.props.children;
  }
}

const enter = (ms: number) => ({ "--enter-delay": `${ms}ms` }) as CSSProperties;

export function Hero() {
  return (
    <section id="top" className="relative flex min-h-svh flex-col overflow-hidden">
      {/* Bronze glow behind the sculpture */}
      <div
        aria-hidden
        className="absolute left-1/2 top-[42%] size-[min(90vw,44rem)] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/15 blur-3xl"
      />
      <ClientOnly fallback={null}>
        <SceneBoundary>
          <Suspense fallback={null}>
            <HeroScene />
          </Suspense>
        </SceneBoundary>
      </ClientOnly>
      <div
        aria-hidden
        className="absolute inset-x-0 bottom-0 h-2/3 bg-linear-to-t from-background via-background/80 to-transparent"
      />

      <div className="relative z-10 mx-auto mt-auto w-full max-w-7xl px-5 pb-10 pt-[55svh] sm:px-10 sm:pb-16">
        <p
          className="hero-enter text-xs font-medium uppercase tracking-[0.35em] text-primary"
          style={enter(1500)}
        >
          Creative Digital Studio
        </p>
        <h1
          className="hero-enter mt-4 font-display text-[clamp(1.25rem,7vw,6rem)] font-extrabold uppercase leading-[0.92] tracking-tight"
          style={enter(1650)}
        >
          We build <span className="text-bronze">digital</span> experiences.
        </h1>
        <div
          className="hero-enter mt-6 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between"
          style={enter(1850)}
        >
          <p className="max-w-md text-base text-muted-foreground sm:text-lg">
            Where creativity meets technology.
          </p>
          <div className="flex flex-wrap gap-3">
            <a
              href="#projects"
              className="glow-bronze inline-flex items-center gap-2 rounded-full bg-bronze px-6 py-3.5 text-sm font-semibold uppercase tracking-widest text-primary-foreground transition-transform duration-300 hover:-translate-y-0.5"
            >
              Explore Projects <ArrowDown className="size-4" aria-hidden />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-full border border-primary/50 px-6 py-3.5 text-sm font-semibold uppercase tracking-widest text-foreground transition-colors duration-300 hover:border-primary hover:bg-primary/10"
            >
              Let's Talk <ArrowUpRight className="size-4" aria-hidden />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
