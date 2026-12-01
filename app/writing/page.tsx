import type { Metadata } from "next";
import Footer from "@/components/Footer";
import HeadingChips from "@/components/case/HeadingChips";
import { CaseThemeScript, ThemeDial, caseThemeCss } from "@/components/case/CaseTheme";
import { caseStudyCss } from "@/content/case-study-styles";
import { homeCss } from "@/components/home/home-styles";
import { writingCss } from "@/components/writing/writing-styles";
import HomeTabBar from "@/components/home/HomeTabBar";
import SiteTop from "@/components/home/SiteTop";
import WritingIndex from "@/components/writing/WritingIndex";
import Scribbles from "@/components/writing/Scribbles";
import { WRITING_INTRO } from "@/content/writing-page";

export const metadata: Metadata = {
  title: "Writing",
  description: WRITING_INTRO.lead,
};

/**
 * Writing (Dec 2026): the articles as one list that filters by topic, each
 * opening where it is published (Medium or LinkedIn), then Scribbles. No talks
 * here. Same system as every page: top bar, footer, type scale, themes, purple
 * section chips, scroll reveal.
 */
export default function WritingPage() {
  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: caseStudyCss }} />
      <style dangerouslySetInnerHTML={{ __html: caseThemeCss }} />
      <style dangerouslySetInnerHTML={{ __html: homeCss }} />
      <style dangerouslySetInnerHTML={{ __html: writingCss }} />
      <CaseThemeScript />
      <main className="cs cs-home cs-writing" id="main">
        <div className="cs-page">
          <SiteTop current="writing" />
          <div className="cs-content">
            <header className="wr-head">
              <h1 className="cs-h1" data-reveal>
                {WRITING_INTRO.title}
              </h1>
              <p className="cs-subtitle" data-reveal>
                {WRITING_INTRO.lead}
              </p>
            </header>

            <section className="cs-section wr-sec" aria-labelledby="wr-articles">
              <h2 className="cs-h2" id="wr-articles">
                Articles
              </h2>
              <WritingIndex />
            </section>

            {/* Scribbles: photos of notes and sketches, in a slowly drifting strip */}
            <Scribbles />
          </div>
        </div>
        <div className="cs-footerwrap">
          <Footer />
        </div>
        <ThemeDial />
        <HomeTabBar current="writing" />
        <HeadingChips />
      </main>
    </>
  );
}
