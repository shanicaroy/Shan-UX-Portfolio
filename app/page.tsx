/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import { HugeiconsIcon } from "@hugeicons/react";
import { File01Icon, Files02Icon, Linkedin01Icon } from "@hugeicons/core-free-icons";
import Footer from "@/components/Footer";
import { CaseThemeScript, DubaiClock, ThemeDial, caseThemeCss } from "@/components/case/CaseTheme";
import { caseStudyCss } from "@/content/case-study-styles";
import { homeCss } from "@/components/home/home-styles";
import HomeBand from "@/components/home/HomeBand";
import HomeWork from "@/components/home/HomeWork";
import HomeTabBar from "@/components/home/HomeTabBar";
import HomeLogo from "@/components/home/HomeLogo";
import HomeTestimonials from "@/components/home/HomeTestimonials";
import CopyEmail from "@/components/home/CopyEmail";
import { CLIENTS, EXPERIENCE, LINKEDIN, RESUME, TESTIMONIALS } from "@/components/home/home-data";

/**
 * Home page, in the case-study system (same type, colours, themes and dial).
 * The live Dubai time and the site links sit in the top bar; the colour band
 * paints above the photo in a gradient made for each theme (full width on
 * desktop and tablet, not shown on phones); the intro sits beside the
 * experience list. Selected work has two tabs, Corporate work and Personal
 * builds; Testimonials follow once real quotes are in. Approved in home page
 * preview v15 (Moonlight band on Dark); links show icon and label.
 */

export default function Home() {
  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: caseStudyCss }} />
      <style dangerouslySetInnerHTML={{ __html: caseThemeCss }} />
      <style dangerouslySetInnerHTML={{ __html: homeCss }} />
      <CaseThemeScript />
      <main className="cs cs-home" id="main">
        <div className="cs-page">
          <header className="cs-breadcrumb">
            <DubaiClock />
            <nav className="h-nav" aria-label="Site">
              <a href="#main" aria-current="page">
                Work
              </a>
              <Link href="/about">About</Link>
              <a href={RESUME} target="_blank" rel="noopener noreferrer">
                Resume
                <span className="h-nav-ic">
                  <HugeiconsIcon icon={File01Icon} size={14} strokeWidth={1.5} aria-hidden />
                </span>
                <span className="cs-sr"> (opens in a new tab)</span>
              </a>
            </nav>
          </header>

          <div className="cs-content">
            <HomeBand />
            <div className="h-hero">
              <section className="h-intro" aria-labelledby="h-title">
                <img className="h-avatar" src="/hero/shanica.webp" alt="Shanica Roy" width={80} height={80} />
                <div className="h-lead">
                  <h1 className="cs-h1" id="h-title">
                    Hi, it&rsquo;s Shanica. I shape product direction and design experiences at scale.
                  </h1>
                  <p className="cs-subtitle">
                    I lead product and UX work on complex systems, the kind where the hard part is making an intricate thing feel obvious to
                    the person using it.
                  </p>
                </div>
                <div className="h-clientrow">
                  <p className="h-note">Enterprise client work at EY, 2023 - 2025</p>
                  <ul className="h-clients" aria-label="Clients">
                    {CLIENTS.map((c) => (
                      <li key={c.name}>
                        <HomeLogo name={c.logo} />
                        {c.name}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="h-links" data-links="labels">
                  <a className="h-link" href={LINKEDIN} target="_blank" rel="noopener noreferrer">
                    <HugeiconsIcon icon={Linkedin01Icon} size={20} strokeWidth={1.5} aria-hidden />
                    <span className="h-lbl">LinkedIn</span>
                    <span className="cs-sr"> (opens in a new tab)</span>
                  </a>
                  <span className="h-sep" aria-hidden />
                  <CopyEmail />
                  <span className="h-sep" aria-hidden />
                  <a className="h-link" href={RESUME} target="_blank" rel="noopener noreferrer">
                    <HugeiconsIcon icon={Files02Icon} size={20} strokeWidth={1.5} aria-hidden />
                    <span className="h-lbl">Resume</span>
                    <span className="cs-sr"> (opens in a new tab)</span>
                  </a>
                </div>
              </section>

              <section className="h-xp" aria-labelledby="h-exp">
                <h2 className="cs-h2" id="h-exp">
                  Experience
                </h2>
                <ol className="h-exp">
                  {EXPERIENCE.map((e) => (
                    <li key={e.company + e.role}>
                      <HomeLogo name={e.logo} />
                      <span className="h-co">
                        <strong>{e.company}</strong>
                        <span className="h-role">{e.role}</span>
                      </span>
                      <span className="h-yr">{e.year}</span>
                    </li>
                  ))}
                </ol>
              </section>
            </div>

            <hr className="cs-div" />
            <HomeWork />
            {TESTIMONIALS.length ? (
              <>
                <hr className="cs-div" />
                <HomeTestimonials items={TESTIMONIALS} />
              </>
            ) : null}
          </div>
        </div>

        <div className="cs-footerwrap">
          <Footer />
        </div>
        <ThemeDial />
        <HomeTabBar />
      </main>
    </>
  );
}
