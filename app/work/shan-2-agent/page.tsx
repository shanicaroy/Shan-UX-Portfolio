import type { Metadata } from "next";
import RichCaseStudy from "@/components/case/RichCaseStudy";
import { SHAN_DEPTH, SHAN_META, SHAN_SECTIONS } from "@/content/case-shan";
import { SHAN_DIAGRAMS } from "@/content/shan-diagrams";

export const metadata: Metadata = {
  title: "Shan 2.0 Agent",
  description:
    "Designing Shan 2.0, an AI agent that answers visitors on my behalf from facts I wrote and approved: the intent taxonomy, the conversation design, the safeguards, the handoff to a person and how it behaves when it fails.",
};

/** Applied AI build: Shan 2.0, on the shared case-study template. */
export default function ShanCaseStudy() {
  return (
    <>
      <RichCaseStudy
        logo={{ src: "/hero/shan-orb.svg", alt: "Shan 2.0", w: 40, h: 40 }}
        title="Shan 2.0 Agent"
        subtitle="An AI agent on my website that answers visitors on my behalf, from facts I wrote and approved"
        hero={{ src: "/shan-images/shan-cover.webp", kind: "img" }}
        meta={SHAN_META}
        sections={SHAN_SECTIONS}
        diagrams={SHAN_DIAGRAMS}
        depth={SHAN_DEPTH}
      />
    </>
  );
}
