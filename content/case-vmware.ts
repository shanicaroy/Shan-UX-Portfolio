import type { DepthConfig, RichCaseStudyProps, Section } from "@/components/case/RichCaseStudy";

// ---------------------------------------------------------------------------
// VMWARE (VCCP) CASE STUDY. Final copy supplied by Shanica (6 Dec 2026,
// "VMware Case Study detailed"), word for word; build around it, do not
// rewrite it. Same template as every other case study (RichCaseStudy): left
// rail, reading depth, comments.
//
// NDA rules: no product screenshots; every visual is an original schematic
// with dummy values (content/vmware-diagrams.ts). No customer names,
// entitlement numbers, or account-tied figures anywhere, including alt text.
// ---------------------------------------------------------------------------

export const VMWARE_NOTICE =
  "This case study is shared under NDA. Every visual is an original schematic with placeholder data: no customer names, entitlement numbers, or account-tied figures appear. Clarity's own documentation is public. Please don't redistribute.";

export const VMWARE_META: RichCaseStudyProps["meta"] = [
  { label: "Role", value: "Senior UX Designer (Senior Consultant), EY" },
  { label: "Timeline", value: "June to November 2023" },
  { label: "Product", value: "VMware Customer Connect cloud service portal (VCCP)" },
  {
    label: "Scope",
    value:
      "The VCCP configurator and its four purchasing flows (new, add-on, renewal, upgrade), plus the connected subscription service pages, rebuilt in the Clarity Design System",
    scope: true,
  },
];

export const VMWARE_SECTIONS: Section[] = [
  {
    id: "overview",
    label: "Overview",
    heading: "Overview",
    blocks: [
      {
        t: "p",
        text: "I was asked to redesign VMware's Cloud Provider purchasing portals and the service portals connected to them, and to move them onto Clarity, VMware's design system. The brief described a visual update, but most of the work was understanding a complex commercial model before changing any screen.",
      },
      {
        t: "p",
        text: "The platform sold cloud infrastructure to businesses. A single service line could carry several kinds of cost at once, sit inside a table nested three levels deep, and behave differently by region and currency. My job was to understand that model first, then make design decisions that worked within the design system rather than adding to it.",
      },
      {
        t: "stats",
        items: [
          { n: "8", c: "variables a buyer weighed on a single service line" },
          { n: "3", c: "levels of drill-down the core table had to support" },
          { n: "4", c: "purchasing flows sharing one configurator" },
          { n: "0", c: "Clarity components that handled the core table out of the box" },
        ],
      },
    ],
  },
  {
    id: "brief",
    label: "The brief",
    heading: "The brief",
    blocks: [
      {
        t: "p",
        text: "The brief was to apply the new design system to these portals and clean them up. I didn't yet understand the platform well enough to do that, so I started by learning how the product was bought rather than by redesigning screens.",
      },
      {
        t: "p",
        text: "This took a long time, and at the time it felt slow. Looking back, it was the step that kept the redesign grounded in how the product actually worked rather than in how the old screens looked.",
      },
    ],
  },
  {
    id: "platform",
    label: "Understanding the platform",
    heading: "Understanding the platform",
    blocks: [
      {
        t: "p",
        text: "The difficulty was in the purchasing model, not the visuals. A single subscription line could carry a one-time cost, a monthly cost, a prepaid cost and an annual cost at the same time. Add-ons carried their own one-time, monthly and annual costs. On top of that sat the service term, the cloud type, the currency, and rules such as a minimum order quantity.",
      },
      {
        t: "p",
        text: "Buyers had to keep all of this in mind before committing money. They were businesses buying cloud infrastructure through multi-step flows, and different user types needed different things from the same flow. The complexity came from the product itself, not from the interface on top of it, so that was what the design had to handle.",
      },
      {
        t: "figure",
        src: "vmw-line-variables",
        alt: "What a buyer weighed on one service line",
        caption: "What a buyer weighed on one service line. Schematic of the problem, redrawn for this case study. No VMware data.",
      },
    ],
  },
  {
    id: "constraint",
    label: "The constraint",
    heading: "The constraint",
    blocks: [
      {
        t: "p",
        text: "The portal needed a table inside a table. Each parent row was a state. Expanding it showed a nested table of the products in that state, and expanding a product showed the specific purchase. That meant three levels of drill-down in one place, for people who needed to keep track of all of it.",
      },
      {
        t: "p",
        text: "The engineering manager brought this to me and asked how I wanted to approach it. I started by checking what Clarity already offered. We reviewed it together, and his conclusion was that Clarity had no equivalent component and no alternative pattern for it.",
      },
      {
        t: "p",
        text: 'Clarity\'s own team had documented why. Their public page on the [hierarchical datagrid](https://github.com/vmware-archive/clarity/wiki/Hierarchical-Datagrid) notes that the pattern "confused hierarchy (instead of reinforcing it)". It also describes the failure I was most concerned about. A nested table often took up the full height of its parent and hid the parent\'s rows, and when teams nested three or four levels deep, people had to scroll to find where they had started.',
      },
      {
        t: "p",
        text: "This confirmed the gap was real rather than something we had missed, and it showed me which risk the design had to manage.",
      },
      {
        t: "figure",
        src: "vmw-nesting",
        alt: "The structure the brief implied, and the risk Clarity documented",
        caption: "The structure the brief implied, and the risk Clarity documented. Redrawn from Clarity's public documentation, not from VMware UI.",
      },
    ],
  },
  {
    id: "decision",
    label: "The decision",
    heading: "The decision",
    blocks: [
      {
        t: "p",
        text: "One option was to ask engineering to build a new custom component. I didn't want that. A one-off component is something the whole design system then has to maintain, and it moves the product away from the system rather than into it.",
      },
      {
        t: "p",
        text: "Instead, I proposed building it from parts Clarity already had, by grouping existing components into one composed component that behaved the way this nested table needed to while still looking and feeling like Clarity. I had started working this out with a colleague before the meeting, so I came in with a proposed direction rather than an open question.",
      },
      {
        t: "figure",
        src: "vmw-compose",
        alt: "Composing from existing Clarity parts",
        caption:
          "Composing from existing Clarity parts: expandable row, datagrid and detail pane patterns, grouped into one composed component instead of a custom build. Conceptual only, not VMware UI.",
      },
      {
        t: "p",
        text: "We agreed on three things. The component would keep Clarity's look and feel, its colours would map to Clarity equivalents, and engineering would decide whether to combine the existing components or formalise the grouped one as a single component. This kept the design system intact while still meeting the need.",
      },
    ],
  },
  {
    id: "minimum-width",
    label: "Designing for minimum width",
    heading: "Designing for minimum width",
    blocks: [
      {
        t: "p",
        text: "The service page had a cost summary that changed with the buyer's choices. By default it showed one item. When the buyer selected a quantity in the table below, it filled in with the costs that applied, such as one-time or monthly, with one card per cost type.",
      },
      {
        t: "p",
        text: "That growth caused a problem that only showed at the smallest screen size. I do detailed design at 1920px, because that is where the fine decisions get made. A developer kept bringing me back to the minimum width, and he was right to. A page has to hold together at the smallest size it will run at, not only at the size where it looks best.",
      },
      {
        t: "figure",
        src: "vmw-min-width",
        alt: "How the cost summary affected the table at minimum width",
        caption: "How the cost summary affected the table at minimum width. Schematic, not VMware UI.",
      },
      {
        t: "p",
        text: "At minimum width, a third cost card wrapped onto a second line and added roughly 72 to 80 pixels. On its own that is small, but it pushed the table down, and the table was the reason the page existed. Pushed far enough, a buyer would land on the page without seeing the thing they came to do.",
      },
      {
        t: "p",
        text: "I pushed back on it. The developer made a fair point that the user was still on the same page. But being on the page and being able to see the table are different standards, and I held to the second one. This constraint did not have a clean solution. Even at large sizes, with everything expanded, the table was tight, partly because the page had so much to show at once. The standard I held then is the one I still use: the page's main task stays visible without scrolling, and everything else adjusts around it.",
      },
    ],
  },
  {
    id: "engineering",
    label: "Working with engineering",
    heading: "Working with engineering",
    blocks: [
      {
        t: "p",
        text: "I didn't make either of these decisions alone or by authority. I made them by coming into engineering conversations with a point of view, holding it when there was real pushback, and reaching something we both trusted. The composed component came out of discussion with the engineering manager. The minimum-width standard came from holding my position with a developer who had a fair counter-argument.",
      },
      {
        t: "p",
        text: "I also worked close to the build throughout. I often reviewed built screens in the live product with the browser's developer tools open, checked them against the design and adjusted details in place. A lot of the finishing happened in the build rather than in the design file, which is why the mapping to Clarity held once it reached code.",
      },
      {
        t: "p",
        text: "When a question came up about adding search to one of the flows, I validated it with a product owner on the backend team rather than with a business user. I knew at the time that it was a shortcut, and it is the first thing I would change.",
      },
    ],
  },
  {
    id: "outcome",
    label: "Outcome",
    heading: "Outcome",
    blocks: [
      {
        t: "p",
        text: "The redesign covered the Cloud Provider portal and the service portals connected to it, rebuilt in Clarity and worked through with engineering to the build.",
      },
      {
        t: "p",
        text: "I don't have outcome metrics from this work, so I haven't included any. What I can show is the work and the decisions within it.",
      },
    ],
  },
  {
    id: "reflection",
    label: "Reflection",
    heading: "Reflection",
    blocks: [
      {
        t: "p",
        text: "**Who I validate decisions with.** A product owner can explain how a system works. Only the user can say whether a feature helps at the moment they are stuck. As I move into leading design, I see protecting that difference, and pushing for access to real users even when someone closer is easier to reach, as part of the job.",
      },
      {
        t: "p",
        text: "**Getting involved earlier.** Much of this portal's difficulty came from what was being sold, not from the screens selling it. Eight variables on one line is a commercial-model problem before it is an interface problem, and the three-level table exists because the model underneath is layered. I treated the model as fixed and designed the best portal I could on top of it. Now I would want to be involved earlier, while the model is still being shaped, and ask whether the product could be simpler to buy, not only simpler to use.",
      },
      {
        t: "p",
        text: "**Making my understanding shared.** I built my understanding of the platform on my own, and it stayed in my head. Today I would make it visible as a map the whole team could refer to, so my understanding became the team's. That is part of leading the work, not only doing it, and this project is where I started to see that.",
      },
      {
        t: "note",
        text: "Clarity is open source under the MIT license, and its documentation and components are public. All VMware product screens and customer data are omitted under NDA. The diagrams are schematics redrawn for this case study, not reproductions of VMware UI.",
      },
    ],
  },
];

/**
 * Reading depth: a short case study, so three steps. The Executive summary is
 * each section's opening paragraph, the figures row, and two diagrams (the
 * problem and the decision); Key decisions adds the other two diagrams.
 */
export const VMWARE_DEPTH: DepthConfig = {
  levels: 3,
  summaryFigures: ["vmw-line-variables", "vmw-compose"],
};
