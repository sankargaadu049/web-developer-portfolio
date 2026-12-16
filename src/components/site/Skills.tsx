import { SKILLS } from "@/lib/site-content";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

export function Skills() {
  return (
    <section id="skills" className="scroll-mt-20 border-t border-border px-5 py-24 sm:px-10 sm:py-36">
      <div className="mx-auto max-w-7xl">
        <SectionHeading index="03" label="Skills" title="Tools of the craft." />
        <ul className="mt-12 grid border-l border-t border-border sm:grid-cols-2 lg:grid-cols-3">
          {SKILLS.map((skill, i) => (
            <li key={skill} className="border-b border-r border-border">
              <Reveal
                delay={i * 80}
                className="group flex h-full items-baseline gap-4 p-6 transition-colors duration-500 hover:bg-primary/5 sm:p-8"
              >
                <span className="text-xs font-medium text-primary">0{i + 1}</span>
                <span className="font-display text-xl font-bold uppercase tracking-wide transition-colors duration-500 group-hover:text-primary sm:text-2xl">
                  {skill}
                </span>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
