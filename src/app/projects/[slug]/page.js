import PageShell, { Sections, LinkList } from '@/components/PageShell';
import { ARTICLES, PAGE_COPY, PROJECT_PAGES } from '@/lib/pages';
import { withBase } from '@/lib/data';
import { pageMeta, projectGraph } from '@/lib/schema';

const find = (slug) => PROJECT_PAGES.find((p) => p.slug === slug);

export const dynamicParams = false;
export const generateStaticParams = () => PROJECT_PAGES.map((p) => ({ slug: p.slug }));
export function generateMetadata({ params }) {
  const p = find(params.slug);
  return pageMeta({ title: p.title, description: p.description, path: `/projects/${p.slug}/` });
}

export default function Project({ params }) {
  const p = find(params.slug);
  const article = ARTICLES.find((a) => a.slug === p.related);
  const next = [
    ...(article ? [{ label: article.title, href: `/writing/${article.slug}/` }] : []),
    ...PROJECT_PAGES.filter((o) => o.slug !== p.slug).map((o) => ({ label: o.title, href: `/projects/${o.slug}/` })),
    { label: PAGE_COPY.moreAbout, href: '/about/' },
  ];
  return (
    <PageShell crumbs={[{ label: PAGE_COPY.projects, href: '/#work' }, { label: p.name }]} schema={projectGraph(p)}>
      <h1 className="page-title">{p.title}</h1>
      <p className="lead">{p.lead}</p>
      <img className="page-image" src={withBase(`/images/${p.image}`)} alt={`${p.name} artwork`} width="1200" height="675" />
      <Sections items={p.sections} />
      <LinkList title={PAGE_COPY.links} links={p.links} />
      <LinkList title={PAGE_COPY.related} links={next} />
    </PageShell>
  );
}
