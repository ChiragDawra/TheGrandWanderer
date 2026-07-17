/**
 * Project data model — the §5 case-study content contract.
 * Slugs/titles are the four projects the master plan recommends; every
 * narrative field is placeholder copy (rendered inside <Placeholder> until
 * Chirag supplies real §5 content: problem, contribution, stack,
 * screenshots, measurable outcomes).
 */
export type Project = {
  slug: string;
  title: string;
  category: string;
  year: string;
  tagline: string;
  role: string;
  stack: string[];
  problem: string;
  contribution: string[];
  outcomes: { metric: string; label: string }[];
};

export const projects: Project[] = [
  {
    slug: "weavyn",
    title: "Weavyn",
    category: "Full-stack platform",
    year: "[YEAR]",
    tagline: "Tagline — what Weavyn is and for whom, in one sharp line.",
    role: "Role — e.g. sole developer: design, build, deploy.",
    stack: ["[PLACEHOLDER: real stack list]"],
    problem:
      "Problem — the situation before Weavyn: who was hurting, what was slow or broken, and why existing options failed. Two to four sentences.",
    contribution: [
      "Contribution one — the architecture/product decision only you could have made.",
      "Contribution two — a hard technical problem and how you solved it.",
      "Contribution three — shipping: deployment, iteration, what you cut and why.",
    ],
    outcomes: [
      { metric: "[N]", label: "outcome metric — e.g. active users, uptime" },
      { metric: "[N]", label: "outcome metric — e.g. load time, conversion" },
    ],
  },
  {
    slug: "smart-nearby-places",
    title: "Smart Nearby Places",
    category: "ML recommender",
    year: "[YEAR]",
    tagline: "Tagline — the recommender in one line: what it suggests and what makes it smart.",
    role: "Role — e.g. end-to-end: data, model, API, UI.",
    stack: ["[PLACEHOLDER: real stack list]"],
    problem:
      "Problem — why generic place search wasn't enough and what gap the recommender fills.",
    contribution: [
      "Contribution one — data/model design choice.",
      "Contribution two — serving the model behind a real API.",
      "Contribution three — the UX that makes recommendations trustworthy.",
    ],
    outcomes: [
      { metric: "[N]", label: "outcome metric — e.g. recommendation accuracy" },
      { metric: "[N]", label: "outcome metric — e.g. response latency" },
    ],
  },
  {
    slug: "esp32-smart-home",
    title: "ESP32 Smart Home",
    category: "IoT system",
    year: "[YEAR]",
    tagline: "Tagline — the smart-home system in one line: sensors to dashboard.",
    role: "Role — e.g. firmware, protocol, backend, dashboard.",
    stack: ["[PLACEHOLDER: real stack list]"],
    problem:
      "Problem — what the off-the-shelf smart-home options couldn't do, and the constraint (cost, privacy, latency) that shaped the build.",
    contribution: [
      "Contribution one — firmware/hardware integration.",
      "Contribution two — the pipeline from device to UI.",
      "Contribution three — reliability: what happens when the network drops.",
    ],
    outcomes: [
      { metric: "[N]", label: "outcome metric — e.g. devices, uptime" },
      { metric: "[N]", label: "outcome metric — e.g. round-trip latency" },
    ],
  },
  {
    slug: "thegrandwanderer",
    title: "TheGrandWanderer",
    category: "Depth piece",
    year: "[YEAR]",
    tagline:
      "Tagline — the depth piece (swappable with the system design report per §5): what it demonstrates about how you think.",
    role: "Role — architecture, documentation, build-in-public.",
    stack: ["[PLACEHOLDER: real stack list]"],
    problem:
      "Problem — what this project set out to prove or explore, and why it demanded more rigor than a typical side project.",
    contribution: [
      "Contribution one — the system design thinking.",
      "Contribution two — the documented trade-offs.",
      "Contribution three — what shipped and what it taught you.",
    ],
    outcomes: [
      { metric: "[N]", label: "outcome metric" },
      { metric: "[N]", label: "outcome metric" },
    ],
  },
];

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

export function getAdjacentProject(slug: string): { next: Project } {
  const i = projects.findIndex((p) => p.slug === slug);
  return { next: projects[(i + 1) % projects.length]! };
}
