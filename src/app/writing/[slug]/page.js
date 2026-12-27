import Link from 'next/link';
import PageShell, { Sections, LinkList } from '@/components/PageShell';
import { ARTICLES, PAGE_COPY } from '@/lib/pages';
import { SITE } from '@/lib/data';
import { abs, articleGraph, pageMeta } from '@/lib/schema';

const find = (slug) => ARTICLES.find((a) => a.slug === slug);

export const dynamicParams = false;
export const generateStaticParams = () => ARTICLES.map((a) => ({ slug: a.slug }));
export function generateMetadata({ params }) {
  const a = find(params.slug);
  return pageMeta({
    title: a.title, description: a.description, path: `/writing/${a.slug}/`, type: 'article',
    extra: { publishedTime: a.date, modifiedTime: a.updated || a.date, authors: [abs('/about/')] },
  });
}

export default function Article({ params }) {
  const a = find(params.slug);
  return (
    <PageShell crumbs={[{ label: PAGE_COPY.writing, href: '/writing/' }, { label: a.title }]} schema={articleGraph(a)}>
      <article>
        <h1 className="page-title">{a.title}</h1>
        <p className="small byline">
          {PAGE_COPY.by} <Link href="/about/" rel="author">{SITE.articleAuthor}</Link>. {PAGE_COPY.published} <time dateTime={a.date}>{a.date}</time>
        </p>
        <p className="lead">{a.lead}</p>
        <Sections items={a.sections} />
      </article>
      <LinkList title={PAGE_COPY.related} links={a.related} />
    </PageShell>
  );
}
