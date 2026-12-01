/* eslint-disable @next/next/no-img-element */
import type { Metadata } from "next";
import { HugeiconsIcon } from "@hugeicons/react";
import { Briefcase01Icon, Location01Icon, UserIcon } from "@hugeicons/core-free-icons";
import { siteConfig } from "@/content/config";
import Footer from "@/components/Footer";
import { CaseThemeScript, ThemeDial, caseThemeCss } from "@/components/case/CaseTheme";
import { caseStudyCss } from "@/content/case-study-styles";
import { homeCss } from "@/components/home/home-styles";
import { aboutCss } from "@/components/home/about-styles";
import HomeTabBar from "@/components/home/HomeTabBar";
import SiteTop from "@/components/home/SiteTop";

export const metadata: Metadata = {
  title: "About",
  description: siteConfig.metaDescription,
};

/**
 * About, in the same system as the home page and the case studies: the same
 * top bar and footer, the one type scale (12 / 14 / 16 / 18 / 20 / 24, Inter),
 * the same side gutters, themes and theme dial. The content is the page's
 * existing content; only the style and the layout changed (Dec 2026).
 */

const BODY = [
  "I am a lead product designer based in Dubai. I started my career in visual design, moved into UI/UX, and now I find myself exploring what it means to design experiences where AI agents act on our behalf. Through these shifts, “product designer” has felt like the most natural description of what I do.",
  "Much of my experience has been in large enterprise environments, including work at EY on cloud platforms for VMware, logistics tools for Dell, and support experiences for Oracle. Working in these firms taught me to consider business priorities, technical constraints, and human needs together, and to make thoughtful decisions when they compete.",
  "My interest in psychology and neuroscience keeps me curious about how people understand information, make decisions, and develop trust. As the work changes, I keep revisiting my assumptions, sharpening my craft, and building things that challenge what I know.",
];

const TAGS = [
  { label: "Role", icon: UserIcon, value: "UX Design Lead" },
  { label: "Based in", icon: Location01Icon, value: "Dubai, UAE" },
  { label: "Experience", icon: Briefcase01Icon, value: "8 years in UX" },
];

const FACTS = [
  { label: "Currently", value: "UX Design Lead, EY" },
  { label: "Previously", value: "Senior UX Designer, EY" },
  { label: "Expertise", value: "Enterprise SaaS, design systems and AI experiences" },
  { label: "Based in", value: "Dubai" },
];

// Three rows of two photos; each photo keeps its own shape, and the pair
// shares the row in proportion to its width (the original layout's rhythm).
type Shot = { src: string; w: number; h: number; meta: string; title: string };
const GALLERY: { align: "start" | "end"; left: Shot; right: Shot }[] = [
  {
    align: "start",
    left: { src: "/about/01-vmware-portal.webp", w: 759, h: 534, meta: "VMware - 2023", title: "Cloud Service Portal (Enterprise Saas Solution)" },
    right: { src: "/about/02-maze-booth.webp", w: 656, h: 682, meta: "UXDX Berlin - 2023", title: "Maze Booth" },
  },
  {
    align: "end",
    left: { src: "/about/03-live-demo.webp", w: 589, h: 753, meta: "Future Product Days - 2023", title: "Live demo design discussion" },
    right: { src: "/about/04-design-sprints.webp", w: 824, h: 601, meta: "Bhanzu - 2023", title: "Facilitating UX Design Sprints" },
  },
  {
    align: "end",
    left: { src: "/about/05-roundtable.webp", w: 865, h: 650, meta: "EY - 2023", title: "Roundtable discussion" },
    right: { src: "/about/06-desk.webp", w: 559, h: 650, meta: "Bhanzu - 2023", title: "How my desk looks like" },
  },
];

const PILLARS = [
  { cat: "Talks", impact: "15+", label: "Talks delivered", desc: "Mentoring designers across UX craft, product thinking, portfolios, career decisions, and professional growth." },
  { cat: "Mentorship", impact: "5,000+", label: "people taught", desc: "Teaching design through structured programs, workshops, critique, and practical project work." },
  { cat: "Community", impact: "49,000+", label: "LinkedIn", desc: "Building spaces where designers can learn from one another and develop stronger professional judgment." },
];

const PHILOSOPHY = [
  "My approach to design is greatly influenced by my background from earlier in my career as a front-end developer, which is to say that I leverage systems thinking wherever possible – and think about each design decision within the context of the rest of the product.",
  "I particularly excel where I can lead projects that impact multiple surfaces of the product or organization. Whether it’s helping shape product strategy, conducting research, prototyping interface, pairing directly with analysts or engineers, QAing the product, or simply iterating on feature releases: I enjoy working across the product lifecycle in whatever format is necessary for the team.",
  "I strive to create design that is backed in discovery, data, a strong understanding of technical constraints, and the priorities of the business.",
];

function Photo({ shot }: { shot: Shot }) {
  return (
    <figure className="ab-shot" style={{ flexGrow: shot.w, flexBasis: 0 }}>
      <img src={shot.src} alt={shot.title} width={shot.w} height={shot.h} loading="lazy" decoding="async" />
      <figcaption className="h-cap">
        <span className="h-meta">{shot.meta}</span>
        <span className="h-title">{shot.title}</span>
      </figcaption>
    </figure>
  );
}

export default function AboutPage() {
  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: caseStudyCss }} />
      <style dangerouslySetInnerHTML={{ __html: caseThemeCss }} />
      <style dangerouslySetInnerHTML={{ __html: homeCss }} />
      <style dangerouslySetInnerHTML={{ __html: aboutCss }} />
      <CaseThemeScript />
      <main className="cs cs-home cs-about" id="main">
        <div className="cs-page">
          <SiteTop current="about" />

          <div className="cs-content">
            {/* intro: heading, details and text on the left, the desk photo on the right */}
            <section className="ab-hero" aria-labelledby="ab-title">
              <div className="ab-head">
                <h1 className="cs-h1" id="ab-title">
                  About
                </h1>
                <dl className="cs-meta ab-tags">
                  {TAGS.map((t) => (
                    <div key={t.label} className="cs-meta-item" title={t.label}>
                      <dt>
                        <span className="cs-sr">{t.label}</span>
                        <HugeiconsIcon icon={t.icon} size={16} strokeWidth={1.5} className="cs-meta-icon" aria-hidden />
                      </dt>
                      <dd>{t.value}</dd>
                    </div>
                  ))}
                </dl>
              </div>

              <div className="ab-text">
                <div className="ab-body">
                  {BODY.map((p, i) => (
                    <p key={i}>{p}</p>
                  ))}
                </div>
                <dl className="ab-facts">
                  {FACTS.map((f) => (
                    <div key={f.label}>
                      <dt>{f.label}</dt>
                      <dd>{f.value}</dd>
                    </div>
                  ))}
                </dl>
              </div>

              <div className="ab-photo">
                <img src="/about/intro.webp" alt="Shanica Roy at her desk" width={682} height={724} />
              </div>
            </section>

            {/* photos: three rows of two */}
            <section className="ab-gallery" aria-label="Photos">
              {GALLERY.map((row, i) => (
                <div key={i} className={`ab-row is-${row.align}`}>
                  <Photo shot={row.left} />
                  <Photo shot={row.right} />
                </div>
              ))}
            </section>

            {/* people leadership */}
            <section className="ab-section" aria-labelledby="ab-lead">
              <h2 className="cs-h2" id="ab-lead">
                People Leadership
              </h2>
              <p className="ab-intro">Design leadership compounds when knowledge, judgment, and confidence move through a team.</p>
              <ul className="ab-pillars">
                {PILLARS.map((p) => (
                  <li key={p.cat}>
                    <span className="ab-cat">{p.cat}</span>
                    <strong className="ab-num">{p.impact}</strong>
                    <span className="ab-label">{p.label}</span>
                    <p>{p.desc}</p>
                  </li>
                ))}
              </ul>
            </section>

            {/* design philosophy: text on the left, photo on the right */}
            <section className="ab-section ab-philo" aria-labelledby="ab-philo">
              <div>
                <h2 className="cs-h2" id="ab-philo">
                  My Design Philosophy
                </h2>
                <div className="ab-body">
                  {PHILOSOPHY.map((p, i) => (
                    <p key={i}>{p}</p>
                  ))}
                </div>
              </div>
              <div className="ab-photo">
                <img src="/about/philosophy.webp" alt="Shanica Roy working" width={702} height={677} loading="lazy" decoding="async" />
              </div>
            </section>
          </div>
        </div>

        <div className="cs-footerwrap">
          <Footer />
        </div>
        <ThemeDial />
        <HomeTabBar current="about" />
      </main>
    </>
  );
}
