import { siteConfig } from "@/content/config";
import { CORPORATE, PERSONAL, EXPERIENCE, TESTIMONIALS, RESUME } from "@/components/home/home-data";

/**
 * A plain, structured summary of the portfolio for AI tools and search engines:
 * served as /llms.txt and as JSON-LD in every page. Built only from what the
 * site already says (home page, case study descriptions, testimonials), so it
 * stays in step with the site and claims nothing the site doesn't.
 */
export const CASE_SUMMARIES: Record<string, string> = {
  "/work/vmware-cloud-provider-portal":
    "Redesigning VMware's Cloud Provider purchasing portals onto the Clarity Design System: a layered commercial model, a three-level nested table composed from existing Clarity parts, and a minimum-width standard held with engineering. NDA case study with original schematics.",
  "/work/customer-lifecycle-management":
    "Leading the design of Bhanzu's in-house support platform (CLM): IVR-based routing, the CLM ticket workspace, root and child tickets, status flows, role-based dashboards and access states.",
  "/work/virtubox-kiosk":
    "Designing a self-service wayfinding kiosk for shopping malls: research, product priorities and the end-to-end experience, from brief to shipped product.",
  "/work/dell-portal-redesign":
    "Redesigning an internal Dell tool for setting up and validating inventory pipelines. An NDA case study shared as an approved overview.",
  "/work/ey-data-product-factory":
    "Designing the EY platform experience for building, cataloguing, and operating reusable data products. An NDA case study shared as an approved overview.",
  "/work/bhanzu-parent-app":
    "Designing the Bhanzu Parent App in one week: a mobile app that gives parents one place to reach support and follow their child's progress in the math course.",
  "/work/case-check":
    "Designing and building Case Check, a portfolio-review agent, from the reasoning skeleton to a live, evaluated product.",
  "/work/shan-2-agent":
    "Designing Shan 2.0, an AI agent that answers visitors on my behalf from facts I wrote and approved: the intent taxonomy, the conversation design, the safeguards, the handoff to a person and how it behaves when it fails.",
  "/work/orbit-design-system":
    "Standardizing UI through a design system: Orbit v1. Foundations, twelve components, and how it was adopted.",
};

export const CASE_STUDIES = [...CORPORATE, ...PERSONAL].filter((p) => p.href);

const abs = (path: string) => siteConfig.url + path;

export function llmsTxt(): string {
  const lines: string[] = [];
  lines.push(`# ${siteConfig.name}: ${siteConfig.title}`, "");
  lines.push(`> ${siteConfig.metaDescription}`, "");
  lines.push(
    "Every page on this site is server-rendered HTML with the full case study text, so it can be read directly. The full case studies document the context, the problem, Shanica's own role and contribution, the constraints, the design decisions and the outcome; the NDA projects (Dell, EY) are shared as approved overviews.",
    "",
  );
  lines.push("## Experience", "");
  for (const e of EXPERIENCE) lines.push(`- ${e.role}, ${e.company} (from ${e.year})`);
  lines.push("", "## Case studies: corporate work", "");
  for (const p of CORPORATE.filter((c) => c.href))
    lines.push(`- [${p.title}](${abs(p.href!)}) (${p.meta.replace(" - ", ", ")}): ${CASE_SUMMARIES[p.href!] ?? ""}`);
  lines.push("", "## Case studies: personal builds", "");
  for (const p of PERSONAL.filter((c) => c.href))
    lines.push(`- [${p.title}](${abs(p.href!)}) (${p.meta.replace(" - ", ", ")}): ${CASE_SUMMARIES[p.href!] ?? ""}`);
  lines.push("", "## Recommendations", "", "From LinkedIn recommendations by people who worked with Shanica:", "");
  for (const t of TESTIMONIALS)
    lines.push(`- ${t.name}, ${t.title}${t.relation ? ` (${t.relation})` : ""}: "${t.quote.replace(/\n+/g, " ")}"`);
  lines.push("", "## More", "");
  lines.push(`- [About](${abs("/about")}): background, talks and how she leads`);
  lines.push(`- [Resume](${RESUME})`);
  lines.push(`- [LinkedIn](${siteConfig.social.linkedin})`);
  lines.push(`- Email: ${siteConfig.social.email}`);
  return lines.join("\n") + "\n";
}

export function personJsonLd() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": siteConfig.url + "/#person",
        name: siteConfig.name,
        jobTitle: siteConfig.title,
        description: siteConfig.metaDescription,
        url: siteConfig.url,
        email: "mailto:" + siteConfig.social.email,
        sameAs: [siteConfig.social.linkedin, siteConfig.social.medium, siteConfig.social.x, siteConfig.social.github],
        hasOccupation: EXPERIENCE.map((e) => ({ "@type": "Role", roleName: e.role, startDate: e.year, memberOf: { "@type": "Organization", name: e.company } })),
        knowsAbout: [
          "UX design", "Product design", "Design leadership", "Product strategy", "User research",
          "Enterprise SaaS", "B2B products", "Design systems", "Clarity Design System", "WCAG 2.1 AA accessibility",
          "Conversational and AI agent design",
        ],
      },
      {
        "@type": "WebSite",
        "@id": siteConfig.url + "/#website",
        url: siteConfig.url,
        name: siteConfig.metaTitle,
        author: { "@id": siteConfig.url + "/#person" },
      },
      ...CASE_STUDIES.map((p) => ({
        "@type": "CreativeWork",
        name: p.title,
        url: abs(p.href!),
        description: CASE_SUMMARIES[p.href!],
        author: { "@id": siteConfig.url + "/#person" },
        dateCreated: p.meta.split(" - ")[1],
        about: p.meta.split(" - ")[0],
      })),
    ],
  };
}
