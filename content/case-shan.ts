import type { DepthConfig, Section } from "@/components/case/RichCaseStudy";

// ---------------------------------------------------------------------------
// SHAN 2.0 CASE STUDY. Copy is Shanica's own case study document (Nov 2026),
// set in the shared case-study template, and updated on 17 Dec 2026 from the
// project inventory of the live build (repository shanicaroy/shan-2.0 at
// a63265b): current counts, the conversation design, the handoff routes, the
// failure handling, the accessibility review and what the build does not cover.
// Left out on purpose: the "Notes for Shanica" page, outcome numbers that are
// not measured yet, and the screenshot slots, which return once the
// screenshots exist.
// ---------------------------------------------------------------------------

export const SHAN_META = [
  { label: "Role", value: "Conversation designer, product owner and builder" },
  { label: "Timeline", value: "Sep to Dec 2026" },
  { label: "Product", value: "AI agent on shanicaroy.com" },
  { label: "Scope", value: "Intent taxonomy, dialogue rules, safeguards, handoff and character", scope: true },
];

export const SHAN_SECTIONS: Section[] = [
  {
    id: "overview",
    label: "Overview",
    heading: "Overview",
    blocks: [
      { t: "p", text: "Shan 2.0 is an AI agent that lives on my website and answers visitors on my behalf, using only facts I have written and approved. It is not a chatbot that searches the web or guesses. It speaks in my voice, knows where my boundaries are, and takes people to the right next step, whether that is a call, a cohort or an email to me." },
      { t: "p", text: "I designed it as my second brain: the version of me that is always available to answer the questions I get every day. Most of the work was conversation design: deciding which questions it handles, how it asks when a question is unclear, what it does when it fails, and when it hands the visitor to a person." },
      {
        t: "stats",
        items: [
          { n: "75", c: "intents with an answer I approved" },
          { n: "84", c: "visitor phrasings stored against them" },
          { n: "4", c: "routes from the agent to a person" },
          { n: "0", c: "error messages a visitor can see" },
        ],
      },
      {
        t: "table",
        rows: [
          ["**My role**", "Conversation designer, product owner and builder. I defined the experience, wrote and approved every answer, designed the character, set the behaviour rules, tested it and shipped it."],
          ["**How I built it**", "I directed the build in Claude Code, one change at a time. The decisions, the knowledge, the rules and every approval are mine. The code was written with an AI coding tool."],
          ["**Where it lives**", "A floating orb on shanicaroy.com, my Framer site"],
          ["**How it runs**", "A serverless backend on Vercel, powered by Anthropic's Claude Haiku model"],
          ["**What it knows**", "75 approved answers in six topic groups, plus behaviour rules for what is not scripted"],
          ["**What it can do**", "Answer, ask a clarifying question, book calls, quote prices by region, pass requests to my inbox, take spoken questions and read answers aloud"],
          ["**Cost to run**", "Free tiers for hosting, email and logging. Model usage is estimated at roughly a cent per conversation."],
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
      { t: "p", text: "It is the same problem a support line has: a high volume of repeat questions, a small number that need a person, and one person who can answer them. The design goal is also the same. Resolve the repeat questions in the conversation, and hand over the ones that need me with enough context that nobody has to repeat themselves." },
      { t: "p", text: "I also run UXPective, speak at conferences, host a podcast and take on selective consulting work. My website has to route very different people: a designer looking for guidance, a founder scoping a project, a brand looking to partner, a recruiter checking my background. A static page cannot hold all of those journeys at once." },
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
          "**Ask before assuming.** When a question could mean two different things, it asks one short question instead of picking for the visitor.",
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
      { t: "figure", src: "/shan-images/shan-chat-text-voice.webp", full: "/shan-images/shan-chat-text-voice-full.webp", alt: "Shan 2.0 on shanicaroy.com: tapping the orb opens the chat, where a visitor can ask in text or by voice and listen to the answer", caption: "Tap the orb, ask in text or by voice, listen to the answer. This is an earlier version of the chat, before replies lost their bubble." },
      { t: "p", text: "The colour took the most iterations. The first version had a sharp, orange edge that felt harsh. I moved to a softer build: a yellow outer edge with a warm centre, like a yolk. Too light lost the warmth, too dark felt heavy, so I settled on mostly yellow with just a pinch of orange. The final detail was placing that orange glow exactly between the eyes, so the face reads as the centre of the orb." },
      { t: "p", text: "The blink is what makes it feel alive. I tuned it to happen often enough to notice, about every four seconds, without becoming a distraction. Early on, the orb blinked constantly while it was thinking. I removed that, so it blinks at the same calm pace whether the chat is open or closed. A nervous agent does not inspire trust." },
      { t: "p", text: "The rest of the interface stays quiet so the character can lead:" },
      {
        t: "ul",
        items: [
          "**Name and subtitle.** \"Shan 2.0\" with \"Shanica's 2nd Brain\" beneath it. I always use \"2.0\", so it is never confused with me.",
          "**Greeting.** It introduces itself honestly: Shanica Roy's 2nd Brain, trained by Shanica on everything she knows.",
          "**Starter questions.** Three chips for the questions people ask most: how to work with me, my journey and portfolio reviews. I started with five and cut to three.",
          "**Replies without bubbles.** Only the visitor's messages sit in a bubble. The agent's replies are plain text beside a small orb. I compared working prototypes of both versions before choosing.",
          "**A calm waiting state.** While it prepares a reply, three warm lines shimmer where the answer will appear. I chose this from four loading options I built side by side.",
          "**Room to read.** The chat can expand from the corner to a centred window for longer conversations, and collapses back with Escape or a click outside.",
          "**Typography.** Inter throughout, matching my website.",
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
          "**The server.** A serverless function on Vercel. It holds the key, adds my approved answers and rules to every request, tells the model the visitor's likely region, retries when the model is briefly unavailable, emails requests through Resend and logs each question and answer to a Google Sheet.",
          "**The model.** Anthropic's Claude Haiku. I chose it for speed and cost, because a reply that takes too long stops feeling like a conversation. My knowledge base is cached between messages, so a large brain stays fast and cheap.",
        ],
      },
      { t: "figure", src: "shan-reply-flow", alt: "How one reply travels between the browser, my server and outside services", caption: "How one reply travels: browser, server and services" },
      { t: "p", text: "The model only decides what to say and what should happen next. My server shapes what it knows before it replies, then checks, emails and logs after; the chat turns its signals into buttons." },
      { t: "p", text: "The backend is a single stateless endpoint that takes a conversation and returns a reply. It keeps the last 20 messages of the current visit and stores nothing between visits. That also means the same brain could sit behind another channel later without being rebuilt." },
    ],
  },
  {
    id: "building-the-knowledge-base",
    label: "Knowledge base",
    heading: "Building the knowledge base",
    blocks: [
      { t: "p", text: "Shan 2.0 knows only what I teach it. I built that knowledge as a question bank of 78 questions, the ones visitors actually ask, grouped into six areas: about me, working with me, mentorship and UXPective, portfolio and career help, content and events, and questions about Shan 2.0 itself." },
      { t: "p", text: "In conversation design terms, the bank is an intent taxonomy. Each question is an intent, the different ways a visitor might phrase it are its sample utterances, and the answer is the approved response. Today it holds 75 intents and 84 stored phrasings." },
      { t: "figure", src: "shan-intent-map", alt: "The intent taxonomy: 75 intents with an approved answer in six topic groups, and seven behaviours handled by rules", caption: "The intent taxonomy: 75 answered intents in six groups, and seven behaviours handled by rules" },
      { t: "p", text: "I answered the bank by dictating in batches, the way I would answer someone in person. Raw dictation is not how I want to be represented in writing, so every answer was rewritten into polished, professional and conversational language. Nothing was pasted word for word from my notes." },
      { t: "p", text: "Each answer also carries a note on behaviour, not just content. Some answers are shared only when someone asks directly. Some must always include a specific link. Some come with a rule about what never to say. Nineteen of the answers carry a note like this, and these notes are where most of the agent's judgement lives." },
      { t: "p", text: "The most important step was the review gate. Before any answer reached the agent, I reviewed the complete question bank in a shared document and approved it. That review caught details a generic bot would happily have repeated: a professional title I don't use, a course that had been described as a degree, a combined figure presented as if it came from one source, and conferences I attended but did not speak at. Every one was corrected before Shan 2.0 ever said it." },
      { t: "p", text: "Links were treated the same way. I collected every link in one place and checked them. Where a page didn't exist yet, the answer says so honestly instead of inventing a URL." },
      { t: "p", text: "The taxonomy changed as I tested. One question was removed. Three became behaviour rules rather than scripted answers: off-topic questions, rude messages and language. One intent was split in two when testing showed it was really two different questions, which I cover in the next section." },
      { t: "p", text: "There is no trained language-understanding model behind this. The language model reads the visitor's question against the whole bank on every turn, so the taxonomy works as instructions and examples, not as a classifier with confidence scores. For a bank this size on a personal site, that was the right trade. For a regulated service I would want the classification step separated and measured." },
    ],
  },
  {
    id: "designing-the-conversation",
    label: "The conversation",
    heading: "Designing the conversation",
    blocks: [
      { t: "p", text: "Answers are the content. The conversation is the logic that decides which answer a visitor gets, and what happens when the question is unclear. I designed that logic as a small set of dialogue rules, tested them on my live site, and rewrote them when they failed." },
      { t: "figure", src: "shan-conversation-flow", alt: "How Shan 2.0 handles one turn: check the meaning, ask one clarifying question if needed, answer from the approved answers or give general help, and end with a next step", caption: "How one turn is handled, from the visitor's message to the next step" },
      { t: "p", text: "**Asking when a question is ambiguous.** \"Tell me about her journey\" is one of the three starter questions, and it has two honest answers: my career, or my personal story. The original answer combined both and opened with my childhood, which is not what a recruiter or a founder is asking for. I split the intent in two and added a disambiguation rule. When a question could mean different things and the answer depends on which, Shan 2.0 asks one short question back and offers the likely meanings as tappable replies. The visitor can tap one or type their own." },
      { t: "figure", src: "shan-sample-dialogue", alt: "A sample dialogue: the visitor asks about her journey, Shan 2.0 asks which journey with three tappable options, the visitor picks the professional journey and gets the approved career answer", caption: "A sample dialogue for an ambiguous question, with the rule behind each turn" },
      { t: "p", text: "**Limits on clarifying.** A clarifying question costs the visitor a turn, so I set rules for when not to ask. It does not ask when the question already says which meaning is intended, when the answer would be the same either way, or for simple facts. It asks at most one clarifying question in a row. If the reply is still unclear, it gives the most likely answer and offers the other, so the conversation always moves forward." },
      { t: "p", text: "**Carrying context between turns.** A short reply such as \"both\", \"yes\" or \"tell me more\" is read against the turn before it, so a visitor never has to restate their question." },
      { t: "p", text: "**Mirroring how the visitor speaks.** Some visitors talk to Shan 2.0 as if it is me (\"how did you get into UX?\"). Others ask about me (\"where does she work?\"). It answers in the first person in the first case and the third person in the second. Questions about the chat itself, such as \"are you a bot?\", are always answered as Shan 2.0. It never claims to be me." },
      { t: "p", text: "**Collecting details in conversation.** Two requests need information from the visitor before I can act: a name and email for the cohort curriculum, and a name, email and what they would like to do for anyone who wants to join the team. Shan 2.0 collects these in natural conversation, not through a form. The server checks that a name exists and the email is valid before anything is sent, and the agent is told never to invent either." },
      { t: "p", text: "**Writing replies for a conversation.** Replies are short, usually two to four sentences, with one idea and one next step. They are written as plain sentences with no formatting symbols, which also makes them work when read aloud." },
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
          ["I don't know what it actually said", "Every question and answer is logged to my own spreadsheet, so I can read real conversations and correct it.", "Process"],
        ],
      },
      { t: "p", text: "I also drew a clear line between two kinds of knowledge. Facts about me come only from the approved answers. General questions about UX, product design, careers and AI are answered from the model's broader knowledge, the way a senior mentor would, because that is where it is genuinely useful. Off-topic questions get the help any good assistant would give, with an honest note that it can't look up live information." },
      { t: "p", text: "The whole knowledge base travels with every request as fixed context. There is no search step that could retrieve the wrong passage, which suits a bank of this size. The limit is that grounding is enforced by instruction and by the code paths above. Nothing yet checks a finished answer against the approved answers before it is shown." },
      { t: "p", text: "These layers reduce the risk of a wrong answer; they don't remove it entirely. That honesty matters. It is why I review the answers before they go live and read the conversation log after." },
    ],
  },
  {
    id: "designing-actions",
    label: "Actions and handoff",
    heading: "Designing actions and the handoff to a person",
    blocks: [
      { t: "p", text: "An answer tells someone what to do. An action takes them there. I designed Shan 2.0 so that whenever the right next step is something concrete, the agent moves the visitor into it, and whenever the visitor needs a person, it routes them to the right one." },
      { t: "figure", src: "shan-handoff-paths", alt: "The four routes from Shan 2.0 to a person: a paid 1:1 call for designers, a free discovery call for businesses, a request emailed to my inbox for the curriculum or joining the team, and the UXPective team for cohort and support questions", caption: "Four routes to a person, chosen by who is asking and what they need" },
      { t: "p", text: "**Two kinds of call, two different buttons.** Individuals and businesses need different things from me. For businesses, the first conversation is free, whether it's a project, speaking or a partnership. For designers, personal guidance is a paid 1:1 session. So Shan 2.0 has two buttons: \"Book a free discovery call\" and \"Book a 1:1 call with Shanica\". The agent judges which situation it is in and offers the right one, or neither." },
      { t: "p", text: "**Judgement in the agent, execution in the code.** The agent never writes a booking link. When it decides a call is the right next step, it places a hidden signal at the end of its reply. The website turns that signal into the button, with a label and link I control. The model makes the decision; the code makes sure it happens correctly every time." },
      { t: "p", text: "**Requests that need me, delivered to me with context.** Some things I want to handle personally. I send the cohort curriculum myself, and I talk to anyone who wants to teach or join the team. When a visitor asks for either, Shan 2.0 collects their details, confirms the request warmly, and emails it to my inbox with a one-line summary of what they asked for. The email is set up so I can simply hit reply and reach the visitor directly." },
      { t: "p", text: "**Prices in the visitor's currency.** Visitors from India see the cohort price in rupees, and everyone else sees it in US dollars. The agent never asks where someone is. It is told quietly by the server, based on the visitor's browser time zone, and nothing else about the visitor is collected." },
      { t: "p", text: "**Options at different levels of commitment.** Ask about a portfolio review and Shan 2.0 offers three routes: Case Check for a free, instant review of one case study, a 1:1 call for an in-depth review, and the UXPective team on WhatsApp for quick help. The visitor chooses how much they want to invest." },
      { t: "p", text: "**What the handoff does not do yet.** Every route is asynchronous. There is no live transfer to a person, and the context that reaches me is a one-line summary, not the full conversation. A live handoff to my team with a conversation summary is on the roadmap." },
    ],
  },
  {
    id: "how-it-reacts",
    label: "How it reacts",
    heading: "How it reacts",
    blocks: [
      { t: "p", text: "An agent's character shows most in the moments that aren't on the happy path. I defined how Shan 2.0 behaves in each of them, so it reacts the way I would." },
      { t: "p", text: "**How it speaks.** Replies are short, usually two to four sentences, and only longer when the question needs depth, like career advice. It writes in plain text with no formatting symbols and no em dashes. It never asks anyone to follow or subscribe; it invites them to connect. It replies in English unless a visitor asks for another language." },
      {
        t: "table",
        head: ["When a visitor...", "Shan 2.0..."],
        rows: [
          ["Talks to it as if it's me (\"how old are you?\")", "Answers as me, in the first person. Asked about \"Shanica\" or \"she\", it answers in the third person."],
          ["Asks a question with more than one meaning", "Asks one short clarifying question with tappable options, then answers"],
          ["Asks about my background, family or how I grew up", "Shares the story I approved, warmly and with context, instead of shutting the question down"],
          ["Asks for private details beyond that story", "Shares what it can, gently says that's as much as it can share, and offers a useful next step"],
          ["Asks for my phone number or personal email", "Never shares them. It offers a 1:1 call or the team email instead."],
          ["Asks something I haven't covered", "Answers from what it knows about me and its general UX knowledge, without inventing facts, then gives the best next step"],
          ["Asks an off-topic question", "Helps the way any good assistant would, and is honest that it can't check live information"],
          ["Asks if it is a bot, or if it is really me", "Says it is Shan 2.0, my second brain, and offers a 1:1 call for anyone who wants to reach me"],
          ["Is rude", "Says so, the way I would, and asks for kindness without engaging with the rude part"],
        ],
      },
      { t: "p", text: "The rude-message response is the one place I fixed the exact words: \"That's rude. I'm Shanica's second brain, and I react exactly the way she would, so I find that rude. I'd really appreciate it if you could be kind when you talk to me.\" I wanted it to hold a boundary with self-respect, not apologise or play along." },
      { t: "p", text: "**When something breaks.** Visitors never see an error. I designed the failure path as carefully as the answer path, because a single \"something went wrong\" undoes the trust the rest of the conversation built." },
      { t: "figure", src: "shan-failure-ladder", alt: "What happens when a reply fails: the server retries once, the chat retries once, the chat stops waiting after 30 seconds, and the visitor gets a fallback answer chosen by topic", caption: "The failure path: two retries, a time limit, then an answer I wrote ahead" },
      { t: "p", text: "If the model is briefly unavailable, the server retries once. If the connection drops, the chat retries once more. If there is still no reply after 30 seconds, the chat answers from routes I wrote in advance, chosen by words in the visitor's question: a portfolio question gets Case Check and a 1:1 call, a business question gets the discovery call, a mentorship question gets the cohort page and a free call with my team, and anything else gets a general route with three next steps. Behind the scenes, every failure is logged privately for me to fix." },
      { t: "p", text: "**Voice.** Every reply has a listen button that reads it aloud, and visitors can ask questions by speaking into a microphone. Both use the browser's built-in speech features, so they cost nothing to run. Voice stops the moment the chat closes, the visitor taps again, or they switch away from the page. This is voice on a web page, not a phone line: there is no call flow, keypad input or interruption handling to design here." },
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
      { t: "p", text: "**One intent was really two.** Journey questions always opened with my childhood, whoever was asking. I split the intent into a professional journey and a personal story, and added the clarifying question described above." },
      { t: "p", text: "**A correct answer regressed.** After I edited one rule, a question Shan 2.0 had been answering correctly started getting a wrong answer. I had worded the rule around one way of asking, and it was read too narrowly, so the same question phrased differently fell outside it. I rewrote the rule to state what must always be true, whatever the phrasing. This one taught me that every change to the brain needs re-testing against questions that already worked." },
      { t: "p", text: "**Requests didn't reach my inbox.** The logs showed the curriculum request was captured perfectly, with the visitor's name, email and details. The email service simply hadn't been connected in the right place. Once it was, requests arrived as expected." },
      { t: "p", text: "**Reading real conversations.** Since early December, every question and answer is logged with the time and the visitor's region. My first review of the log showed which questions come up most: how to work with me, and my age. It also showed something my own testing never would have: a small number of disrespectful messages from one or two visitors. That review produced the abuse-handling items on the roadmap, which are designed but not built yet." },
      { t: "p", text: "The checks I ran during the build were manual and one-off: mock requests against the server for pricing, request emails, invalid emails and a missing key, and browser checks that no hidden signal or formatting symbol ever reaches the screen. They are not yet saved as a set that runs before every release. That is the first item on the roadmap." },
    ],
  },
  {
    id: "accessibility-review",
    label: "Accessibility",
    heading: "Accessibility review",
    blocks: [
      { t: "p", text: "I reviewed the chat against the WCAG AA thresholds in December, measuring contrast on the actual colours and checking the markup, keyboard behaviour and motion. The structure is sound. The review also found failures I had not seen by eye, and those are open." },
      { t: "p", text: "**What is in place.** The panel is a labelled dialog. The message list is marked so screen readers announce new replies, and the waiting state is labelled \"Shan 2.0 is thinking\". Every control is a real button, link or input with a text label, including the icon-only ones. Decorative orbs and icons are hidden from assistive technology. Focus moves to the input when the chat opens, Enter sends, Escape closes, and every control has a visible focus outline. The blink, the float and the reveal all switch off when the visitor has asked their device for reduced motion. On phones the input is sized so the page does not zoom when it is tapped." },
      {
        t: "table",
        head: ["Contrast check", "Measured", "Result"],
        rows: [
          ["Answer text", "14.7:1", "Pass"],
          ["Visitor message text", "7.6 to 8.5:1", "Pass"],
          ["Suggested replies", "6.4:1", "Pass"],
          ["Starter chips", "5.0:1", "Pass"],
          ["Links in answers", "3.9:1", "Fail, needs 4.5:1"],
          ["Listen and copy icons", "2.8:1", "Fail, needs 3:1"],
          ["White text on the orange booking button", "1.9 to 2.6:1", "Fail, needs 4.5:1"],
        ],
      },
      { t: "p", text: "**What is open.** The booking button is the most important control in the chat and has the weakest contrast, so it is the first fix. Focus is not yet held inside the open chat, and it does not return to the orb when the chat closes. The word-by-word reveal has not been tested with a screen reader, and no keyboard-only or screen-reader test has been run end to end. I have not claimed conformance, and will not until those are done." },
    ],
  },
  {
    id: "outcome",
    label: "Outcome",
    heading: "Outcome",
    blocks: [
      { t: "p", text: "Shan 2.0 is live on shanicaroy.com and answers visitors at any hour, in my voice, from facts I approved. It holds 75 approved answers and behaviour rules for the moments that aren't scripted. It asks when a question is unclear, routes designers and businesses to two different kinds of call, quotes prices in the visitor's currency, passes curriculum and hiring requests straight to my inbox, and reads its answers aloud." },
      { t: "p", text: "It runs on free tiers for hosting, email and logging. The only running cost is model usage, estimated at roughly a cent per conversation." },
      { t: "p", text: "**What I can and cannot measure.** I am not reporting outcome numbers, because the build does not measure them yet. The log tells me what people ask. It does not yet tell me how many conversations were resolved in the chat. This is how the measures a support team would use map to Shan 2.0, and what each one needs." },
      {
        t: "table",
        head: ["Measure", "What it means for Shan 2.0", "Status"],
        rows: [
          ["Top contact reasons", "The most frequent questions in the log", "Available now from the log"],
          ["Containment", "Conversations answered fully in the chat, with no handoff", "Not measured. Needs a conversation ID and a record of which replies offered a handoff."],
          ["Escalation rate", "Replies that offered a call, captured a request or gave a team contact", "Not measured. The signals are removed before logging today."],
          ["No-match rate", "Answers that came from general knowledge instead of an approved answer", "Manual review of the log. The gap report on the roadmap tags each answer."],
          ["Response time", "Time from sending a message to seeing a reply", "Not measured. Reduced by design: a fast model, a cached knowledge base and a cap on reply length."],
          ["Cost per conversation", "Model spend divided by logged conversations", "Estimated, not measured"],
        ],
      },
    ],
  },
  {
    id: "what-it-covers",
    label: "Scope and limits",
    heading: "What this build covers, and what it does not",
    blocks: [
      { t: "p", text: "Shan 2.0 is a language-model agent on a personal website. It is not a contact-centre deployment, and it would be wrong to present it as one. The design problems are the same ones, at a smaller scale, so this is an honest map of which I have worked through here and which I have not." },
      {
        t: "table",
        head: ["Area", "What Shan 2.0 has", "What it does not have"],
        rows: [
          ["Intent taxonomy", "75 intents in six groups, each with an approved answer, 84 stored phrasings and 19 behaviour notes", "A trained language-understanding model, confidence scores or thresholds"],
          ["Disambiguation", "One clarifying question with two to four tappable options when a question has more than one meaning", "A separate classification step. It is a rule the model follows."],
          ["Repair", "At most one clarifying question in a row, then the most likely answer and an offer of the other", "Counters for repeated misunderstanding, or an automatic handoff after several failed turns"],
          ["Collecting details", "Name, email and request details gathered in conversation, with the email validated by the server", "Field-by-field re-prompts or a confirmation step"],
          ["Handoff", "Four routes to a person, chosen by who is asking. The inbox request carries a one-line summary and my reply reaches the visitor directly.", "Live transfer, or the full conversation passed to the person who picks it up"],
          ["Error handling", "Two retries, a 30-second limit and fallback answers chosen by topic. No error state a visitor can see.", "Streaming replies, or measured response times"],
          ["Voice", "Spoken questions and read-aloud answers through the browser", "Telephony. No call flow, keypad input or interruption handling."],
          ["Channels", "Web chat, behind a stateless endpoint another channel could call", "Any second channel, or context carried between channels"],
          ["Identity", "No accounts to protect. It asks for a name and email only when a visitor requests something I send.", "Authentication. A verification step would be needed before it handled anything personal."],
          ["Abuse handling", "One fixed reply to rude messages, in my voice", "Filtering, limits on repeated abuse or a per-visitor message limit. Designed, not built."],
          ["Analytics", "A log of every question and answer with time and region", "Conversation IDs, a dashboard or A/B testing"],
          ["Release control", "Every answer approved by me before release, changes versioned, and any earlier release restorable", "A staging environment, or an automated test run before release"],
        ],
      },
      { t: "p", text: "Most of the right-hand column is on the roadmap below, and the architecture supports it: the server already holds the conversation it would summarise for a live handoff, and the model can return whether an answer came from the approved bank, which is what the no-match measure needs." },
    ],
  },
  {
    id: "reflection",
    label: "Reflection",
    heading: "Reflection",
    blocks: [
      { t: "p", text: "**Most of the design is invisible.** The orb is what people see, but most of my time went into behaviour: what it knows, what it refuses to guess, how it asks when it is unsure, how it handles a personal question, what happens when something breaks. That is what agent experience design is." },
      { t: "p", text: "**Getting it to answer was easy. Getting it to not answer wrongly was the work.** A model will always produce something. The design job is deciding where that is welcome, like general UX advice, and where it is never acceptable, like facts about me." },
      { t: "p", text: "**Rules need to describe intent, not keywords.** Both of my biggest bugs came from a rule being read too literally. \"Family\" wasn't matched to \"background\", and a rule written for one phrasing of a question wasn't applied to another. Writing rules around what the visitor means made the agent far more consistent." },
      { t: "p", text: "**A clarifying question is a cost, so it needs limits.** Asking is better than guessing, but only once, and only when the answer would really differ. The rules for when not to ask mattered as much as the rule to ask." },
      { t: "p", text: "**Separating judgement from execution was the best decision I made.** Letting the model decide what should happen, while code makes it happen, is what made buttons, prices and requests reliable." },
      { t: "p", text: "**Human review is part of the product, not overhead.** My review of the question bank caught mistakes that would have been repeated to every visitor." },
      { t: "p", text: "**What I'd do differently.** I would build a set of test questions on day one and re-run it after every change, set up conversation logging with a conversation ID before launch rather than after, and decide what to measure before writing the first answer." },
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
          "**A test set that runs before every change.** My question bank becomes a list of questions with the facts each answer must contain. Every change to the brain is checked against it, so a regression is caught before a visitor sees it.",
          "**A gap report.** Each logged answer gets marked as coming from my approved answers or from general knowledge. The questions it couldn't answer from my bank become a list I review weekly, and the best ones join the bank.",
          "**A visible privacy note.** Now that conversations are logged, visitors should know. One line under the chat will say conversations may be reviewed to improve Shan 2.0.",
          "**A locked-down backend and abuse handling.** Only my websites should be able to use Shan 2.0, with a limit on messages per visitor, abusive messages kept out of the log, and the chat ending after repeated abuse.",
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
          "**The accessibility fixes.** Contrast on the booking button, links and icons, focus held inside the open chat, and an end-to-end keyboard and screen-reader test.",
          "**A live handoff.** When a visitor needs a person now, pass them to my team on WhatsApp with a short summary of the conversation so they don't have to repeat themselves.",
        ],
      },
    ],
  },
];

// Reading depth. Skim: the opening paragraph of each main section, with its
// list or overview table. Highlights adds the constraints, the character, the
// knowledge base, the conversation, the diagrams and the tables. Detail adds
// every remaining paragraph and the testing story. Everything adds what's next,
// with its "Learn more" card.
export const SHAN_DEPTH: DepthConfig = {
  summaryFigures: ["shan-reply-flow", "shan-conversation-flow"],
  // Executive summary kept short (6 Dec 2026): the build's inner workings start
  // at Key decisions, except How it works and the conversation, whose diagrams
  // the summary carries.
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
    "accessibility-review": 3,
    "what-it-covers": 2,
    "whats-next": 4,
  },
  introTable: { overview: 1, "keeping-answers-factual": 2, "how-it-reacts": 2, "what-it-covers": 2, outcome: 2 },
  subLevels: { "whats-next": { "Trust and quality first": 4, "More agency": 4 } },
  more: [{ section: "whats-next", h3: "A better experience", title: "Learn more: four improvements to the experience", keepHeading: true }],
};
