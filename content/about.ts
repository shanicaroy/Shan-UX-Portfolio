// ---------------------------------------------------------------------------
// About page content (Dec 2026 redesign). The words are the page's existing
// content, plus her own "How I work" and "How I lead design" copy from the
// earlier site (content/leadership.ts). Adjusted on purpose:
//  - the LinkedIn follower count is out (job credibility, not creator numbers)
//  - "Currently: UX Design Lead, EY" reads "Most recently", since she has left EY
//  - talks: "20+ talks and workshops", her latest figure
// ---------------------------------------------------------------------------

import type { LogoKey } from "@/components/home/home-data";
import { howILead, howIWork, leaderLifecycle } from "@/content/leadership";

export const ABOUT_LEAD = howIWork.support;

export const ABOUT_BODY = [
  "I am a lead product designer based in Dubai. I started my career in visual design, moved into UI/UX, and now I find myself exploring what it means to design experiences where AI agents act on our behalf. Through these shifts, “product designer” has felt like the most natural description of what I do.",
  "Much of my experience has been in large enterprise environments, including work at EY on cloud platforms for VMware, logistics tools for Dell, and support experiences for Oracle. Working in these firms taught me to consider business priorities, technical constraints, and human needs together, and to make thoughtful decisions when they compete.",
  "My interest in psychology and neuroscience keeps me curious about how people understand information, make decisions, and develop trust. As the work changes, I keep revisiting my assumptions, sharpening my craft, and building things that challenge what I know.",
];

export const ABOUT_TAGS = [
  { label: "Role", value: "UX Design Lead" },
  { label: "Based in", value: "Dubai, UAE" },
  { label: "Experience", value: "8 years in UX" },
] as const;

// Photos (Dec 2026: Shanica's originals, exported at twice their shown size).
export type Shot = { src: string; w: number; h: number; alt: string; meta?: string; title?: string; srcSet?: string; sizes?: string };
export const SHOTS = {
  portal: {
    src: "/about/vmware-portal-2400.webp",
    srcSet: "/about/vmware-portal-1280.webp 1280w, /about/vmware-portal-2400.webp 2400w",
    sizes: "(max-width: 1023px) 100vw, 1240px",
    w: 2400,
    h: 1670,
    meta: "VMware - 2023",
    title: "Cloud Service Portal (Enterprise Saas Solution)",
    alt: "Shanica Roy with five members of the VMware Cloud Service Portal group",
  },
  vmwareSession: { src: "/about/vmware-session.webp", w: 1000, h: 1500, meta: "VMware - 2023", title: "Cloud Service Portal", alt: "Shanica Roy and another attendee looking at cards beside a table of sticky notes" },
  sprints: { src: "/about/design-sprint.webp", w: 1000, h: 742, meta: "Bhanzu - 2023", title: "Facilitating UX Design Sprints", alt: "The team around the table at UX Design Sprint 1.0" },
  team: { src: "/about/team.webp", w: 1000, h: 735, meta: "Bhanzu DevOps team", title: "Team photo", alt: "Shanica Roy with the Bhanzu DevOps team on an office terrace" },
  roundtable: { src: "/about/rtc-roundtable.webp", w: 1000, h: 709, meta: "ISDI Parsons RTC - 2025", title: "Round table on AI x Design: Reimagining Creativity", alt: "A round-table discussion with sticky notes on a large sheet of paper" },
  rtcTalk: { src: "/about/rtc-conversation.webp", w: 1000, h: 1014, meta: "ISDI Parsons RTC - 2025", title: "Round Table Conference", alt: "Shanica Roy in conversation with three other participants at the Round Table Conference" },
  booth: { src: "/about/maze-booth.webp", w: 1000, h: 1119, meta: "UXDX Berlin - 2023", title: "Maze Booth", alt: "Shanica Roy with two people at the Maze booth" },
  uxdx: { src: "/about/uxdx-2025.webp", w: 1000, h: 1030, meta: "UXDX EMEA - 2025", title: "Closing day", alt: "Shanica Roy with another attendee in front of the closing screen at UXDX EMEA" },
  demo: { src: "/about/live-demo.webp", w: 1000, h: 1426, meta: "Future Product Days - 2023", title: "Live demo design discussion", alt: "Shanica Roy explaining a design at a demo table" },
  qa: { src: "/about/qa-session.webp", w: 1000, h: 932, meta: "UX design fireside chat", title: "In-person Q&A session", alt: "Shanica Roy standing beside a slide that reads Q&A Session" },
  desk: { src: "/about/06-desk.webp", w: 559, h: 650, meta: "Bhanzu - 2023", title: "How my desk looks like", alt: "A desk with a board of sticky notes on the monitor" },
} satisfies Record<string, Shot>;

export const PEOPLE = {
  title: "People Leadership",
  intro: "Design leadership compounds when knowledge, judgment, and confidence move through a team.",
  numbers: [
    { value: "5,000+", label: "designers taught and mentored" },
    { value: "20+", label: "talks and workshops" },
  ],
  notes: [
    "Teaching design through structured programs, workshops, critique, and practical project work.",
    "Mentoring designers across UX craft, product thinking, portfolios, career decisions, and professional growth.",
    "Building spaces where designers can learn from one another and develop stronger professional judgment.",
  ],
};

export const PHILOSOPHY = [
  "My approach to design is greatly influenced by my background from earlier in my career as a front-end developer, which is to say that I leverage systems thinking wherever possible – and think about each design decision within the context of the rest of the product.",
  "I particularly excel where I can lead projects that impact multiple surfaces of the product or organization. Whether it’s helping shape product strategy, conducting research, prototyping interface, pairing directly with analysts or engineers, QAing the product, or simply iterating on feature releases: I enjoy working across the product lifecycle in whatever format is necessary for the team.",
  "I strive to create design that is backed in discovery, data, a strong understanding of technical constraints, and the priorities of the business.",
];

export const HOW_I_WORK = howIWork.principles;
export const HOW_I_LEAD = howILead;
export const LIFECYCLE = leaderLifecycle.steps;

// ---------------------------------------------------------------------------
// Experience, the way LinkedIn lists it: the company with its logo, each role
// under it with years and one line on the work. From her own record: EY
// (Senior UX Designer from June 2023 on Fortune 500 client work, UX Design Lead
// from June 2025 on EY's internal platforms), Bhanzu (design system, CLM, Parent
// App), VirtuBox (six-month contract, sole designer on the kiosk), Unschool.
// TODO(Shanica): exact months for the LinkedIn-style dates, if wanted.
// ---------------------------------------------------------------------------

export type Role = { title: string; years: string; type?: string; note: string; clients?: LogoKey[] };
export type Company = { logo: LogoKey; company: string; roles: Role[] };

export const EXPERIENCE_FULL: Company[] = [
  {
    logo: "ey",
    company: "Ernst & Young",
    roles: [
      { title: "UX Design Lead", years: "2025", note: "Led UX on EY’s internal platforms." },
      { title: "Senior UX Designer", years: "2023 – 2025", note: "Fortune 500 client work across cloud, logistics, CRM and design systems.", clients: ["vmware", "dell", "oracle", "bunge"] },
    ],
  },
  { logo: "bhanzu", company: "Bhanzu", roles: [{ title: "UX Designer", years: "2021", note: "Designed Bhanzu’s design system, the CLM tool and the Parent App." }] },
  { logo: "virtubox", company: "Virtubox Infotech", roles: [{ title: "UI/UX Designer", years: "2020", /* type: "Contract" hidden for now (13 Dec 2026) */ note: "Sole designer on the VirtuBox mall kiosk, a wayfinding guide for shoppers." }] },
  { logo: "unschool", company: "Unschool", roles: [{ title: "Graphic Design Instructor", years: "2019", note: "Taught graphic design and mentored students." }] },
];

// Her tool stack (Shanica, 1 and 2 Dec 2026), grouped. Logos in /public/tools/
// are the official marks from open icon sets (svg-logos, Simple Icons).
// `dark` says how a dark logo shows on the Dark theme.
export type Tool = { name: string; logo?: string; dark?: "invert" | "light" };
export const TOOLS: { group: string; tools: Tool[] }[] = [
  {
    group: "Design",
    tools: [
      { name: "Figma", logo: "/tools/figma.svg" },
      { name: "Miro", logo: "/tools/miro.svg" },
      { name: "Adobe Creative Cloud", logo: "/tools/adobe-creative-cloud.svg" },
      { name: "Framer", logo: "/tools/framer.svg", dark: "invert" },
    ],
  },
  {
    group: "Research and testing",
    tools: [
      { name: "Maze", logo: "/tools/maze.svg", dark: "invert" },
      { name: "Hotjar", logo: "/tools/hotjar.svg" },
      { name: "Dovetail", logo: "/tools/dovetail.svg", dark: "light" },
    ],
  },
  {
    group: "AI and build",
    tools: [
      { name: "Claude Code", logo: "/tools/claude-code.svg" },
      { name: "Codex", logo: "/tools/codex.svg", dark: "invert" },
      { name: "Cursor", logo: "/tools/cursor.svg", dark: "invert" },
      { name: "v0", logo: "/tools/v0.svg", dark: "invert" },
      { name: "Lovable", logo: "/tools/lovable.svg" },
      { name: "Replit", logo: "/tools/replit.svg" },
      { name: "GitHub", logo: "/tools/github.svg", dark: "invert" },
    ],
  },
  {
    group: "Front-end",
    tools: [
      { name: "HTML", logo: "/tools/html.svg" },
      { name: "CSS", logo: "/tools/css.svg" },
      { name: "JavaScript", logo: "/tools/javascript.svg" },
    ],
  },
  {
    group: "Product and documentation",
    tools: [
      { name: "Jira", logo: "/tools/jira.svg" },
      { name: "Confluence", logo: "/tools/confluence.svg" },
      { name: "Notion", logo: "/tools/notion.svg" },
    ],
  },
];

// ---------------------------------------------------------------------------
// Upcoming talks, a small section on About (not on Writing). Future Product
// Days 2027 in Berlin (talk and workshop) and Friends of Figma Singapore (date
// and topic to come). London is left out for now.
// ---------------------------------------------------------------------------

/** flag: the country's flag beside the place (public/flags, from flag-icons, MIT). */
export type Talk = { event: string; place: string; when: string; flag?: { src: string; country: string }; sessions: { kind: "Talk" | "Workshop"; title: string }[] };

export const TALKS: Talk[] = [
  {
    event: "Future Product Days 2027",
    place: "CityCube, Berlin",
    when: "22 and 23 September 2027",
    flag: { src: "/flags/de.svg", country: "Germany" },
    sessions: [
      { kind: "Talk", title: "Agent Experience: The Next Layer of Product Design" },
      { kind: "Workshop", title: "Agent Experience: Evolving Your Product Design Practice" },
    ],
  },
  { event: "Friends of Figma Singapore", place: "Singapore", when: "Date to be announced", flag: { src: "/flags/sg.svg", country: "Singapore" }, sessions: [] },
];
