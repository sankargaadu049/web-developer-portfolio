import { Reveal } from "./Reveal";

export function SectionHeading({
  index,
  label,
  title,
}: {
  index: string;
  label: string;
  title: string;
}) {
  return (
    <Reveal>
      <p className="flex items-center gap-4 text-xs font-medium uppercase tracking-[0.35em] text-primary">
        <span>{index}</span>
        <span aria-hidden className="h-px w-12 bg-bronze" />
        <span>{label}</span>
      </p>
      <h2 className="mt-5 max-w-4xl font-display text-[clamp(1.25rem,6.5vw,2rem)] sm:text-[clamp(2rem,6vw,4.5rem)] font-extrabold uppercase leading-[0.95] tracking-tight">
        {title}
      </h2>
    </Reveal>
  );
}
