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
  /** Password protected (VMware and EY only): the card opens a password panel over its cover, then goes to href. */
  locked?: boolean;
  video?: string;
  image?: string;
  shan?: boolean;
};

export const CORPORATE: HomeCard[] = [
  { meta: "VMware - 2023", title: "Cloud Service Portal (Enterprise Saas Solution)", locked: true, video: "vmware", href: "/work/vmware-cloud-provider-portal" },
  { meta: "Bhanzu - 2022", title: "Customer Lifecycle Management Saas Web Tool", video: "clm", href: "/work/customer-lifecycle-management" },
  { meta: "VirtuBox Infotech - 2020", title: "VirtuBox Kiosk UI/UX Design - Service Experience", video: "virtubox-cover", href: "/work/virtubox-kiosk" },
  { meta: "Dell Technologies - 2024", title: "Dell Inventory Pipeline Tool", video: "dell", href: "/work/dell-portal-redesign" },
  { meta: "Ernst & Young - 2025", title: "Data Product Marketplace Revamp", locked: true, video: "ey-data-product-factory", href: "/work/ey-data-product-factory" },
  { meta: "Bhanzu - 2021", title: "Bhanzu Parent Mobile App - Native Mobile App", image: "parent-app-cover-2026.webp", href: "/work/bhanzu-parent-app" },
];

export const PERSONAL: HomeCard[] = [
  { meta: "UXPective - 2026", title: "Applied AI Build : Case Check Tool", video: "casecheck", href: "/work/case-check" },
  { meta: "shanicaroy.com - 2026", title: "Applied AI Build : Shan 2.0 Agent", shan: true, href: "/work/shan-2-agent" },
  { meta: "UXPective - 2025", title: "Orbit Design System - WCAG 2.1 AA Standard", video: "orbit", href: "/work/orbit-design-system" },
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
  /** First name for the chip row, so every name fits on one line. */
  short?: string;
  title: string;
  /** Word for word. A blank line starts a new paragraph. */
  quote: string;
  /** Their LinkedIn profile. Without one, no LinkedIn icon shows. */
  linkedin?: string;
  /** Path under /public, e.g. "/testimonials/jane.webp". Without one, a plain person icon shows. */
  photo?: string;
  theirs: LogoKey;
  mine: LogoKey;
  /** Overrides "Worked together at ..." when the relationship is more specific, e.g. a manager. */
  relation?: string;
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

// From Shanica's LinkedIn recommendations and the quotes she sent (Dec 2026), in the order she chose. Obvious typos
// fixed ("andalsop", "Shanika", "task as hand"); nothing else changed.
export const TESTIMONIALS: Testimonial[] = [
  {
    name: "Rajesh Pandita",
    linkedin: "https://www.linkedin.com/in/rajesh-pandita-a649693/",
    short: "Rajesh",
    title: "Partner, EY",
    photo: "/testimonials/rajesh.webp",
    theirs: "ey",
    mine: "ey",
    quote:
      "What distinguishes Shanica is her ability to operate beyond the conventional boundaries of a UX designer. I've worked closely with her across several client engagements at EY, and what always impressed me was how quickly she understood a new business, earned the confidence of our clients and took charge of the work.\n\nShanica is sharp, energetic and very articulate about why she believes in a particular direction. I can confidently recommend her for any design leadership role.",
  },
  {
    name: "Tejas Sudhir Tapas",
    linkedin: "https://www.linkedin.com/in/tejas-sudhir-tapas/",
    short: "Tejas",
    title: "Senior Product Manager, Bhanzu",
    photo: "/testimonials/tejas.webp",
    theirs: "bhanzu",
    mine: "bhanzu",
    quote:
      "I had the privilege of working closely with Shanica Roy at Bhanzu, and I can't say enough good things about her as a UX designer. Shanica's talent is truly remarkable! She has this incredible knack for taking complex ideas and transforming them into designs that are not only user-friendly but also visually captivating. What sets Shanica apart is her unwavering attention to detail and her genuine collaborative spirit.\n\nIf you're seeking a skilled UX designer who brings both creativity and professionalism to the table, look no further than Shanica Roy. Trust me, she will be a valuable asset to any team she joins.",
  },
  {
    name: "Ansh",
    linkedin: "https://www.linkedin.com/in/21ansh/",
    title: "Ex-Senior Manager, EY",
    photo: "/testimonials/ansh.webp",
    theirs: "ey",
    mine: "ey",
    relation: "Managed me at Ernst & Young",
    quote:
      "Shanica worked under my supervision in EY as a part of my Product team. She's highly dedicated and skilled in her profession as a UX designer bringing to the table unique design proposition incorporated with best practices. She's a very good team player and always strives to achieve perfection in whatever she undertakes while mentoring others.\n\nShe's very entrepreneurial by nature and has a knack to independently create a community for UX designers and also guide them to pursue their dreams. It was great to know Shanica and I'm very happy to recommend her and know that she'll do her best in every endeavor she undertakes.",
  },
  {
    name: "Harish Hegde",
    linkedin: "https://www.linkedin.com/in/harish-hegde-147b051/",
    short: "Harish",
    title: "Dell Technologies",
    photo: "/testimonials/harish.webp",
    theirs: "dell",
    mine: "dell",
    quote:
      "I had the opportunity to work closely with Shanica on a few of our logistics products at Dell. She knows her job very well and was very dependable throughout the engagement. I could trust her to independently drive the design and work directly with our product and engineering teams. She will be an incredible addition to any team she joins next.",
  },
  {
    name: "Narayanan Subramaniam",
    linkedin: "https://www.linkedin.com/in/chalkmeout/",
    short: "Narayanan",
    title: "Co-Founder & CBO, Unschool",
    photo: "/testimonials/narayanan.webp",
    theirs: "unschool",
    mine: "unschool",
    quote:
      "It is my pleasure to provide a recommendation to Shanica whom I had the privilege of working with, as a Graphic Design Instructor at Unschool.\n\nShanica was an absolute pleasure to work with. She had a great attitude, was extremely knowledgeable in her field, and always had a ready smile. I was particularly impressed with the amount of dedication she showed to her work. She was always willing to go the extra mile to ensure that her students were learning the material and getting the best education possible.\n\nIn addition, she had a great ability to communicate her ideas in a way accessible to all students, no matter their level of experience. She could take complex ideas and break them down, making them easier to understand and apply. Her passion for graphic design was evident from the start, and she was able to share this enthusiasm with the students.\n\nOverall, I would highly recommend Shanica for any graphic design position. She has the necessary skill set, expertise, and experience to be a great asset to any team. Her dedication and enthusiasm for her work make her a great choice for any organization. I am confident she will be a great asset and will continue to excel in the field of graphic design.",
  },
  {
    name: "Harshita Sarmah",
    linkedin: "https://www.linkedin.com/in/harshita-sarmah-358988192/",
    short: "Harshita",
    title: "Ex-Product Manager, Unschool",
    photo: "/testimonials/harshita.webp",
    theirs: "unschool",
    mine: "unschool",
    quote:
      "Shanica is an extremely talented individual. Filled with enthusiasm and extremely passionate about designing. It has been an absolute pleasure to be able to guide her in whichever little way I could.",
  },
  {
    name: "Aftab Ansari",
    linkedin: "https://www.linkedin.com/in/aftabthealchemist/",
    short: "Aftab",
    title: "Ex-Clinical Application Specialist, VirtuBox Infotech",
    photo: "/testimonials/aftab.webp",
    theirs: "virtubox",
    mine: "virtubox",
    quote:
      "Shanica and I have been associated together for quite some time in the same organization and I had the privilege of working with her on similar levels. Shanica has always been a steadfast member of the team and tries to give her head and heart to whatever work is assigned to her. Her achievements stand as a testament to all her hard work. She is a very determined professional who strives to seek the best out of her profession. I would always be elated to work with Shanica, and I wish her all the best for all her future endeavors.",
  },
  {
    name: "Gayatri Pillai",
    linkedin: "https://www.linkedin.com/in/gayatri-pillai1/",
    short: "Gayatri",
    title: "Sales & Partnerships, Plum",
    photo: "/testimonials/gayatri.webp",
    theirs: "unschool",
    mine: "unschool",
    quote:
      "Shanica is extremely hard-working and puts her everything into the task at hand. It was a pleasure working with her. She's motivated and extremely compassionate. Any team would be lucky to have her!",
  },
  {
    name: "Sai Priya",
    linkedin: "https://www.linkedin.com/in/sai-priya-b89461206/",
    title: "Talent Acquisition",
    photo: "/testimonials/sai-priya.webp",
    theirs: "bhanzu",
    mine: "bhanzu",
    quote:
      "I worked with Shanica. I have personally seen her work it is really good and her designs are great. She is one of the greatest assets for the company. Her work is really inspiring.",
  },
];
