import Link from 'next/link';
import PageShell from '@/components/PageShell';
import { ARTICLES, PAGE_COPY, WRITING } from '@/lib/pages';
import { pageMeta, writingGraph } from '@/lib/schema';

export const metadata = pageMeta({ title: WRITING.title, description: WRITING.description, path: '/writing/' });

export default function Writing() {
  return (
    <PageShell crumbs={[{ label: PAGE_COPY.writing }]} schema={writingGraph(WRITING, ARTICLES)}>
      <h1 className="page-title">{WRITING.title}</h1>
      <p className="lead">{WRITING.lead}</p>
      <ul className="rules article-list" role="list">
        {ARTICLES.map((a) => (
          <li className="rule-row split-row" key={a.slug}>
            <p className="meta"><time dateTime={a.date}>{a.date}</time></p>
            <div className="split-body">
              <h2 className="title"><Link className="row-link" href={`/writing/${a.slug}/`}>{a.title}</Link></h2>
              <p className="body-text">{a.description}</p>
            </div>
          </li>
        ))}
      </ul>
    </PageShell>
  );
}
