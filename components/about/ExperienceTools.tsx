/* eslint-disable @next/next/no-img-element */
import HomeLogo from "@/components/home/HomeLogo";
import { CLIENTS } from "@/components/home/home-data";
import { EXPERIENCE_FULL, TOOLS } from "@/content/about";

/**
 * Experience and tool stack on About (Dec 2026, the "Like LinkedIn" layout):
 * each company with its logo, its roles under it joined by a line, the years
 * and one line on the work. The tool stack sits on the right, each tool with
 * its official logo (an empty logo space where a file is still to come).
 */

const span = (c: (typeof EXPERIENCE_FULL)[number]) => {
  const years = c.roles.flatMap((r) => r.years.split(/\s*–\s*/));
  const lo = years.reduce((a, b) => (a < b ? a : b));
  const hi = years.reduce((a, b) => (a > b ? a : b));
  return lo === hi ? lo : `${lo} – ${hi}`;
};

export default function ExperienceTools({ id = "experience" }: { id?: string }) {
  return (
    <section className="cs-section xt" id={id} aria-labelledby={`${id}-h`}>
      <h2 className="cs-h2" id={`${id}-h`}>
        Experience
      </h2>
      <div className="xt-v xt-grid sr-skip">
        <ol className="xt-li" aria-label="Experience">
          {EXPERIENCE_FULL.map((c) =>
            c.roles.length > 1 ? (
              <li key={c.company} className="xt-co is-group" data-reveal>
                <HomeLogo name={c.logo} />
                <div className="xt-body">
                  <p className="xt-name">{c.company}</p>
                  <p className="xt-sub">
                    {c.roles.length} roles · {span(c)}
                  </p>
                  <ol className="xt-roles">
                    {c.roles.map((r) => (
                      <li key={r.title}>
                        <span className="xt-dot" aria-hidden />
                        <p className="xt-role">{r.title}</p>
                        <p className="xt-sub">{r.years}</p>
                        <p className="xt-note">{r.note}</p>
                        {r.clients ? (
                          <p className="xt-clients">
                            <span className="xt-sub">Clients</span>
                            {r.clients.map((k) => (
                              <HomeLogo key={k} name={k} alt={CLIENTS.find((l) => l.logo === k)?.name ?? ""} />
                            ))}
                          </p>
                        ) : null}
                      </li>
                    ))}
                  </ol>
                </div>
              </li>
            ) : (
              <li key={c.company} className="xt-co" data-reveal>
                <HomeLogo name={c.logo} />
                <div className="xt-body">
                  <p className="xt-role">{c.roles[0].title}</p>
                  <p className="xt-co-line">
                    {c.company}
                    {c.roles[0].type ? ` · ${c.roles[0].type}` : ""}
                  </p>
                  <p className="xt-sub">{c.roles[0].years}</p>
                  <p className="xt-note">{c.roles[0].note}</p>
                </div>
              </li>
            )
          )}
        </ol>

        <aside className="xt-tools" aria-labelledby={`${id}-tools`}>
          <h3 id={`${id}-tools`} className="xt-label">
            Tool stack
          </h3>
          {TOOLS.map((g) => (
            <div key={g.group} className="xt-tgroup" data-reveal>
              <p className="xt-tname">{g.group}</p>
              <ul className="xt-tlist">
                {g.tools.map((t) => (
                  <li key={t.name}>
                    {t.logo ? (
                      <img className="xt-tlogo" src={t.logo} alt="" width={24} height={24} loading="lazy" decoding="async" data-dark={t.dark} />
                    ) : (
                      <span className="xt-tlogo is-empty" aria-hidden />
                    )}
                    {t.name}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </aside>
      </div>
    </section>
  );
}
