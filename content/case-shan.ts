import type { DepthConfig, Section } from "@/components/case/RichCaseStudy";

// ---------------------------------------------------------------------------
// SHAN 2.0 CASE STUDY. Copy is Shanica's own case study document (Nov 2026),
// set in the shared case-study template. Left out on purpose: the "Notes for
// Shanica" page, the outcome numbers still to be added, and the screenshot
// slots, which return once the screenshots exist.
// ---------------------------------------------------------------------------

export const SHAN_META = [
  { label: "Role", value: "Designer, product owner and builder" },
  { label: "Timeline", value: "2026" },
  { label: "Product", value: "AI agent on shanicaroy.com" },
  { label: "Scope", value: "Character, knowledge base, behaviour and actions", scope: true },
];

export const SHAN_SECTIONS: Section[] = [
  {
    id: "overview",
    label: "Overview",
    heading: "Overview",
    blocks: [
      { t: "p", text: "Shan 2.0 is an AI agent that lives on my website and answers visitors on my behalf, using only facts I have written and approved. It is not a chatbot that searches the web or guesses. It speaks in my voice, knows where my boundaries are, and takes people to the right next step, whether that is a call, a cohort or an email to me." },
      { t: "p", text: "I designed it as my second brain: the version of me that is always available to answer the questions I get every day." },
      {
        t: "table",
        rows: [
          ["**My role**", "Designer, product owner and builder. I defined the experience, wrote and approved every answer, designed the character, set the behaviour rules, tested it and shipped it."],
          ["**Where it lives**", "A floating orb on shanicaroy.com, my Framer site"],
          ["**How it runs**", "A serverless backend on Vercel, powered by Anthropic's Claude Haiku model"],
          ["**What it knows**", "A question bank of 78 questions, with answers I wrote and reviewed"],
          ["**What it can do**", "Answer, book calls, quote prices by region, pass requests to my inbox, speak its answers aloud"],
          ["**Cost to run**", "Free tiers for hosting, email and logging. Model usage costs roughly a cent per conversation."],
          ["**Status**", "Live"],
        ],
      },
    ],
  },
  {
    id: "context",
    label: "Context",
    heading: "Context",
    blocks: [
      { t: "p", text: "Most of the questions I receive are the same handful: how to work with me, how to get mentorship, whether I review portfolios, how the cohort works and how to land a UX job. They arrive on LinkedIn, by email, through my website and at events. I cannot answer every one personally, and the people asking should not have to wait days for an answer that already exists." },
      { t: "p", text: "I also run UXPective, speak at conferences, host a podcast and work as a fractional UX lead. My website has to route very different people: a designer looking for guidance, a founder scoping a project, a brand looking to partner, a recruiter checking my background. A static page cannot hold all of those journeys at once." },
      { t: "p", text: "Shan 2.0 is my answer to both. It is my second agent after Case Check, the portfolio-review agent I built for UXPective. Case Check reviews a designer's work. Shan 2.0 represents me." },
    ],
  },
  {
    id: "the-problem",
    label: "The problem",
    heading: "The problem",
    blocks: [
      { t: "p", text: "Anyone can put a chatbot on a portfolio today. Paste a bio into a tool, embed a snippet, and a chat bubble appears in the corner. That is exactly what I did not want, because those bots fail in predictable ways." },
      {
        t: "ul",
        items: [
          "**They guess.** When they don't know something, they produce an answer that sounds right and isn't. For a bot speaking in my name, a confident wrong answer about my experience, my prices or my availability does real damage.",
          "**They sound like nobody.** They answer in a generic assistant voice, full of formatting and filler, not in the voice of the person they represent.",
          "**They dead-end.** \"I'm not sure, please try again later\" leaves the visitor with nothing. Every unanswered question is a lost conversation.",
          "**They talk but don't act.** A visitor who wants to book a call, get a curriculum or hire someone still has to leave the chat and work it out alone.",
          "**They have no boundaries.** They either overshare personal details or shut down any question that feels personal.",
        ],
      },
      { t: "p", text: "My bar was different: an agent I could trust to speak for me when I am not in the room." },
    ],
  },
  {
    id: "constraints",
    label: "Constraints",
    heading: "Constraints",
    blocks: [
      { t: "p", text: "I set these before building anything, and they shaped every decision that followed." },
      {
        t: "ul",
        items: [
          "**Zero or minimal cost.** No paid chatbot platforms or subscriptions. Free tiers wherever possible.",
          "**My existing site stays.** Shan 2.0 had to plug into my live Framer site through a script, not force a rebuild.",
          "**Keys never reach the browser.** The model's API key lives on the server only.",
          "**I am the only source of truth.** Every fact it states about me comes from answers I wrote and approved.",
          "**Nothing goes live without my review.** New answers are shown to me in full before they reach the agent.",
          "**Fast enough to feel like a conversation.** Speed beats features.",
          "**Plain, polished text.** No markdown symbols, no em dashes, no robotic phrasing.",
        ],
      },
    ],
  },
  {
    id: "principles",
    label: "Principles",
    heading: "Principles I designed by",
    blocks: [
      { t: "p", text: "I see agent experience as the next layer of product design. With a traditional interface, we design what people see and click. With an agent, we also design what it knows, how it decides, what it does on someone's behalf and how it behaves when it is wrong. The screen is the smallest part of it." },
      { t: "p", text: "Shan 2.0 was my chance to apply that thinking to the agent I care about most: the one speaking for me. These are the principles behind every decision in this case study." },
      {
        t: "ol",
        items: [
          "**Truth over plausibility.** Shan 2.0 states facts about me only from answers I wrote and approved. A plausible guess is treated as a failure, not a fallback.",
          "**Never a dead end.** Every reply leaves the visitor with an answer, a link or a clear next step. \"Try again later\" is never an acceptable response.",
          "**It sounds like me.** Voice is part of trust. If the agent speaks in a generic assistant tone, people stop believing it represents me.",
          "**Act, don't just answer.** When the right next step is a call, a price or a request to me, the agent takes the visitor there instead of describing it.",
          "**Boundaries are designed, not defaulted.** It shares my approved story warmly and holds back private details gracefully. It never shuts a question down coldly, and never overshares.",
          "**People stay in the loop where it matters.** I approve every answer before it goes live, and requests that need a human, like curriculum and hiring, come to me personally.",
          "**Failure is part of the experience.** When something breaks behind the scenes, the visitor still gets a helpful answer I wrote in advance. They never see an error.",
          "**Honest about what it is.** It introduces itself as Shan 2.0, my second brain trained by me. It never pretends to be me.",
        ],
      },
    ],
  },
  {
    id: "designing-the-character",
    label: "The character",
    heading: "Designing the character",
    blocks: [
      { t: "p", text: "I wanted Shan 2.0 to feel like a presence on my site, not a support widget. So instead of a chat bubble icon, it is a glowing yellow orb with two white capsule eyes that blink. I started from a visual reference of a warm, sun-like sphere and refined it until it felt like mine." },
      { t: "p", text: "The colour took the most iterations. The first version had a sharp, orange edge that felt harsh. I moved to a softer build: a yellow outer edge with a warm centre, like a yolk. Too light lost the warmth, too dark felt heavy, so I settled on mostly yellow with just a pinch of orange. The final detail was placing that orange glow exactly between the eyes, so the face reads as the centre of the orb." },
      { t: "p", text: "The blink is what makes it feel alive. I tuned it to happen often enough to notice, about every four seconds, without becoming a distraction. Early on, the orb blinked constantly while it was thinking. I removed that, so it blinks at the same calm pace whether the chat is open or closed. A nervous agent does not inspire trust." },
      { t: "p", text: "The rest of the interface stays quiet so the character can lead:" },
      {
        t: "ul",
        items: [
          "**Name and subtitle.** \"Shan 2.0\" with \"Shanica's 2nd Brain\" beneath it. I always use \"2.0\", so it is never confused with me.",
          "**Greeting.** It introduces itself honestly: Shanica Roy's 2nd Brain, trained by Shanica on everything she knows.",
          "**Starter questions.** Five chips for the questions people ask most: how to work with me, my journey, mentorship, portfolio reviews and help getting a UX job.",
          "**Typography.** Inter throughout, matching my website.",
          "**Details.** The send icon matches the microphone's stroke weight, and clicking anywhere outside the chat closes it.",
        ],
      },
    ],
  },
  {
    id: "how-it-works",
    label: "How it works",
    heading: "How it works",
    blocks: [
      { t: "p", text: "Shan 2.0 has three parts: the chat on my website, a small server that holds the brain, and the model that writes the replies. Visitors only ever touch the chat. Everything sensitive, from the API key to my approved answers, stays on the server." },
      {
        t: "ul",
        items: [
          "**The chat.** A lightweight script added to my Framer site. It draws the orb, sends questions, shows answers, handles voice and turns signals into buttons, with no changes to the site itself.",
          "**The server.** A serverless function on Vercel. It holds the key, adds my approved answers and rules to every request, tells the model the visitor's likely region, retries when the model is briefly unavailable, and emails requests through Resend. It can also log each question to a Google Sheet.",
          "**The model.** Anthropic's Claude Haiku. I chose it for speed and cost, because a reply that takes too long stops feeling like a conversation. My knowledge base is cached between messages, so a large brain stays fast and cheap.",
        ],
      },
      { t: "figure", src: "shan-reply-flow", alt: "How one reply travels between the browser, my server and outside services", caption: "How one reply travels: browser, server and services" },
      { t: "p", text: "The model only decides what to say and what should happen next. My server shapes what it knows before it replies, then checks, emails and logs after; the chat turns its signals into buttons." },
    ],
  },
  {
    id: "building-the-knowledge-base",
    label: "Knowledge base",
    heading: "Building the knowledge base",
    blocks: [
      { t: "p", text: "Shan 2.0 knows only what I teach it. I built that knowledge as a question bank of 78 questions, the ones visitors actually ask, grouped into six areas: about me, working with me, mentorship and UXPective, portfolio and career help, content and events, and questions about Shan 2.0 itself." },
      { t: "p", text: "I answered the bank by dictating in batches, the way I would answer someone in person. Raw dictation is not how I want to be represented in writing, so every answer was rewritten into polished, professional and conversational language. Nothing was pasted word for word from my notes." },
      { t: "p", text: "Each answer also carries a note on behaviour, not just content. Some answers are shared only when someone asks directly. Some must always include a specific link. Some come with a rule about what never to say. These notes are where most of the agent's judgement lives." },
      { t: "p", text: "The most important step was the review gate. Before any answer reached the agent, I reviewed the complete question bank in a shared document and approved it. That review caught details a generic bot would happily have repeated: a professional title I don't use, a course that had been described as a degree, a combined figure presented as if it came from one source, and conferences I attended but did not speak at. Every one was corrected before Shan 2.0 ever said it." },
      { t: "p", text: "Links were treated the same way. I collected every link in one place and checked them. Where a page didn't exist yet, the answer says so honestly instead of inventing a URL." },
      { t: "p", text: "The final brain holds 74 approved answers. The remaining questions became behaviour rules rather than scripted answers: how to handle off-topic questions, rude messages and language." },
    ],
  },
  {
    id: "keeping-answers-factual",
    label: "Keeping it factual",
    heading: "Keeping answers factual",
    blocks: [
      { t: "p", text: "The biggest risk with any language model is that it fills gaps with something plausible. For an agent speaking in my name, I treated that as the core design problem, not an edge case. No single rule solves it, so I layered safeguards across the prompt, the code and my own process." },
      {
        t: "table",
        head: ["What could go wrong", "What I designed", "Where it lives"],
        rows: [
          ["It invents a fact about me", "My approved answers are the only source of truth. It can adapt the wording to the question, but facts, figures and links stay exactly as I wrote them.", "Instructions"],
          ["It repeats a likely-sounding mistake", "A \"never\" list for the errors a model is most likely to make about me: titles I don't hold, degrees I don't have, companies, conferences or links I never listed.", "Instructions"],
          ["It pulls in unverified information", "I removed web search. It first went because it made replies slow, and it also closed the door to anything I hadn't reviewed.", "Architecture"],
          ["It quotes the wrong price", "Prices are fixed in the approved answers. The server tells the agent whether a visitor is likely in India from their browser's time zone, so it picks INR or USD by rule, not by guessing.", "Code"],
          ["It mistypes or invents a link", "The agent never writes booking links itself. It signals that a booking is the right next step, and the website renders the button with the correct link.", "Code"],
          ["It acts on bad information", "A request reaches my inbox only when the visitor has given a name and a valid email. The agent is told never to invent either.", "Code and instructions"],
          ["The model is unavailable", "The visitor gets an answer I wrote in advance, matched to what they asked, instead of an error.", "Code"],
          ["I don't know what it actually said", "Every question and answer can be logged to my own spreadsheet, so I can read real conversations and correct it.", "Process"],
        ],
      },
      { t: "p", text: "I also drew a clear line between two kinds of knowledge. Facts about me come only from the approved answers. General questions about UX, product design, careers and AI are answered from the model's broader knowledge, the way a senior mentor would, because that is where it is genuinely useful. Off-topic questions get the help any good assistant would give, with an honest note that it can't look up live information." },
      { t: "p", text: "These layers reduce the risk of a wrong answer; they don't remove it entirely. That honesty matters. It is why I review the answers before they go live and read the conversation log after." },
    ],
  },
  {
    id: "designing-actions",
    label: "Actions",
    heading: "Designing actions, not just answers",
    blocks: [
      { t: "p", text: "An answer tells someone what to do. An action takes them there. I designed Shan 2.0 so that whenever the right next step is something concrete, the agent moves the visitor into it." },
      { t: "p", text: "**Two kinds of call, two different buttons.** Individuals and businesses need different things from me. For businesses, the first conversation is free, whether it's a project, a fractional role, speaking or a partnership. For designers, personal guidance is a paid 1:1 session. So Shan 2.0 has two buttons: \"Book a free discovery call\" and \"Book a 1:1 call with Shanica\". The agent judges which situation it is in and offers the right one, or neither." },
      { t: "p", text: "**Judgement in the agent, execution in the code.** The agent never writes a booking link. When it decides a call is the right next step, it places a hidden signal at the end of its reply. The website turns that signal into the button, with a label and link I control. The model makes the decision; the code makes sure it happens correctly every time." },
      { t: "p", text: "**Prices in the visitor's currency.** Visitors from India see the cohort price in rupees, and everyone else sees it in US dollars. The agent never asks where someone is. It is told quietly by the server, based on the visitor's browser time zone, and nothing else about the visitor is collected." },
      { t: "p", text: "**Requests that need me, delivered to me.** Some things I want to handle personally. I send the cohort curriculum myself, and I talk to anyone who wants to teach or join the team. When a visitor asks for either, Shan 2.0 asks for their name and email, confirms the request warmly, and emails it to my inbox. The email is set up so I can simply hit reply and reach the visitor directly." },
      { t: "p", text: "**Options at different levels of commitment.** Ask about a portfolio review and Shan 2.0 offers three routes: Case Check for a free, instant review of one case study, a 1:1 call for an in-depth review, and the UXPective team on WhatsApp for quick help. The visitor chooses how much they want to invest." },
    ],
  },
  {
    id: "how-it-reacts",
    label: "How it reacts",
    heading: "How it reacts",
    blocks: [
      { t: "p", text: "An agent's character shows most in the moments that aren't on the happy path. I defined how Shan 2.0 behaves in each of them, so it reacts the way I would." },
      { t: "p", text: "**How it speaks.** Replies are short, usually two to four sentences, and only longer when the question needs depth, like career advice. It writes in plain text with no formatting symbols and no em dashes. It never asks anyone to follow or subscribe; it invites them to connect. It refers to me as Shanica and to itself as Shan 2.0, and replies in English unless a visitor asks for another language." },
      {
        t: "table",
        head: ["When a visitor...", "Shan 2.0..."],
        rows: [
          ["Talks to it as if it's me (\"how old are you?\")", "Treats \"you\" as meaning me and answers naturally, exactly as it would for \"how old is Shanica?\""],
          ["Asks about my background, family or how I grew up", "Shares the story I approved, warmly and with context, instead of shutting the question down"],
          ["Asks for private details beyond that story", "Shares what it can, gently says that's as much as it can share, and offers a useful next step"],
          ["Asks for my phone number or personal email", "Never shares them. It offers a 1:1 call or the team email instead."],
          ["Asks something I haven't covered", "Answers from what it knows about me and its general UX knowledge, without inventing facts, then gives the best next step"],
          ["Asks an off-topic question", "Helps the way any good assistant would, and is honest that it can't check live information"],
          ["Is rude", "Says so, the way I would, and asks for kindness without engaging with the rude part"],
        ],
      },
      { t: "p", text: "The rude-message response is the one place I fixed the exact words: \"That's rude. I'm Shanica's second brain, and I react exactly the way she would, so I find that rude. I'd really appreciate it if you could be kind when you talk to me.\" I wanted it to hold a boundary with self-respect, not apologise or play along." },
      { t: "p", text: "**When something breaks.** Visitors never see an error. If the model is briefly unavailable, the server retries once. If the connection drops, the chat retries once more. If it still can't reach the model, the chat answers from routes I wrote in advance: a portfolio question gets Case Check and a 1:1 call, a business question gets the discovery call, and a mentorship question gets the cohort page and a free call with my team. Behind the scenes, every failure is logged privately for me to fix." },
      { t: "p", text: "**Voice.** Every reply has a listen button that reads it aloud, and visitors can ask questions by speaking into a microphone. Both use the browser's built-in speech features, so they cost nothing to run. Voice stops the moment the chat closes, the visitor taps again, or they switch away from the page." },
    ],
  },
  {
    id: "testing-in-the-real-world",
    label: "Testing",
    heading: "Testing in the real world",
    blocks: [
      { t: "p", text: "I tested Shan 2.0 the way visitors would use it: on my live site, on desktop and on my phone, asking real questions in different ways. Most of what I learned came from things that broke, and each fix made the agent more trustworthy." },
      { t: "p", text: "**Replies were too slow.** Early answers took long enough to feel broken. I removed web search, chose a fast, lightweight model and set up the knowledge base so it isn't processed from scratch on every message. Replies now feel conversational." },
      { t: "p", text: "**Formatting leaked through.** Answers arrived with asterisks, bold markers and em dashes, which read as machine-written. I added voice rules to the instructions, then a cleanup step in the chat that strips them before display. Instructions alone weren't reliable enough, so the fix lives in two places." },
      { t: "p", text: "**A question hit a dead end.** Asking for a portfolio review once returned \"trouble reaching my brain\". That single reply broke the experience, so I replaced it with retries and the fallback answers I wrote, and removed an email address from the answers that turned out not to exist." },
      { t: "p", text: "**The microphone stayed on.** On my iPhone, the microphone indicator stayed active after the chat closed. I switched the microphone off on iPhones and made every way of leaving the chat stop voice immediately. A visitor should never wonder whether they are still being heard." },
      { t: "p", text: "**The orb looked anxious.** It blinked constantly while thinking. I removed that animation so the orb stays calm." },
      { t: "p", text: "**Boundaries were inconsistent.** \"Tell me about her family\" got a flat refusal, while \"how did she grow up\" got my full story. Same topic, two opposite reactions. I rewrote the rule: lead with the approved context, hold back only genuinely private specifics, and never give a cold no." },
      { t: "p", text: "**A correct answer regressed.** Asked which company I work at, Shan 2.0 said I wasn't working at a company and left out my fractional clients. My instruction to name them \"only if someone asks which companies\" had been read too narrowly. I made the rule explicit: it never says I'm not working, and it names my clients whenever someone asks where I work. This one taught me that every change to the brain needs re-testing against questions that already worked." },
      { t: "p", text: "**Requests didn't reach my inbox.** The logs showed the curriculum request was captured perfectly, with the visitor's name, email and details. The email service simply hadn't been connected in the right place. Once it was, requests arrived as expected." },
    ],
  },
  {
    id: "outcome",
    label: "Outcome",
    heading: "Outcome",
    blocks: [
      { t: "p", text: "Shan 2.0 is live on shanicaroy.com and answers visitors at any hour, in my voice, from facts I approved. It holds 74 approved answers and behaviour rules for the moments that aren't scripted. It routes designers and businesses to two different kinds of call, quotes prices in the visitor's currency, passes curriculum and hiring requests straight to my inbox, and reads its answers aloud." },
      { t: "p", text: "It runs on free tiers for hosting, email and logging. The only running cost is model usage, at roughly a cent per conversation." },
    ],
  },
  {
    id: "reflection",
    label: "Reflection",
    heading: "Reflection",
    blocks: [
      { t: "p", text: "**Most of the design is invisible.** The orb is what people see, but most of my time went into behaviour: what it knows, what it refuses to guess, how it handles a personal question, what happens when something breaks. That is what agent experience design is." },
      { t: "p", text: "**Getting it to answer was easy. Getting it to not answer wrongly was the work.** A model will always produce something. The design job is deciding where that is welcome, like general UX advice, and where it is never acceptable, like facts about me." },
      { t: "p", text: "**Rules need to describe intent, not keywords.** Both of my biggest bugs came from a rule being read too literally. \"Family\" wasn't matched to \"background\", and \"where do you work\" wasn't matched to \"which companies\". Writing rules around what the visitor means made the agent far more consistent." },
      { t: "p", text: "**Separating judgement from execution was the best decision I made.** Letting the model decide what should happen, while code makes it happen, is what made buttons, prices and requests reliable." },
      { t: "p", text: "**Human review is part of the product, not overhead.** My review of the question bank caught mistakes that would have been repeated to every visitor." },
      { t: "p", text: "**What I'd do differently.** I would build a set of test questions on day one and re-run it after every change, and set up conversation logging before launch rather than after." },
    ],
  },
  {
    id: "whats-next",
    label: "What's next",
    heading: "What's next",
    blocks: [
      { t: "p", text: "Shan 2.0 answers and acts well within a single visit. The next stage is making it learn, remember and prove its own quality. These are the capabilities it doesn't have yet, in the order I plan to build them." },
      { t: "h3", text: "Trust and quality first" },
      {
        t: "ol",
        items: [
          "**A test set that runs before every change.** My question bank becomes a list of questions with the facts each answer must contain. Every change to the brain is checked against it, so a regression like the company answer is caught before a visitor sees it.",
          "**A gap report.** Each logged answer gets marked as coming from my approved answers or from general knowledge. The questions it couldn't answer from my bank become a list I review weekly, and the best ones join the bank.",
          "**A visible privacy note.** Now that conversations are logged, visitors should know. One line under the chat will say conversations may be reviewed to improve Shan 2.0.",
          "**A locked-down backend.** Only my websites should be able to use Shan 2.0, with a limit on messages per visitor so nobody can run up costs.",
        ],
      },
      { t: "h3", text: "More agency" },
      {
        t: "ol",
        start: 5,
        items: [
          "**Memory for returning visitors.** Someone who comes back should be able to pick up where they left off, with the conversation stored privately in their own browser.",
          "**Journeys by intent.** A recruiter, a designer and a founder want different things. Shan 2.0 should recognise who it's talking to early and shape the conversation around them.",
          "**Booking inside the chat.** Show available times and confirm a call without the visitor leaving the conversation.",
          "**Awareness of the page.** A visitor on my speaking page is probably asking about speaking. Shan 2.0 should know where it is.",
        ],
      },
      { t: "h3", text: "A better experience" },
      {
        t: "ol",
        start: 9,
        items: [
          "**Updating answers without code.** Today, a change to an answer needs a code update. I want to edit answers in a document and have Shan 2.0 pick them up after my approval.",
          "**My own voice.** The listen button uses the browser's voice, which sounds robotic. A recorded introduction, and eventually my voice for the most common answers, would make it feel like me.",
          "**An accessibility review.** Keyboard navigation, screen reader labels and a reduced-motion option for the blink.",
          "**A live handoff.** When a visitor needs a person now, pass them to my team on WhatsApp with a short summary of the conversation so they don't have to repeat themselves.",
        ],
      },
    ],
  },
];

// Reading depth. Skim: the opening paragraph of each main section, with its
// list or overview table. Highlights adds the constraints, the character, the
// knowledge base, the diagram and the tables. Detail adds every remaining
// paragraph and the testing story. Everything adds what's next, with its
// "Learn more" card.
export const SHAN_DEPTH: DepthConfig = {
  summaryFigures: ["shan-reply-flow"],
  // Executive summary kept short (6 Dec 2026): the build's inner workings start
  // at Key decisions, except How it works, whose diagram the summary carries.
  sectionMin: {
    context: 2,
    constraints: 2,
    principles: 2,
    "keeping-answers-factual": 2,
    "designing-actions": 2,
    "how-it-reacts": 2,
    "designing-the-character": 2,
    "building-the-knowledge-base": 2,
    "testing-in-the-real-world": 3,
    "whats-next": 4,
  },
  introTable: { overview: 1, "keeping-answers-factual": 2, "how-it-reacts": 2 },
  subLevels: { "whats-next": { "Trust and quality first": 4, "More agency": 4 } },
  more: [{ section: "whats-next", h3: "A better experience", title: "Learn more: four improvements to the experience", keepHeading: true }],
};
