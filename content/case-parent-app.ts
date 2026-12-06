import type { DepthConfig, Section } from "@/components/case/RichCaseStudy";

// ---------------------------------------------------------------------------
// BHANZU PARENT APP CASE STUDY. Copy comes from Shanica's own Figma case study
// frame ("UI/UX Case Study Template", Case Study file), rewritten in plain
// language and set in the shared case-study template. Sections follow the
// steps she took on this project, in order. Images are rendered from that
// frame: the boards as she designed them (in-image headings cropped off), and
// the final screens re-composed on a transparent background. Left out on
// purpose: decorative illustrations, the persona photos on the empathy maps,
// and a reflection, which the frame does not have.
// ---------------------------------------------------------------------------

export const PARENT_META = [
  { label: "Role", value: "UX Designer" },
  { label: "Timeline", value: "1 week, 2021" },
  { label: "Product", value: "Native mobile app, Android and iOS" },
  { label: "Scope", value: "Parent survey, information architecture, wireframes, visual design, prototype, usability testing", scope: true },
];

const IMG = "/parent-app/";

export const PARENT_SECTIONS: Section[] = [
  {
    id: "overview",
    label: "Overview",
    heading: "Overview",
    blocks: [
      { t: "p", text: "The Bhanzu Parent App is a mobile app for parents whose children take Bhanzu's online math course. It gives them one place to reach Bhanzu's support team and to follow how their child is doing in the course." },
      { t: "p", text: "I designed the app in one week, from a survey of parents through to tested, high-fidelity screens. It launched on the Play Store and the App Store." },
      {
        t: "table",
        rows: [
          ["**My role**", "UX designer. I ran the parent survey, built the empathy maps and the information architecture, sketched and wireframed the screens, set the visual style, designed the final screens, built the prototype and ran the usability tests."],
          ["**Output**", "More than 30 screens in one week"],
          ["**Tools**", "Figma, Miro, Illustrator and Docs"],
          ["**Where it shipped**", "Play Store and App Store"],
        ],
      },
    ],
  },
  {
    id: "context",
    label: "Context",
    heading: "Context",
    blocks: [
      { t: "p", text: "Bhanzu teaches math to children in live online sessions. Parents pay for the course, but they had no single way to reach the company. They searched the website for a support contact, called the support number and sent direct messages on social media, sometimes for days, before anyone got back to them." },
      { t: "p", text: "Information about their child's learning was scattered as well, which led to confusion and missed updates." },
      { t: "p", text: "The team needed a product in parents' hands quickly, so I had one week to design it." },
    ],
  },
  {
    id: "the-problem",
    label: "The problem",
    heading: "The problem",
    blocks: [
      { t: "p", text: "Parents could not easily reach support or keep track of their child's learning, because communication was spread across too many channels. That left them confused, missing updates and less involved in their child's math education." },
      { t: "p", text: "**The goal:** one app that brings support and course updates together, so parents can get help quickly and stay involved in their child's learning." },
    ],
  },
  {
    id: "parent-survey",
    label: "Parent survey",
    heading: "Parent survey",
    blocks: [
      { t: "p", text: "Before designing anything, I ran a survey with Bhanzu parents. I kept every response confidential so parents could answer openly, then looked for the themes, feelings and needs that came up again and again. I turned them into empathy maps that record what parents said, thought, did and felt." },
      { t: "p", text: "Three patterns stood out:" },
      {
        t: "ul",
        items: [
          "**Parents could not get through to support.** One parent had been trying to reach the team for days, moving between the website, the phone line and social media messages. They felt frustrated, worried and disconnected.",
          "**Parents wanted regular updates on progress.** Another wondered how their child was doing in the course and looked for progress reports, grades or any sign of performance. They felt curious, uncertain and caring.",
          "**Parents wanted one channel.** A third found it exhausting to go through different channels. They wanted one place to reach the support team and a way to ask for a call back.",
        ],
      },
      { t: "p", text: "These became the two jobs the app had to do well: getting help, and following a child's progress." },
    ],
  },
  {
    id: "feature-priority",
    label: "Feature priority",
    heading: "Feature priority",
    blocks: [
      { t: "p", text: "With the survey themes in hand, I listed the features parents needed and sorted them by how urgent and how important each one was, so the first version would solve the most pressing problems within the week." },
      {
        t: "ul",
        items: [
          "**Urgent and important:** upcoming sessions and parent-teacher meeting updates, so parents always know what comes next.",
          "**Important, less urgent:** progress tracking with clearer performance details, such as completed lessons and scores.",
          "**Urgent, less important:** a dark mode.",
          "**Neither urgent nor important:** a parent community forum.",
        ],
      },
      { t: "p", text: "The first two shaped the home screen. Dark mode and the forum stayed out of this version." },
    ],
  },
  {
    id: "information-architecture",
    label: "Information architecture",
    heading: "Information architecture",
    blocks: [
      { t: "p", text: "I mapped the app's structure in Miro before drawing any screens. After onboarding, parents log in or sign up and land on Home. From Home they reach the menu, their child's profile, notifications and an intro video, and Home itself carries the parts they use most." },
      { t: "figure", src: `${IMG}information-architecture.webp`, alt: "Information architecture of the Bhanzu Parent App: onboarding, log in or sign up, Home, then the menu, child profile, notifications, intro video and the home components", caption: "Information architecture, mapped in Miro" },
      {
        t: "ul",
        items: [
          "**Help and support** sits in the menu. Parents pick an issue type (technical, curriculum or payment), see a resolution for it, and can chat with the team if that does not solve it. Every issue they raise is kept in Issue history.",
          "**Sessions:** the upcoming session with its join link and batch timing, and a way to cancel a session.",
          "**Support from Home:** a call back from the parent's relationship manager (RM).",
          "**Progress:** attendance, parent-teacher meeting details with the teacher's feedback history, assignments before and after each test, and learning outcomes with worksheets and the status of each module.",
          "**Account:** child profiles with switching between children, settings for notifications and the password, and log out.",
        ],
      },
    ],
  },
  {
    id: "sketches",
    label: "Sketches",
    heading: "Sketches",
    blocks: [
      { t: "p", text: "I started on paper and on a whiteboard. In my notebook sketch of the home screen I noted that the upcoming session is the priority, that parents need support from their RM with a way to get a call back, and that classes should read as a journey: date and time, time stamp, class number, completed." },
      { t: "p", text: "On the whiteboard I worked out the session timeline, with each session's status, learning outcome and worksheet, and tried a slider and a bottom sheet for the session card." },
      {
        t: "figpair",
        items: [
          { src: `${IMG}sketch-notebook.webp`, alt: "Notebook sketch of the Parent App home screen with notes on the upcoming session, RM support and the class journey", caption: "Home screen, in my notebook" },
          { src: `${IMG}sketch-whiteboard.webp`, alt: "Whiteboard sketch of the session timeline and a bottom sheet", caption: "Session timeline and bottom sheet, on the whiteboard" },
        ],
      },
    ],
  },
  {
    id: "wireframes",
    label: "Wireframes",
    heading: "Wireframes",
    blocks: [
      { t: "p", text: "I turned the sketches into low-fidelity wireframes in Figma: Home, the menu, learning outcomes, module worksheets, Issue history, sign up, changing the password, the confirmation message and an error page." },
      { t: "figure", src: `${IMG}low-fidelity-wireframes.webp`, alt: "Grey low-fidelity wireframes of the Parent App screens", caption: "Low-fidelity wireframes" },
    ],
  },
  {
    id: "prototype",
    label: "Prototype",
    heading: "Prototype",
    blocks: [
      { t: "p", text: "I connected the screens into a clickable prototype in Figma that covers every flow: the onboarding slides, sign up, log in with email, Home, notifications, learning outcomes, worksheets, the menu, help and support, parent-teacher meeting feedback, settings, the privacy policy, pop-ups and the error state. This is the prototype I later tested." },
      { t: "figure", src: `${IMG}prototype-flows.webp`, alt: "The Figma prototype with every flow of the Parent App connected", caption: "Every flow, connected in the Figma prototype" },
    ],
  },
  {
    id: "visual-design",
    label: "Visual design",
    heading: "Visual design",
    blocks: [
      { t: "p", text: "For the visual style I used Poppins in four weights, Bhanzu's yellow alongside a light blue, a deep blue and a pink, and three system colours for alerts, success and pop-ups." },
      { t: "h3", text: "Type and colour" },
      { t: "figure", src: `${IMG}style-guide.webp`, alt: "UI style guide: Poppins in regular, medium, semibold and bold; light blue, deep blue, pink and Bhanzu yellow; alert, success and pop-up colours", caption: "Type and colour" },
      { t: "h3", text: "Home" },
      { t: "p", text: "Home brings together what parents asked for most. It shows the upcoming session with its date, time and a button to copy the session link; a way to say the child cannot join; a call back request to the relationship manager, who calls within 48 hours; attendance, as total, conducted and attended sessions; and the next parent-teacher meeting, with join and copy link buttons and the teacher's feedback history. Notifications and the child's profile sit in the top bar." },
      { t: "figure", src: `${IMG}vd-home.webp`, alt: "Annotated Home screen: menu, upcoming session, RM connect, attendance, notifications, child profile, session cancellation and the parent-teacher meeting card", caption: "Home, annotated" },
      { t: "h3", text: "Learning outcomes and worksheets" },
      { t: "p", text: "Learning outcome lists every module in order with its status (completed, ongoing or upcoming) and its dates. Each module states what the child should be able to do by the end of it, and links to its worksheets: downloadable assignments for before and after the module, with answer sheets." },
      { t: "figure", src: `${IMG}vd-learning.webp`, alt: "Annotated Learning outcome screen: learning outcome, modules and worksheets", caption: "Learning outcome, annotated" },
      { t: "h3", text: "Issue history" },
      { t: "p", text: "Issue history keeps every issue a parent has raised, with its date, status and details, so they can follow each one through to resolution. A filter sorts issues by status (open or closed) and by time (the last 30 days, or the latest first)." },
      { t: "figure", src: `${IMG}vd-issues.webp`, alt: "Annotated Issue history screen with its filter", caption: "Issue history, annotated" },
    ],
  },
  {
    id: "final-designs",
    label: "Final designs",
    heading: "Final designs",
    blocks: [
      { t: "p", text: "The finished app has more than 30 screens. These are the main journeys beyond Home." },
      { t: "h3", text: "Getting help" },
      { t: "p", text: "Parents choose an issue under technical, curriculum or payment and read the resolution for it. If that does not help, they can talk to the team. Everything they raise appears in Issue history." },
      { t: "figure", src: `${IMG}final-support.webp`, alt: "Three screens: Help and support issue types, a resolution, and Issue history", caption: "Help and support, a resolution, and Issue history" },
      { t: "h3", text: "Meetings and sessions" },
      { t: "p", text: "Each parent-teacher meeting keeps the teacher's answers on attendance, worksheets and participation, and missed meetings are marked, so parents can see the full record. If a child cannot make a session, the parent picks a reason, such as illness or a holiday, and the session is marked." },
      {
        t: "figpair",
        items: [
          { src: `${IMG}final-ptm.webp`, alt: "Parent-teacher meeting feedback history screen", caption: "Parent-teacher meeting feedback history" },
          { src: `${IMG}final-not-joining.webp`, alt: "Not joining the session: the parent picks a reason", caption: "Telling Bhanzu a child cannot join a session" },
        ],
      },
      { t: "h3", text: "Following the course" },
      { t: "p", text: "Notifications cover password changes, worksheet downloads, call back requests and cancelled sessions. Worksheets are grouped by module and marked as pre-test or post-test, and the menu leads to child progress, help and support, the policies and settings." },
      { t: "figure", src: `${IMG}final-course.webp`, alt: "Three screens: Notifications, Module worksheets and the menu", caption: "Notifications, module worksheets and the menu" },
      { t: "h3", text: "Signing up" },
      { t: "p", text: "Parents sign up with email or Google. If they already have a Bhanzu account, the app tells them to log in with the same details they use for the student dashboard." },
      {
        t: "figpair",
        items: [
          { src: `${IMG}final-register.webp`, alt: "Register screen with email, password and Continue with Google", caption: "Sign up" },
          { src: `${IMG}final-registered.webp`, alt: "Already registered: log in with your Bhanzu student dashboard details", caption: "Already registered" },
        ],
      },
    ],
  },
  {
    id: "usability-testing",
    label: "Usability testing",
    heading: "Usability testing",
    blocks: [
      { t: "p", text: "I tested the prototype with six people. I gave each of them a short overview of the app and then a few simple tasks, and ran the sessions one at a time so each response was their own." },
      { t: "p", text: "Testers found the app easy to use. They singled out reaching the support team, Issue history with its filters and time stamps, progress tracking and notifications." },
      { t: "h3", text: "What testers said" },
      { t: "p", text: "\u201cThe Bhanzu Parent app is user-friendly and intuitive. Navigating through the app and connecting with the support team was easy. Monitoring my child's progress and receiving timely notifications was a positive experience.\u201d" },
      { t: "p", text: "\u201cThe issue history section in the app is helpful. Filtering options and date/time stamps made it easy to track and follow up on raised issues. The app's design and layout are user-friendly.\u201d" },
      { t: "p", text: "\u201cI can easily communicate with the support team through the app, saving me time and hassle. Progress monitoring and timely notifications enhance my involvement in my child's education.\u201d" },
      { t: "p", text: "\u201cThe Bhanzu Parent app's notifications feature is a game-changer. I received timely updates, webinar alerts, and stayed actively involved in my child's education. The app's usability is excellent.\u201d" },
    ],
  },
  {
    id: "impact",
    label: "Impact",
    heading: "Impact",
    blocks: [
      { t: "p", text: "Since launch, the app has moved two numbers that mattered to Bhanzu:" },
      {
        t: "ul",
        items: [
          "**Support response time fell from 48 hours to 12 hours**, because parents now reach the team through one channel.",
          "**One in four parents who use the app recommend the course to others**, a referral rate of 25%.",
        ],
      },
    ],
  },
];

// A shorter case study: three steps (Executive summary, Key decisions, Full
// case study). The Executive summary carries the information architecture
// diagram and the Getting help screen (6 Dec 2026).
export const PARENT_DEPTH: DepthConfig = {
  levels: 3,
  summaryFigures: [`${IMG}information-architecture.webp`],
  sectionMin: {
    "parent-survey": 2,
    "feature-priority": 2,
    sketches: 3,
    wireframes: 3,
    prototype: 3,
    "visual-design": 2,
    "usability-testing": 2,
  },
  introTable: { overview: 1 },
  subLevels: {
    "visual-design": { "Type and colour": 3, Home: 2, "Learning outcomes": 3, "Issue history": 3 },
    "final-designs": { "Getting help": 1, "Meetings and sessions": 2, "Following the course": 2, "Signing up": 3 },
    "usability-testing": { "What testers said": 3 },
  },
};
