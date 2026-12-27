import { SITE, YEARS, PROOF_FIGURES, withBase } from '@/lib/data';
import { HERO_COPY, EMAIL_SUBJECT } from '@/lib/copy';

export default function Hero() {
  const mail = `mailto:${SITE.email}?subject=${encodeURIComponent(EMAIL_SUBJECT)}`;
  return (
    <section className="hero">
      <h1 className="display"><span className="hero-name">{HERO_COPY.name}</span>{' '}{HERO_COPY.h1}<span className="dot settle">.</span></h1>
      <div className="hero-band">
        <div className="hero-left">
          <p className="lead">{HERO_COPY.subline()}</p>
          <div className="hero-buttons">
            <a className="btn" href={mail}>{HERO_COPY.email}</a>
            <a className="link" href={withBase(SITE.resume)} download>{HERO_COPY.resume}</a>
          </div>
        </div>
        <div className="hero-right">
          <div className="proof-grid">
            {PROOF_FIGURES.slice(0, 2).map((fig, i) => (
              <div className="proof-item" key={HERO_COPY.proofLabels[i]}>
                <p className="proof-figure">{fig}</p>
                <p className="proof-label">{HERO_COPY.proofLabels[i]}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
