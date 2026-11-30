import { siteConfig } from "@/content/config";

/** Home page content. Card captions are the live site's, word for word. */

export const RESUME = "https://drive.google.com/file/d/1zGPlamzV_6P_B7D8OPNq-CXjuq-McGtJ/view";
export const EMAIL = siteConfig.social.email;
export const LINKEDIN = siteConfig.social.linkedin;

export type HomeCard = {
  meta: string;
  title: string;
  /** No href: the project has no case study page yet, so the card is not a link. */
  href?: string;
  external?: boolean;
  nda?: boolean;
  video?: string;
  image?: string;
  shan?: boolean;
};

export const CORPORATE: HomeCard[] = [
  { meta: "VMware - 2023", title: "Cloud Service Portal (Enterprise Saas Solution)", nda: true, video: "vmware", href: "/unlock/vmware-cloud-provider-portal" },
  { meta: "Bhanzu - 2022", title: "Customer Lifecycle Management Saas Web Tool", video: "clm", href: "/work/customer-lifecycle-management" },
  { meta: "VirtuBox Infotech - 2020", title: "VirtuBox Kiosk UI/UX Design - Service Experience", video: "virtubox-cover", href: "/work/virtubox-kiosk" },
  { meta: "Dell Technologies - 2024", title: "Dell Inventory Pipeline Tool", nda: true, video: "dell", href: "/work/dell-portal-redesign" },
  { meta: "Ernst & Young - 2025", title: "Data Product Marketplace Revamp", nda: true, video: "ey-data-product-factory", href: "/unlock/ey-data-product-factory" },
  { meta: "Bhanzu - 2021", title: "Bhanzu Parent Mobile App - Native Mobile App", image: "parent-app.webp", href: "/work/bhanzu-parent-app" },
  { meta: "UXPective - 2025", title: "Orbit Design System - WCAG 2.1 AA Standard", video: "orbit", href: "/work/orbit-design-system" },
];

export const PERSONAL: HomeCard[] = [
  { meta: "UXPective - 2026", title: "Applied AI Build : Case Check Tool", video: "casecheck", href: "/unlock/case-check" },
  { meta: "shanicaroy.com - 2026", title: "Applied AI Build : Shan 2.0 Agent", shan: true, href: "/work/shan-2-agent" },
];

/** Logo files in /public/logos, all 96px tall, at their own widths (no frames or tiles). */
export type LogoKey = "bhanzu" | "bunge" | "dell" | "ey" | "oracle" | "unschool" | "virtubox" | "vmware";
export const LOGO_W: Record<LogoKey, number> = { bhanzu: 96, bunge: 104, dell: 96, ey: 96, oracle: 104, unschool: 77, virtubox: 100, vmware: 99 };
/** Logos with a light-lettered version for the Dark theme. */
export const LOGO_DARK: Partial<Record<LogoKey, string>> = { ey: "ey-dark" };

export const CLIENTS: { logo: LogoKey; name: string }[] = [
  { logo: "vmware", name: "VMware" },
  { logo: "dell", name: "Dell" },
  { logo: "oracle", name: "Oracle" },
  { logo: "bunge", name: "Bunge" },
];

export const EXPERIENCE: { logo: LogoKey; company: string; role: string; year: string }[] = [
  { logo: "ey", company: "Ernst & Young", role: "UX Design Lead", year: "2025" },
  { logo: "ey", company: "Ernst & Young", role: "Senior UX Designer", year: "2023" },
  { logo: "bhanzu", company: "Bhanzu", role: "UX Designer", year: "2021" },
  { logo: "virtubox", company: "Virtubox Infotech", role: "UI/UX Designer", year: "2020" },
  { logo: "unschool", company: "Unschool", role: "Graphic Design Instructor", year: "2019" },
];

/**
 * Testimonials (Spotlight: names in a row, the chosen quote below, no card).
 * Only real quotes go here, word for word, with the person's own title, photo
 * and LinkedIn link. While this list is empty the section is not shown.
 *
 * theirs: the company they were at; mine: the company I was at. When the two
 * are the same the quote shows one logo ("Worked together at ..."), otherwise
 * two ("Client at ...", "I was at ...").
 */
export type Testimonial = {
  name: string;
  title: string;
  quote: string;
  linkedin: string;
  /** Path under /public, e.g. "/testimonials/jane.webp". Without one, a plain person icon shows. */
  photo?: string;
  theirs: LogoKey;
  mine: LogoKey;
};

export const COMPANY: Record<LogoKey, string> = {
  bhanzu: "Bhanzu",
  bunge: "Bunge",
  dell: "Dell Technologies",
  ey: "Ernst & Young",
  oracle: "Oracle",
  unschool: "Unschool",
  virtubox: "VirtuBox Infotech",
  vmware: "VMware",
};

export const TESTIMONIALS: Testimonial[] = [];
