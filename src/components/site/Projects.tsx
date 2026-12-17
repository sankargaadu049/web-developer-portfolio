import { ArrowUpRight } from "lucide-react";
import { PROJECTS, type ProjectArt } from "@/lib/site-content";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

// Abstract bronze artwork for each card, drawn with SVG so it stays light on phones.
function CardArt({ kind }: { kind: ProjectArt }) {
  return (
    <svg
      viewBox="0 0 400 300"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden
      className="size-full text-primary transition-transform duration-700 ease-out group-hover:scale-110"
      fill="none"
      stroke="currentColor"
    >
      {kind === "rings" &&
        [30, 60, 90, 120, 150, 180].map((r, i) => (
          <ellipse
            key={r}
            cx="200"
            cy="150"
            rx={r}
            ry={r * 0.45}
            strokeWidth="1"
            opacity={0.9 - i * 0.12}
            transform={`rotate(${i * 18} 200 150)`}
          />
        ))}
      {kind === "grid" &&
        Array.from({ length: 9 }, (_, i) => (
          <g key={i} opacity={0.25 + i * 0.07}>
            <path d={`M${i * 50} 300 L200 110`} strokeWidth="1" />
            <path d={`M0 ${300 - i * i * 2.6} H400`} strokeWidth="1" />
          </g>
        ))}
      {kind === "lines" &&
        Array.from({ length: 14 }, (_, i) => (
          <path
            key={i}
            d={`M${-80 + i * 40} 300 L${40 + i * 40} 0`}
            strokeWidth={i % 3 === 0 ? 6 : 1}
            opacity={0.25 + (i % 4) * 0.18}
          />
        ))}
    </svg>
  );
}

export function Projects() {
  return (
    <section id="projects" className="scroll-mt-20 border-t border-border px-5 py-24 sm:px-10 sm:py-36">
      <div className="mx-auto max-w-7xl">
        <SectionHeading index="02" label="Projects" title="Selected work." />
        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {PROJECTS.map((project, i) => (
            <Reveal key={project.title} delay={i * 120} className="h-full">
              <article className="group relative flex h-full flex-col overflow-hidden rounded-xl border border-border bg-card transition-all duration-500 hover:-translate-y-2 hover:border-primary/60 hover:glow-bronze">
                <div className="relative aspect-[4/3] overflow-hidden bg-linear-to-br from-secondary via-background to-bronze-deep/40">
                  <CardArt kind={project.art} />
                  <span className="absolute left-5 top-4 font-display text-sm font-bold text-primary">
                    0{i + 1}
                  </span>
                  <span className="absolute right-4 top-4 grid size-10 place-items-center rounded-full border border-primary/40 bg-background/60 text-primary transition-all duration-500 group-hover:rotate-45 group-hover:bg-primary group-hover:text-primary-foreground">
                    <ArrowUpRight className="size-4" aria-hidden />
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <p className="text-xs font-medium uppercase tracking-[0.25em] text-primary">
                    {project.tagline}
                  </p>
                  <h3 className="mt-2 font-display text-[clamp(1.25rem,6.2vw,1.5rem)] font-extrabold uppercase leading-tight">
                    {project.title}
                  </h3>
                  <p className="mt-3 text-sm text-muted-foreground">{project.description}</p>
                  <ul className="mt-auto flex flex-wrap gap-2 pt-6">
                    {project.tags.map((tag) => (
                      <li
                        key={tag}
                        className="rounded-full border border-border px-3 py-1 text-xs text-muted-foreground"
                      >
                        {tag}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
