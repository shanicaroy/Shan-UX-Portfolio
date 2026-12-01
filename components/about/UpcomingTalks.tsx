import { TALKS } from "@/content/about";

/**
 * Upcoming talks on About (Dec 2026, the featured layout): a small section
 * after People Leadership. The next talk, Future Product Days, as one quiet
 * card with its date, place and sessions; the talks after it in a line below.
 */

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
            <p className="tk-muted">{lead.place}</p>
          </div>
          <div>
            <p className="tk-event">{lead.event}</p>
            <Sessions t={lead} />
          </div>
        </article>
        {rest.map((t) => (
          <p key={t.event} className="tk-also" data-reveal>
            Also upcoming: <strong>{t.event}</strong>, {t.when.toLowerCase()}
          </p>
        ))}
      </div>

    </section>
  );
}
