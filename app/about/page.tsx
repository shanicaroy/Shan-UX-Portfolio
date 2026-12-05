/* eslint-disable @next/next/no-img-element */
import type { Metadata } from "next";
import { HugeiconsIcon } from "@hugeicons/react";
import { Briefcase01Icon, Location01Icon, UserIcon } from "@hugeicons/core-free-icons";
import { siteConfig } from "@/content/config";
import Footer from "@/components/Footer";
import HeadingChips from "@/components/case/HeadingChips";
import { CaseThemeScript, ThemeDial, caseThemeCss } from "@/components/case/CaseTheme";
import { caseStudyCss } from "@/content/case-study-styles";
import { homeCss } from "@/components/home/home-styles";
import { aboutCss } from "@/components/home/about-styles";
import HomeTabBar from "@/components/home/HomeTabBar";
import SiteTop from "@/components/home/SiteTop";
import ExperienceTools from "@/components/about/ExperienceTools";
import UpcomingTalks from "@/components/about/UpcomingTalks";
import { ABOUT_BODY, ABOUT_LEAD, ABOUT_TAGS, HOW_I_LEAD, HOW_I_WORK, LIFECYCLE, PEOPLE, PHILOSOPHY, SHOTS, type Shot } from "@/content/about";

export const metadata: Metadata = {
  title: "About",
  description: siteConfig.metaDescription,
};

/**
 * About (editorial, Dec 2026): the portrait beside the bio, experience with
 * company logos and the tool stack, one large photo, how I work, how I lead
 * (the steps and four principles from the profile option), people leadership,
 * upcoming talks, moments in a masonry grid, and the design philosophy with a
 * pull line. Same system as every page: top bar, footer, type scale, themes,
 * purple section lines, and blocks that arrive as they scroll into view.
 */

const TAG_ICONS = { Role: UserIcon, "Based in": Location01Icon, Experience: Briefcase01Icon } as const;

function Photo({ shot, className, eager }: { shot: Shot; className?: string; eager?: boolean }) {
  return (
    <figure className={`ab-shot ${className ?? ""}`} data-reveal>
      <span className="ab-img">
        <img src={shot.src} srcSet={shot.srcSet} sizes={shot.sizes} alt={shot.alt} width={shot.w} height={shot.h} loading={eager ? "eager" : "lazy"} decoding="async" />
      </span>
      {shot.meta || shot.title ? (
        <figcaption className="h-cap">
          {shot.meta ? <span className="h-meta">{shot.meta}</span> : null}
          {shot.title ? <span className="h-title">{shot.title}</span> : null}
        </figcaption>
      ) : null}
    </figure>
  );
}

export default function AboutPage() {
  const [pull, ...rest] = PHILOSOPHY;
  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: caseStudyCss }} />
      <style dangerouslySetInnerHTML={{ __html: caseThemeCss }} />
      <style dangerouslySetInnerHTML={{ __html: homeCss }} />
      <style dangerouslySetInnerHTML={{ __html: aboutCss }} />
      <CaseThemeScript />
      <main className="cs cs-home cs-about aa" id="main">
        <div className="cs-page">
          <SiteTop current="about" />

          <div className="cs-content">
            {/* the bio beside the portrait */}
            <section className="aa-hero" aria-labelledby="aa-title">
              <div className="aa-intro">
                <h1 className="cs-h1" id="aa-title" data-reveal>
                  About
                </h1>
                <p className="cs-subtitle aa-lead" data-reveal>
                  {ABOUT_LEAD}
                </p>
                <dl className="cs-meta aa-tags" data-reveal>
                  {ABOUT_TAGS.map((t) => (
                    <div key={t.label} className="cs-meta-item" title={t.label}>
                      <dt>
                        <span className="cs-sr">{t.label}</span>
                        <HugeiconsIcon icon={TAG_ICONS[t.label]} size={16} strokeWidth={1.5} className="cs-meta-icon" aria-hidden />
                      </dt>
                      <dd>{t.value}</dd>
                    </div>
                  ))}
                </dl>
                <div className="ab-body aa-body">
                  {ABOUT_BODY.map((p, i) => (
                    <p key={i} data-reveal>
                      {p}
                    </p>
                  ))}
                </div>
              </div>
              <figure className="aa-portrait" data-reveal>
                <img src="/about/intro.webp" alt="Shanica Roy at her desk" width={682} height={724} />
              </figure>
            </section>

            {/* experience with company logos, and the tool stack (two layouts to choose from) */}
            <ExperienceTools />

            {/* one large photo */}
            <Photo shot={SHOTS.portal} className="aa-wide" />

            {/* how I work */}
            <section className="cs-section aa-sec" aria-labelledby="aa-work">
              <h2 className="cs-h2" id="aa-work">
                How I work
              </h2>
              <ol className="aa-principles sr-skip">
                {HOW_I_WORK.map((p, i) => (
                  <li key={p.title} data-reveal>
                    <span className="aa-num" aria-hidden>
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <h3>{p.title.replace(/\.$/, "")}</h3>
                    <p>{p.body}</p>
                  </li>
                ))}
              </ol>
            </section>

            {/* how I lead: the work I do as a leader, step by step, then four principles */}
            <section className="cs-section aa-sec" aria-labelledby="aa-lead">
              <h2 className="cs-h2" id="aa-lead">
                How I lead
              </h2>
              <p className="aa-sublead">{HOW_I_LEAD.heading}</p>
              <p className="aa-lead-p">{HOW_I_LEAD.support}</p>
              <ol className="aa-steps sr-skip" aria-label="The work I do as a leader">
                {LIFECYCLE.map((st) => (
                  <li key={st.title} data-reveal>
                    <span className="aa-dot" aria-hidden />
                    <strong>{st.title}</strong>
                    <span>{st.body}</span>
                  </li>
                ))}
              </ol>
              <div className="aa-lead-grid sr-skip">
                {HOW_I_LEAD.principles.map((pr) => (
                  <div key={pr.kicker} data-reveal>
                    <span className="aa-kicker">{pr.kicker}</span>
                    <h3>{pr.title}</h3>
                    <p>{pr.body}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* people leadership */}
            <section className="cs-section aa-sec" aria-labelledby="aa-people">
              <h2 className="cs-h2" id="aa-people">
                {PEOPLE.title}
              </h2>
              <p className="aa-sublead" data-reveal>
                {PEOPLE.intro}
              </p>
              <div className="aa-people sr-skip">
                <dl className="aa-numbers">
                  {PEOPLE.numbers.map((n) => (
                    <div key={n.label} data-reveal>
                      <dt>{n.value}</dt>
                      <dd>{n.label}</dd>
                    </div>
                  ))}
                </dl>
                <ul className="aa-notes">
                  {PEOPLE.notes.map((n) => (
                    <li key={n} data-reveal>
                      {n}
                    </li>
                  ))}
                </ul>
              </div>
            </section>

            {/* upcoming talks, small (three layouts to choose from) */}
            <UpcomingTalks />

            {/* moments: a masonry grid, each photo at its own shape */}
            <section className="cs-section aa-sec" aria-labelledby="aa-moments">
              <h2 className="cs-h2" id="aa-moments">
                Moments
              </h2>
              {/* three columns, busy and calm photos taking turns down and across */}
              <div className="aa-moments sr-skip">
                <div className="aa-mcol">
                  <Photo shot={SHOTS.sprints} />
                  <Photo shot={SHOTS.booth} />
                  <Photo shot={SHOTS.roundtable} />
                  <Photo shot={SHOTS.uxdx} />
                </div>
                <div className="aa-mcol">
                  <Photo shot={SHOTS.qa} />
                  <Photo shot={SHOTS.vmwareSession} />
                  <Photo shot={SHOTS.rtcTalk} />
                </div>
                <div className="aa-mcol">
                  <Photo shot={SHOTS.team} />
                  <Photo shot={SHOTS.demo} />
                  <Photo shot={SHOTS.desk} />
                </div>
              </div>
            </section>

            {/* design philosophy, with its first line pulled out */}
            <section className="cs-section aa-sec aa-philo" aria-labelledby="aa-philo">
              <div>
                <h2 className="cs-h2" id="aa-philo" data-reveal>
                  My Design Philosophy
                </h2>
                <p className="aa-pull" data-reveal>
                  {pull}
                </p>
                <div className="ab-body">
                  {rest.map((p, i) => (
                    <p key={i} data-reveal>
                      {p}
                    </p>
                  ))}
                </div>
              </div>
              <figure className="aa-philo-photo" data-reveal>
                <img src="/about/philosophy-hd.webp" alt="Shanica Roy working on her laptop" width={1094} height={1052} loading="lazy" decoding="async" />
              </figure>
            </section>
          </div>
        </div>

        <div className="cs-footerwrap">
          <Footer />
        </div>
        <ThemeDial />
        <HomeTabBar current="about" />
        <HeadingChips />
      </main>
    </>
  );
}
