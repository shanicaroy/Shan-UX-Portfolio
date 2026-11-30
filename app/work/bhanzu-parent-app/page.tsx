import type { Metadata } from "next";
import RichCaseStudy from "@/components/case/RichCaseStudy";
import { PARENT_DEPTH, PARENT_META, PARENT_SECTIONS } from "@/content/case-parent-app";

export const metadata: Metadata = {
  title: "Bhanzu Parent App",
  description:
    "Designing the Bhanzu Parent App in one week: a mobile app that gives parents one place to reach support and follow their child's progress in the math course.",
};

/** Bhanzu Parent App (2021), on the shared case-study template. */
export default function ParentAppCaseStudy() {
  return (
    <RichCaseStudy
      logo={{ src: "/hero/bhanzu-v2.svg", alt: "Bhanzu" }}
      title="Bhanzu Parent App"
      subtitle="A mobile app that gives parents one place to reach Bhanzu's support team and follow their child's progress"
      hero={{ src: "/covers/parent-app.webp", kind: "img" }}
      meta={PARENT_META}
      sections={PARENT_SECTIONS}
      depth={PARENT_DEPTH}
    />
  );
}
