import { SITE, CONTACT_COPY } from '@/lib/data';
import { UI_COPY, EMAIL_SUBJECT } from '@/lib/copy';

export default function Contact() {
  return (
    <section id="contact" className="section" aria-labelledby="contact-h">
      <h2 id="contact-h" className="h2">{CONTACT_COPY.heading}</h2>
      <p className="lead">{CONTACT_COPY.paragraph}</p>
      <div className="hero-buttons" style={{ marginTop: 32 }}>
        <a className="btn" href={`mailto:${SITE.email}?subject=${encodeURIComponent(EMAIL_SUBJECT)}`}>{CONTACT_COPY.email}</a>
        <a className="link" href={`mailto:${SITE.email}`}>{SITE.email}</a>
        {CONTACT_COPY.links.map((l) => (
          <a key={l.key} className="link" href={SITE[l.key]} target="_blank" rel="noopener noreferrer">
            {l.label}<span className="sr-only"> {UI_COPY.newTab}</span>
          </a>
        ))}
      </div>
    </section>
  );
}
