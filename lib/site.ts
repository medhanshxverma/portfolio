export const base = process.env.NEXT_PUBLIC_BASE_PATH || "";
export const origin =
  process.env.NEXT_PUBLIC_SITE_URL ||
  "https://medhanshxverma.github.io/portfolio";
export const url = (path: string) =>
  path.startsWith("/") ? base + path : path;
export const routes = [
  {
    path: "/",
    title: "Home",
    description:
      "Medhansh Verma’s portfolio of software, research, cricket and writing.",
  },
  {
    path: "/about/",
    title: "About",
    description:
      "Education, competitive programming and community work from TJHSST to UVA.",
  },
  {
    path: "/projects/",
    title: "Selected work",
    description:
      "Four projects in computer vision, distributed systems, market simulation and quantum-inspired modeling.",
  },
  {
    path: "/projects/pitchvision/",
    title: "PitchVision",
    description: "Football tracking, tiled detection and a recorded Film Room.",
  },
  {
    path: "/projects/faultline/",
    title: "Faultline",
    description:
      "A recorded worker failure and PostgreSQL lease recovery experiment.",
  },
  {
    path: "/projects/orderflow/",
    title: "OrderFlow",
    description: "Agent-driven markets, price-time matching and reproducible auction experiments.",
  },
  {
    path: "/research/superposition/",
    title: "Superposition",
    description: "Identifiability, quantum measurement and held-out forecasts of financial direction.",
  },
  {
    path: "/experience/",
    title: "Experience",
    description: "Applied research, analytics and software internships.",
  },
  {
    path: "/research/",
    title: "Research",
    description: "Applied AI, ecological modeling and environmental research.",
  },
  {
    path: "/notes/",
    title: "Cricket to Code",
    description:
      "Published writing on technology, economics, sport and service.",
  },
  {
    path: "/resume/",
    title: "Résumé",
    description:
      "Education, experience, projects and selected achievements. Includes a public PDF.",
  },
  {
    path: "/contact/",
    title: "Contact",
    description:
      "Connect with Medhansh through his public professional profiles.",
  },
] as const;
export const cardIds = [
  "ridge",
  "awards",
  "research",
  "cricket",
  "community",
  "journey",
  "writing",
  "carrom",
  "marquee",
] as const;
export type CardId = (typeof cardIds)[number];
export function readOrder(raw: string | null): CardId[] {
  try {
    const saved = JSON.parse(raw || "null");
    const legacy = cardIds.filter((id) => id !== "carrom" && id !== "marquee");
    if (
      Array.isArray(saved) &&
      saved.length === legacy.length &&
      legacy.every((id) => saved.includes(id))
    ) {
      return [...saved, "carrom", "marquee"];
    }
    if (
      Array.isArray(saved) &&
      saved.length === cardIds.length &&
      cardIds.every((id) => saved.includes(id))
    )
      return saved;
  } catch {}
  return [...cardIds];
}
export function localTime(date: Date) {
  const zone = "America/New_York";
  const hour = Number(
    new Intl.DateTimeFormat("en-US", {
      timeZone: zone,
      hour: "2-digit",
      hourCycle: "h23",
    }).format(date),
  );
  return {
    night: hour < 6 || hour >= 20,
    label: new Intl.DateTimeFormat("en-US", {
      timeZone: zone,
      hour: "numeric",
      minute: "2-digit",
      timeZoneName: "short",
    }).format(date),
  };
}
export function runRate(runs: number, balls: number) {
  return Number.isInteger(runs) &&
    Number.isInteger(balls) &&
    balls > 0 &&
    runs >= 0
    ? (runs * 6) / balls
    : null;
}
