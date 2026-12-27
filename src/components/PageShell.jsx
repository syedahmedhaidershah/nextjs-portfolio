import Link from 'next/link';
import Header from './Header';
import Footer from './Footer';
import JsonLd from './JsonLd';
import { PAGE_COPY } from '@/lib/pages';

export function SmartLink({ href, children, className = 'link' }) {
  return href.startsWith('/')
    ? <Link className={className} href={href}>{children}</Link>
    : <a className={className} href={href} rel="noopener">{children}</a>;
}

export function Sections({ items }) {
  return items.map((s) => (
    <section className="prose-section" key={s.h}>
      <h2 className="h2">{s.h}</h2>
      {s.p && s.p.map((t) => <p className="body-text" key={t}>{t}</p>)}
      {s.ul && <ul className="prose-list">{s.ul.map((t) => <li className="body-text" key={t}>{t}</li>)}</ul>}
    </section>
  ));
}

export function LinkList({ title, links }) {
  return (
    <section className="prose-section">
      <h2 className="h3">{title}</h2>
      <ul className="prose-links" role="list">
        {links.map((l) => <li key={l.href}><SmartLink href={l.href}>{l.label}</SmartLink></li>)}
      </ul>
    </section>
  );
}

export default function PageShell({ crumbs = [], schema, children }) {
  return (
    <div id="top">
      <Header />
      <main id="main-content" className="container prose">
        <JsonLd data={schema} />
        <nav className="crumbs" aria-label="Breadcrumb">
          <Link className="link" href="/">{PAGE_COPY.home}</Link>
          {crumbs.map((c) => (
            <span key={c.label}><span aria-hidden="true"> / </span>{c.href ? <Link className="link" href={c.href}>{c.label}</Link> : <span aria-current="page">{c.label}</span>}</span>
          ))}
        </nav>
        {children}
      </main>
      <Footer />
    </div>
  );
}
