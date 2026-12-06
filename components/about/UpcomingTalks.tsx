import { TALKS } from "@/content/about";

/**
 * Upcoming talks on About (Dec 2026, the featured layout): a small section
 * after People Leadership. The next talk, Future Product Days, as one quiet
 * card with its date, place (the country's flag to its right) and sessions;
 * the talks after it in a line below, each with its flag after the name.
 */

function Flag({ t }: { t: (typeof TALKS)[number] }) {
  return t.flag ? <img className="tk-flag" src={t.flag.src} width={20} height={15} alt={`${t.flag.country} flag`} /> : null;
}

function Sessions({ t }: { t: (typeof TALKS)[number] }) {
  return t.sessions.length ? (
    <ul className="tk-sessions">
      {t.sessions.map((s) => (
        <li key={s.title}>
          <span className="tk-kind">{s.kind}</span>
          {s.title}
        </li>
      ))}
    </ul>
  ) : (
    <p className="tk-muted">Topic to be announced</p>
  );
}

export default function UpcomingTalks() {
  const [lead, ...rest] = TALKS;
  return (
    <section className="cs-section tk" id="talks" aria-labelledby="tk-h">
      <h2 className="cs-h2" id="tk-h">
        Upcoming talks
      </h2>

      <div className="tk-v sr-skip">
        <article className="tk-card" data-reveal>
          <div className="tk-card-when">
            <span className="tk-up">Next on stage</span>
            <p className="tk-date">{lead.when}</p>
            <p className="tk-muted tk-place">
              {lead.place}
              <Flag t={lead} />
            </p>
          </div>
          <div>
            <p className="tk-event">{lead.event}</p>
            <Sessions t={lead} />
          </div>
        </article>
        {rest.map((t) => (
          <p key={t.event} className="tk-also" data-reveal>
            Also upcoming: <strong>{t.event}</strong> <Flag t={t} /> {t.when.toLowerCase()}
          </p>
        ))}
      </div>

    </section>
  );
}
