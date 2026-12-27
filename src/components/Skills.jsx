import { withBase } from '@/lib/data';
import { SKILL_GROUPS, EDUCATION_ROWS, CERTIFICATION_ROWS, SECTION_TITLES } from '@/lib/copy';

export default function Skills() {
  return (
    <section id="skills" className="section" aria-labelledby="skills-h">
      <h2 id="skills-h" className="h2">{SECTION_TITLES.skills}</h2>
      <div className="skill-groups">
        {SKILL_GROUPS.map((g) => (
          <div className="skill-group" key={g.group}>
            <h3 className="h3">{g.group}</h3>
            <ul className="chips" role="list">
              {g.items.map((it) => (
                <li className="chip" key={it.name}>
                  {it.icon && (
                    <span className="chip-tile"><img src={withBase(`/icons/${it.icon}`)} alt="" width="20" height="20" loading="lazy" /></span>
                  )}
                  {it.name}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <h3 className="h3 sub-head">{SECTION_TITLES.education}</h3>
      <div className="rules" role="list">
        {EDUCATION_ROWS.map((e) => (
          <div className="rule-row split-row" role="listitem" key={e.institute}>
            <p className="meta">{e.duration}</p>
            <div className="split-body">
              <p className="title">{e.degree}</p>
              <p className="body-text">{e.major}</p>
              <p className="small muted-text">{e.institute}</p>
            </div>
          </div>
        ))}
      </div>

      <h3 className="h3 sub-head">{SECTION_TITLES.certifications}</h3>
      <div className="rules" role="list">
        {CERTIFICATION_ROWS.map((c) => (
          <div className="rule-row split-row" role="listitem" key={c.name}>
            <p className="meta">{c.issueDate}</p>
            <div className="split-body">
              <p className="title">{c.name}</p>
              <p className="small muted-text">{c.organization}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
