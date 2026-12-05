// ---------------------------------------------------------------------------
// The Writing page (Dec 2026): articles, then Scribbles. Talks are not part
// of this page (Shanica, 1 Dec 2026).
//
// Articles: the titles Shanica set for the site (content/writing.ts). Each one
// links out to where it is published, on Medium or LinkedIn.
// TODO(Shanica): every row points to the Medium profile until each article's
// own link (and whether it lives on Medium or LinkedIn) is sent.
//
// Scribbles: photographs with some form of writing on them (notebook pages,
// whiteboards, sticky notes). Until Shanica sends her own set, these are the
// photos of this kind already on the site, with the captions they already have.
// ---------------------------------------------------------------------------

export type Topic = "Agent experience" | "AI and trust" | "Design leadership" | "Product strategy" | "Human behavior";

export type Article = {
  title: string;
  topic: Topic;
  year?: string;
  /** Where it is published. */
  source: "Medium" | "LinkedIn";
  href: string;
};

export const WRITING_INTRO = {
  title: "Writing",
  lead: "I write about UX, product strategy, design leadership, human behavior, and the systems behind how people make decisions.",
};

export const MEDIUM_PROFILE = "https://medium.com/@shanicaroy";

export const TOPICS: Topic[] = ["Agent experience", "AI and trust", "Design leadership", "Product strategy", "Human behavior"];

export const ARTICLES: Article[] = [
  { title: "When products are used by people and agents", topic: "Agent experience", source: "Medium", href: MEDIUM_PROFILE },
  { title: "Evals are a design material, not a QA handoff", topic: "Agent experience", source: "Medium", href: MEDIUM_PROFILE },
  { title: "Designing the permission boundary", topic: "Agent experience", source: "Medium", href: MEDIUM_PROFILE },
  { title: "Leading design without stepping away from the craft", topic: "Design leadership", year: "2026", source: "Medium", href: MEDIUM_PROFILE },
  { title: "Influencing product direction before the first screen", topic: "Product strategy", year: "2025", source: "Medium", href: MEDIUM_PROFILE },
  { title: "Designing for how people actually decide", topic: "Human behavior", year: "2025", source: "Medium", href: MEDIUM_PROFILE },
  { title: "Designing AI features people can trust", topic: "AI and trust", year: "2024", source: "Medium", href: MEDIUM_PROFILE },
];

/** The shape a scribble is shown at; the photo is cropped to it. */
export type ScribbleShape = "tall" | "long" | "square" | "wide";

export type Scribble = { src: string; w: number; h: number; shape: ScribbleShape; alt: string; caption: string; meta: string };

export const SCRIBBLES_INTRO = {
  title: "Scribbles",
  lead: "Notebook pages, whiteboards and sticky notes from the work.",
};

export const SCRIBBLES: Scribble[] = [
  { src: "/parent-app/sketch-notebook.webp", w: 564, h: 666, shape: "tall", meta: "Bhanzu Parent App", caption: "Home screen, in my notebook", alt: "Notebook sketch of the Parent App home screen with notes on the upcoming session, RM support and the class journey" },
  { src: "/about/rtc-roundtable.webp", w: 1000, h: 709, shape: "wide", meta: "ISDI Parsons RTC - 2025", caption: "Round table on AI x Design", alt: "A round-table discussion with sticky notes on a large sheet of paper" },
  { src: "/parent-app/sketch-whiteboard.webp", w: 565, h: 666, shape: "square", meta: "Bhanzu Parent App", caption: "Session timeline and bottom sheet, on the whiteboard", alt: "Whiteboard sketch of the session timeline and a bottom sheet" },
  { src: "/about/06-desk.webp", w: 559, h: 650, shape: "long", meta: "Bhanzu - 2023", caption: "How my desk looks like", alt: "A desk with a board of sticky notes on the monitor and notes beside the laptop" },
  { src: "/clm-images/sprint-3.webp", w: 900, h: 1200, shape: "square", meta: "Bhanzu CLM", caption: "Sprint 3", alt: "The screen set up for UX Design Sprint 3" },
  { src: "/clm-images/sprint-1-team.webp", w: 1600, h: 1200, shape: "wide", meta: "Bhanzu CLM", caption: "Sprint 1, with the whole team in the room", alt: "Sprint 1, with designers, engineers, product managers and operations staff in the room" },
];
