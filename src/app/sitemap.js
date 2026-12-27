import { SITE } from '@/lib/data';
import { ARTICLES, PROJECT_PAGES } from '@/lib/pages';
import { abs } from '@/lib/schema';

export const dynamic = 'force-static';

export default function sitemap() {
  const page = (path, lastModified = SITE.updated) => ({ url: abs(path), lastModified });
  return [
    page('/'), page('/about/'), page('/writing/'),
    ...PROJECT_PAGES.map((p) => page(`/projects/${p.slug}/`)),
    ...ARTICLES.map((a) => page(`/writing/${a.slug}/`, a.updated || a.date)),
  ];
}
