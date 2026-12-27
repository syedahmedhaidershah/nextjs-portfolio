import { EXPERIENCE_ROWS, SECTION_TITLES } from '@/lib/copy';

export default function Experience() {
  return (
    <section id="experience" className="section" aria-labelledby="experience-h">
      <h2 id="experience-h" className="h2">{SECTION_TITLES.experience}</h2>
      <ol className="rules" role="list">
        {EXPERIENCE_ROWS.map((j) => (
          <li className="rule-row split-row" key={j.company + j.duration}>
            <p className="meta">{j.duration}</p>
            <div className="split-body">
              <h3 className="title">{j.position}</h3>
              <p className="small muted-text">{j.company}</p>
              {Array.isArray(j.description) ? (
                <ul className="exp-points">
                  {j.description.map((d) => <li key={d} className="body-text">{d}</li>)}
                </ul>
              ) : (
                <p className="body-text">{j.description}</p>
              )}
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
