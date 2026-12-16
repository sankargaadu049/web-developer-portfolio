// All copy and contact details for the site live here.
export const STUDIO_NAME = "NEXORA STUDIO";

// Digits only, with country code, as wa.me expects.
export const WHATSAPP_NUMBER = "919121169959";
export const WHATSAPP_MESSAGE = "Hi NEXORA STUDIO, I'd like to talk about a project.";

export const NAV_LINKS = [
  { href: "#about", label: "About" },
  { href: "#projects", label: "Projects" },
  { href: "#skills", label: "Skills" },
  { href: "#contact", label: "Contact" },
] as const;

export type ProjectArt = "rings" | "grid" | "lines";

export const PROJECTS: ReadonlyArray<{
  title: string;
  tagline: string;
  description: string;
  tags: readonly string[];
  art: ProjectArt;
}> = [
  {
    title: "Power Fitness",
    tagline: "Premium Gym Website",
    description:
      "A bold, high-energy site for a premium gym, built around strong imagery, clear membership paths and fast mobile performance.",
    tags: ["Web Design", "Responsive", "Animation"],
    art: "lines",
  },
  {
    title: "3D Model Experience",
    tagline: "Interactive 3D",
    description:
      "A real-time 3D showcase where visitors rotate, explore and interact with a model right in the browser.",
    tags: ["Three.js", "WebGL", "Interaction"],
    art: "rings",
  },
  {
    title: "Creative Business Website",
    tagline: "Brand & Web",
    description:
      "An elegant, modern website that gives a growing business a confident and memorable presence online.",
    tags: ["UI/UX", "Branding", "Web Design"],
    art: "grid",
  },
];

export const SKILLS = [
  "HTML",
  "CSS",
  "JavaScript",
  "Three.js",
  "UI/UX Design",
  "Responsive Web Design",
] as const;

export const CAPABILITIES = [
  { title: "Modern Websites", text: "Fast, refined sites crafted for every screen." },
  { title: "3D Experiences", text: "Real-time 3D that turns visitors into explorers." },
  { title: "Interactive Design", text: "Motion and interaction with purpose and polish." },
] as const;
