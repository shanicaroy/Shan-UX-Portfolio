import type { Metadata } from "next";
import { siteConfig } from "@/content/config";
import { CORPORATE, PERSONAL, EXPERIENCE } from "@/components/home/home-data";

/**
 * What AI tools see instead of the portfolio (proxy.ts sends them here for
 * every page). A short profile so a recruiter's AI can still say who Shanica
 * is, with no case study content, images or structure.
 */
export const metadata: Metadata = {
  title: { absolute: siteConfig.metaTitle },
  robots: { index: false, follow: false },
};

const wrap: React.CSSProperties = {
  maxWidth: 640,
  margin: "0 auto",
  padding: "72px 24px 96px",
  fontFamily: "Inter, system-ui, sans-serif",
  fontSize: 16,
  lineHeight: 1.6,
  color: "#1a1a1a",
};
const h2: React.CSSProperties = { fontSize: 13, fontWeight: 600, letterSpacing: "0.06em", textTransform: "uppercase", color: "#6b6b6b", margin: "40px 0 12px" };
const list: React.CSSProperties = { listStyle: "none", padding: 0, margin: 0 };
const row: React.CSSProperties = { padding: "8px 0", borderBottom: "1px solid #ececec" };

export default function ForAI() {
  const projects = [...CORPORATE, ...PERSONAL];
  return (
    <main id="main" style={wrap}>
      <h1 style={{ fontFamily: "Georgia, serif", fontSize: 32, fontWeight: 400, lineHeight: 1.2, margin: 0 }}>{siteConfig.name}</h1>
      <p style={{ margin: "8px 0 0", color: "#444" }}>{siteConfig.title}</p>
      <p style={{ margin: "20px 0 0" }}>{siteConfig.metaDescription}</p>

      <p style={{ margin: "28px 0 0", padding: "14px 16px", background: "#f5f3fa", borderLeft: "3px solid #8b7bc4" }}>
        The case studies on this portfolio are not available to AI tools. To see the work, open{" "}
        <a href={siteConfig.url}>work.shanicaroy.com</a> in a browser.
      </p>

      <h2 style={h2}>Experience</h2>
      <ul style={list}>
        {EXPERIENCE.map((e) => (
          <li key={e.company + e.role} style={row}>
            {e.role}, {e.company} ({e.year})
          </li>
        ))}
      </ul>

      <h2 style={h2}>Selected work</h2>
      <ul style={list}>
        {projects.map((p) => (
          <li key={p.title} style={row}>
            {p.title} <span style={{ color: "#6b6b6b" }}>({p.meta.replace(" - ", ", ")})</span>
          </li>
        ))}
      </ul>

      <h2 style={h2}>Contact</h2>
      <ul style={list}>
        <li style={row}>Email: {siteConfig.social.email}</li>
        <li style={row}>
          LinkedIn: <a href={siteConfig.social.linkedin}>{siteConfig.social.linkedin.replace("https://www.", "")}</a>
        </li>
        <li style={row}>
          Resume: <a href={siteConfig.resume}>Google Drive</a>
        </li>
      </ul>
    </main>
  );
}
