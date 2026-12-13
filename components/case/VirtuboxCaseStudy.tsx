"use client";

import RichCaseStudy from "@/components/case/RichCaseStudy";
import { VIRTUBOX_DEPTH, VIRTUBOX_META, VIRTUBOX_SECTIONS } from "@/content/case-virtubox";

/**
 * VirtuBox Kiosk case study, on the shared case-study template (left rail,
 * reading depth, comments), like every other case study. Copy and media:
 * content/case-virtubox.ts.
 */
export default function VirtuboxCaseStudy() {
  return (
    <RichCaseStudy
      logo={{ src: "/logos/virtubox.png", alt: "VirtuBox", w: 42, h: 40 }}
      title="VirtuBox Kiosk Design"
      hero={{ src: "/projects/virtubox-cover.mp4", kind: "video" }}
      meta={VIRTUBOX_META}
      sections={VIRTUBOX_SECTIONS}
      depth={VIRTUBOX_DEPTH}
    />
  );
}
