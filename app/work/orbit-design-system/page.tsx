import type { Metadata } from "next";
import Footer from "@/components/Footer";
import CaseComments from "@/components/case/CaseComments";
import CaseRail from "@/components/case/CaseRail";
import { CaseBack, CaseIntro } from "@/components/case/CaseHeader";
import { CaseThemeScript, ThemeDial, caseThemeCss } from "@/components/case/CaseTheme";
import { caseStudyCss } from "@/content/case-study-styles";
import { orbitCaseBody, orbitCaseStyles, orbitMeta, orbitRail, orbitSubtitle } from "@/content/case-orbit";

export const metadata: Metadata = {
  title: "Orbit Design System",
  description:
    "Standardizing UI through a design system: Orbit v1. Foundations, twelve components, and how it was adopted. A case study.",
};

/**
 * Orbit Design System, on the shared case-study template (Dec 2026): the same
 * top bar, left rail (grouped as Orbit's parts), title, details row, cover,
 * type scale, themes, theme dial, comments and footer as every other case study. The
 * case study's own sections and live specimens come from content/case-orbit.ts.
 */
export default function OrbitCaseStudy() {
  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: caseStudyCss }} />
      <style dangerouslySetInnerHTML={{ __html: caseThemeCss }} />
      <style dangerouslySetInnerHTML={{ __html: orbitCaseStyles }} />
      <CaseThemeScript />
      <main className="cs" id="main">
        <div className="cs-page">
          <CaseBack />
          <CaseRail sections={orbitRail} />
          <div className="cs-content">
            <CaseIntro title="Orbit Design System" subtitle={orbitSubtitle} meta={orbitMeta} />
            <video className="cs-hero" src="/covers/orbit.mp4" poster="/covers/orbit.jpg" autoPlay muted loop playsInline aria-hidden />
            <div className="orbit cs-sections" dangerouslySetInnerHTML={{ __html: orbitCaseBody }} />
            <CaseComments />
          </div>
        </div>
        <div className="cs-footerwrap">
          <Footer />
        </div>
        <ThemeDial />
      </main>
    </>
  );
}
