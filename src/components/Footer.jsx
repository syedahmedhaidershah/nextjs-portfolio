import { SITE, withBase } from '@/lib/data';
import Link from 'next/link';
import { WORDMARK, PAGE_NAV, UI_COPY, HERO_COPY, EMAIL_SUBJECT } from '@/lib/copy';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <a href="#top" className="wordmark">{WORDMARK}<span className="dot" aria-hidden="true">.</span></a>
        <ul className="footer-links" role="list">
          {PAGE_NAV.map((n) => <li key={n.href}><Link className="link" href={n.href}>{n.label}</Link></li>)}
          <li><a className="link" href={withBase(SITE.resume)} download>{HERO_COPY.resume}</a></li>
          <li><a className="link" href={`mailto:${SITE.email}?subject=${encodeURIComponent(EMAIL_SUBJECT)}`}>{UI_COPY.footerEmail}</a></li>
          <li><a className="link" href={SITE.github} target="_blank" rel="noopener noreferrer">{UI_COPY.footerGithub}<span className="sr-only"> {UI_COPY.newTab}</span></a></li>
          <li><a className="link" href={SITE.linkedin} target="_blank" rel="noopener noreferrer">{UI_COPY.footerLinkedin}<span className="sr-only"> {UI_COPY.newTab}</span></a></li>
          <li><a className="link" href="#top">{UI_COPY.backToTop}</a></li>
        </ul>
      </div>
    </footer>
  );
}
