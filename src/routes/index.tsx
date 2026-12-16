import { createFileRoute } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";

const title = "Sankar — Website Developer";
const description =
  "Freelance website developer building fast, clear websites for small businesses and startups. See selected work and get in touch.";

// The home route ships no og:image, so serve-time hosting can inject the
// project's social preview (explicit og:image or latest screenshot).
export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const EMAIL = "hello@example.com";

const projects = [
  {
    name: "Saffron Table",
    kind: "Restaurant website",
    year: "2026",
    summary: "Menu, table bookings and a gallery that loads in under a second on mobile.",
    stack: ["React", "TypeScript", "Tailwind"],
  },
  {
    name: "Ledgerly",
    kind: "SaaS landing page",
    year: "2026",
    summary: "A launch page with pricing and sign-up that doubled trial starts in a month.",
    stack: ["TanStack Start", "Postgres"],
  },
  {
    name: "Kiln & Clay",
    kind: "Online shop",
    year: "2025",
    summary: "A small pottery studio's store with a simple cart and card payments.",
    stack: ["React", "Stripe"],
  },
  {
    name: "Trailhead Clinic",
    kind: "Booking site",
    year: "2025",
    summary: "Appointment booking for a physiotherapy clinic, with reminders by email.",
    stack: ["Node", "Postgres", "Tailwind"],
  },
];

const services = [
  {
    title: "Business websites",
    text: "A clear, quick site that explains what you do and brings in enquiries.",
  },
  {
    title: "Web apps",
    text: "Dashboards, booking tools and customer portals built to last.",
  },
  {
    title: "Speed & SEO fixes",
    text: "Make an existing site load faster and show up better in search.",
  },
];

const skills = [
  "HTML",
  "CSS",
  "JavaScript",
  "TypeScript",
  "React",
  "Node.js",
  "Tailwind",
  "Postgres",
  "REST APIs",
  "Git",
  "Figma",
  "Accessibility",
];

const nav = [
  { href: "#work", label: "Work" },
  { href: "#services", label: "Services" },
  { href: "#about", label: "About" },
];

function SectionLabel({ index, children }: { index: string; children: string }) {
  return (
    <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
      <span className="text-primary">{index}</span> / {children}
    </p>
  );
}

function Index() {
  return (
    <div className="mx-auto min-h-screen max-w-5xl px-5 sm:px-8">
      <header className="flex items-center justify-between gap-4 py-5">
        <a href="#top" className="font-mono text-sm font-medium text-foreground">
          sankar<span className="text-primary">.dev</span>
        </a>
        <nav className="flex items-center gap-4 font-mono text-xs sm:gap-7 sm:text-sm">
          {nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-muted-foreground transition-colors hover:text-primary"
            >
              {item.label}
            </a>
          ))}
        </nav>
      </header>

      <main id="top">
        <section className="py-16 sm:py-28">
          <p className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1 font-mono text-xs text-muted-foreground">
            <span className="size-2 rounded-full bg-primary" aria-hidden />
            Available for new projects
          </p>
          <h1 className="mt-6 text-4xl font-bold leading-[1.05] tracking-tight text-balance sm:text-7xl">
            Hi, I'm Sankar. I build websites that are{" "}
            <span className="text-primary">fast, clear and easy to run.</span>
          </h1>
          <p className="mt-6 max-w-xl text-base text-muted-foreground sm:text-lg">
            Freelance website developer working with small businesses and startups — from
            first idea to a live site you can update yourself.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={`mailto:${EMAIL}`}
              className="inline-flex items-center gap-2 rounded-md bg-primary px-5 py-3 font-mono text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
            >
              Start a project <ArrowUpRight className="size-4" aria-hidden />
            </a>
            <a
              href="#work"
              className="inline-flex items-center rounded-md border border-border px-5 py-3 font-mono text-sm text-foreground transition-colors hover:border-primary hover:text-primary"
            >
              See my work
            </a>
          </div>
        </section>

        <section id="work" className="scroll-mt-8 border-t border-border py-14 sm:py-20">
          <SectionLabel index="01">Selected work</SectionLabel>
          <ul className="mt-8 divide-y divide-border border-y border-border">
            {projects.map((project) => (
              <li key={project.name} className="grid gap-3 py-6 sm:grid-cols-[1fr_1.4fr_auto] sm:gap-8">
                <div className="min-w-0">
                  <h2 className="text-2xl font-bold tracking-tight">{project.name}</h2>
                  <p className="mt-1 font-mono text-xs text-primary">{project.kind}</p>
                </div>
                <div className="min-w-0">
                  <p className="text-muted-foreground">{project.summary}</p>
                  <ul className="mt-3 flex flex-wrap gap-2">
                    {project.stack.map((tech) => (
                      <li
                        key={tech}
                        className="rounded-sm bg-secondary px-2 py-1 font-mono text-xs text-secondary-foreground"
                      >
                        {tech}
                      </li>
                    ))}
                  </ul>
                </div>
                <p className="font-mono text-xs text-muted-foreground sm:text-right">
                  {project.year}
                </p>
              </li>
            ))}
          </ul>
        </section>

        <section id="services" className="scroll-mt-8 border-t border-border py-14 sm:py-20">
          <SectionLabel index="02">Services</SectionLabel>
          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            {services.map((service) => (
              <div key={service.title} className="rounded-lg border border-border bg-card p-6">
                <h2 className="text-lg font-bold">{service.title}</h2>
                <p className="mt-2 text-sm text-muted-foreground">{service.text}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="about" className="scroll-mt-8 border-t border-border py-14 sm:py-20">
          <SectionLabel index="03">About</SectionLabel>
          <div className="mt-8 grid gap-10 sm:grid-cols-2">
            <div className="space-y-4 text-muted-foreground">
              <p className="text-xl text-foreground">
                I care about websites that load quickly, read well and don't break.
              </p>
              <p>
                I handle the whole job — planning, design, code and launch — and keep things
                simple enough that you aren't stuck calling a developer for every small change.
              </p>
            </div>
            <ul className="flex flex-wrap content-start gap-2">
              {skills.map((skill) => (
                <li
                  key={skill}
                  className="rounded-sm border border-border px-3 py-1.5 font-mono text-xs text-foreground"
                >
                  {skill}
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="border-t border-border py-16 sm:py-24">
          <SectionLabel index="04">Contact</SectionLabel>
          <h2 className="mt-6 text-3xl font-bold tracking-tight text-balance sm:text-5xl">
            Have a website in mind? Let's talk.
          </h2>
          <a
            href={`mailto:${EMAIL}`}
            className="mt-6 inline-block break-all font-mono text-lg text-primary underline underline-offset-4 sm:text-2xl"
          >
            {EMAIL}
          </a>
        </section>
      </main>

      <footer className="border-t border-border py-6 font-mono text-xs text-muted-foreground">
        © 2026 Sankar. Built with care.
      </footer>
    </div>
  );
}
