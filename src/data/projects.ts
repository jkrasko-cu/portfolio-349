// ---------------------------------------------------------------------------
// Project data — the single source of truth for every project on the site.
//
// [React] Keeping content in plain typed data (instead of hard-coding JSX for
// each card) means one <ProjectCard> component can render all of them with
// .map(). Adding a project = adding an object here. No layout code changes.
//
// [TypeScript] The `Project` type is the "contract" every component relies on.
// If you add a field here and forget to fill it in, the build fails — that's
// the point.
// ---------------------------------------------------------------------------

/** CTF-style challenge categories — used for the filter chips and card labels. */
export const CATEGORIES = [
  "accessibility",
  "hardware",
  "forensics",
  "web",
  "mobile",
  "example",
] as const;

// `typeof CATEGORIES[number]` turns the array above into a union type:
// "accessibility" | "hardware" | "forensics" | "web" | "mobile"
export type Category = (typeof CATEGORIES)[number];

export type Project = {
  /** URL-safe id. Becomes the route: /projects/<slug> */
  slug: string;
  title: string;
  category: Category;
  /** One-liner shown on the card. Keep it under ~90 characters. */
  tagline: string;
  stack: string[];
  /** Short paragraph for the detail page intro. */
  summary: string;
  /** Resume-style bullet points for the detail page. */
  highlights: string[];
  /** Optional external links (repo, paper, demo). */
  links?: { label: string; href: string }[];
  /** Status label in the corner of the card — pure flavour, CTF-style. */
  status: "ACTIVE" | "SHIPPED" | "DISCLOSED" | "RESEARCH";
  /** Optional. Shown on the card if set. */
  year?: string;
};

export const projects: Project[] = [
  {
    slug: "dotquest",
    title: "DotQuest",
    category: "accessibility",
    tagline:
      "Narrative-based STEM learning platform for K-6 students with visual impairments.",
    stack: ["React", "Gemini API", "ARIA", "Local TTS"],
    status: "ACTIVE",
    year: "2026",
    summary:
      "An accessible, story-driven STEM learning tool built as a research assistant at Chapman University. Lessons adapt to each student with the Gemini API, and the whole experience works with screen readers and refreshable braille displays.",
    highlights: [
      "Built the platform in React with the Gemini API for adaptive, personalized lessons.",
      "Implemented ARIA accessibility standards and refreshable braille display compatibility.",
      "Architected a locally-hosted TTS model to cut AI API costs.",
      "Deployed in a small classroom of students with visual impairments and iterated on usability findings.",
      "Presented at the Chapman Student Scholar Symposium, Spring 2026.",
    ],
    links: [
      {
        label: "Symposium abstract",
        href: "https://digitalcommons.chapman.edu/cusrd_abstracts/798",
      },
    ],
  },
  {
    slug: "example",
    title: "Example",
    category: "example", // [make sure to add a new const to categories if necessary]
    tagline:
      "This is an example project for the sake of learning.",
    stack: ["Python", "Claude API", "something"],
    status: "ACTIVE",
    year: "2026",
    summary:
      "This is an example meant to learn how content addition works with typescript.",
    highlights: [
      "Intuited that once you have the UI layout for something, adding copies of it is as easy as adding a bunch of filled in fields.",
      "If there's something that has its own mini component nested into the rest of the component, such as the categories, you'll want to define that as a constant.",
    ],
    links: [
      {
        label: "uhhhh",
        href: "https://somethingrandom.com",
      },
    ],
  },
  {
    slug: "braille-device",
    title: "8x8 Braille Device",
    category: "hardware",
    tagline:
      "Affordable braille display firmware with HID support and a live HUD visualizer.",
    stack: ["Firmware", "HID", "VoiceOver", "Narrator"],
    status: "RESEARCH",
    year: "2026",
    summary:
      "Commercial braille displays are expensive. This custom 8x8 device speaks the same HID protocol as market displays, so it works with VoiceOver and Narrator out of the box, plus DotQuest-specific modes like tactile shape rendering.",
    highlights: [
      "Researched the braille display hardware market and explored affordable alternatives.",
      "Developed firmware and software with HID compatibility so the device acts as a standard braille display.",
      "Implemented tactile shape rendering for shape lessons, beyond text-only braille output.",
      "Built a real-time braille HUD visualizer that mirrors the device's text and shape output.",
    ],
  },
  {
    slug: "unpeeler",
    title: "Unpeeler",
    category: "forensics",
    tagline:
      "Recursive file-forensics CLI/TUI in Go for CTF-style challenges.",
    stack: ["Go", "Bubble Tea", "Shannon entropy"],
    status: "SHIPPED",
    // TODO: add year
    summary:
      "Inspired by OverTheWire Bandit: a tool that keeps peeling layers off nested, compressed, and disguised files until there's nothing left to unwrap.",
    highlights: [
      "Shannon entropy analysis to quantify compression density.",
      "Hex dump, string extraction, and recursive decompression of nested archive formats.",
      "Modular architecture separating logic, CLI, and TUI layers.",
    ],
  },
  {
    slug: "web-security-research",
    title: "Web App Security Research",
    category: "web",
    tagline:
      "Black-box testing of a campus web app: broken access control and missing authorization.",
    stack: ["Burp Suite", "OWASP Top 10"],
    status: "DISCLOSED",
    // TODO: add year
    summary:
      "Black-box security assessment of a student-built web application deployed to the university community, with findings reported through responsible disclosure.",
    highlights: [
      "Identified broken access control and missing server-wide authorization checks (OWASP A01, A05).",
      "Wrote vulnerability disclosures with reproduction steps, impact assessment, and remediations.",
    ],
  },
  {
    slug: "uwb-finder",
    title: "Ultra Wideband Finder",
    category: "mobile",
    tagline:
      "iOS app that uses UWB to help people find each other with high accuracy.",
    stack: ["Swift", "SwiftUI", "NearbyInteraction", "Firebase"],
    status: "SHIPPED",
    // TODO: add year
    summary:
      "Uses Apple's NearbyInteraction framework and the Ultra Wideband chip to point friends toward each other with high accuracy at close range.",
    highlights: [
      "SwiftUI interface with Firebase for real-time sync.",
      "Deployed to a group of 20+ users.",
    ],
  },
];

const seen = new Set<string>();
for (const p of projects) {
  if (seen.has(p.slug)) {
    throw new Error(`Duplicate project slug: "${p.slug}"`);
  }
  seen.add(p.slug);
}

/** Look a project up by slug. Returns undefined if it doesn't exist. */
export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}