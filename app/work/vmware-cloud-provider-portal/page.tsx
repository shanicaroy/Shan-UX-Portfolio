import type { Metadata } from "next";
import RichCaseStudy from "@/components/case/RichCaseStudy";
import { VMWARE_DEPTH, VMWARE_META, VMWARE_NOTICE, VMWARE_SECTIONS } from "@/content/case-vmware";
import { VMWARE_DIAGRAMS } from "@/content/vmware-diagrams";

export const metadata: Metadata = {
  title: "VCCP - Customer Connect Cloud Service Portal Revamp",
  description:
    "Redesigning VMware's Cloud Provider purchasing portals onto the Clarity Design System: a layered commercial model, a three-level nested table composed from existing Clarity parts, and a minimum-width standard held with engineering. NDA case study with original schematics.",
};

/**
 * VMware (VCCP), on the shared case-study template (left rail, reading depth,
 * comments). NDA: a confidentiality notice under the cover, and every visual is
 * a schematic drawn for this page. Copy: content/case-vmware.ts.
 */
export default function VmwareCaseStudy() {
  return (
    <RichCaseStudy
      logo={{ src: "/hero/vmware-wordmark.png", alt: "VMware", w: 87, h: 13 }}
      title="VCCP - Customer Connect Cloud Service Portal Revamp"
      hero={{ src: "/projects/vmware-cloud-illustration.png", kind: "img" }}
      notice={VMWARE_NOTICE}
      meta={VMWARE_META}
      sections={VMWARE_SECTIONS}
      diagrams={VMWARE_DIAGRAMS}
      depth={VMWARE_DEPTH}
    />
  );
}
