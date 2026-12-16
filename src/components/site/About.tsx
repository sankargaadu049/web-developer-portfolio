import { CAPABILITIES } from "@/lib/site-content";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

export function About() {
  return (
    <section id="about" className="scroll-mt-20 px-5 py-24 sm:px-10 sm:py-36">
      <div className="mx-auto max-w-7xl">
        <SectionHeading index="01" label="About" title="A studio for the next web." />
        <div className="mt-12 grid gap-12 lg:grid-cols-2 lg:gap-20">
          <Reveal delay={100}>
            <p className="text-xl leading-relaxed text-foreground sm:text-2xl">
              NEXORA STUDIO is a creative digital studio specializing in{" "}
              <span className="text-bronze">modern websites</span>,{" "}
              <span className="text-bronze">3D experiences</span> and{" "}
              <span className="text-bronze">interactive design</span>.
            </p>
            <p className="mt-6 max-w-xl text-muted-foreground">
              We blend design and engineering to craft digital work that feels cinematic, moves
              beautifully and performs on every device.
            </p>
          </Reveal>
          <ul className="divide-y divide-border border-y border-border">
            {CAPABILITIES.map((item, i) => (
              <li key={item.title}>
                <Reveal delay={150 + i * 100} className="flex gap-6 py-6">
                  <span className="font-display text-sm font-bold text-primary">0{i + 1}</span>
                  <div className="min-w-0">
                    <h3 className="font-display text-xl font-bold uppercase tracking-wide">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-sm text-muted-foreground">{item.text}</p>
                  </div>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
