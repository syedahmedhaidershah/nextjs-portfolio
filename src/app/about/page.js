import PageShell, { Sections, LinkList } from '@/components/PageShell';
import { ABOUT, PAGE_COPY, PROJECT_PAGES } from '@/lib/pages';
import { SITE, withBase } from '@/lib/data';
import { aboutGraph, pageMeta } from '@/lib/schema';

export const metadata = pageMeta({ title: ABOUT.title, description: ABOUT.description, path: '/about/', type: 'profile' });

export default function About() {
  return (
    <PageShell crumbs={[{ label: PAGE_COPY.about }]} schema={aboutGraph(ABOUT)}>
      <div className="about-head">
        <div>
          <h1 className="page-title">{ABOUT.title}</h1>
          {ABOUT.intro.map((t) => <p className="lead" key={t}>{t}</p>)}
        </div>
        <img className="about-photo" src={withBase(SITE.photo)} alt={SITE.name} width="460" height="460" />
      </div>
      <Sections items={ABOUT.sections} />
      <LinkList title={PAGE_COPY.projects} links={PROJECT_PAGES.map((p) => ({ label: p.title, href: `/projects/${p.slug}/` }))} />
      <section className="prose-section" id="faq">
        <h2 className="h2">{ABOUT.faqTitle}</h2>
        {ABOUT.faq.map((f) => (
          <div className="faq-item" key={f.q}>
            <h3 className="h3">{f.q}</h3>
            <p className="body-text">{f.a}</p>
          </div>
        ))}
      </section>
      <LinkList title={PAGE_COPY.contact} links={[
        { label: 'LinkedIn', href: SITE.linkedin },
        { label: 'GitHub', href: SITE.github },
        { label: 'Bifrost5', href: SITE.company.url },
        { label: SITE.email, href: `mailto:${SITE.email}` },
      ]} />
    </PageShell>
  );
}
