import Link from 'next/link';
import { SITE } from '@/lib/data';
import { NOT_FOUND_COPY } from '@/lib/copy';

export const metadata = { title: `${NOT_FOUND_COPY.title} | ${SITE.name}`, robots: { index: false } };

export default function NotFound() {
  return (
    <main id="main-content" className="container section">
      <h1 className="h2">{NOT_FOUND_COPY.title}</h1>
      <p className="lead">{NOT_FOUND_COPY.text}</p>
      <p><Link className="btn" href="/">{NOT_FOUND_COPY.home}</Link></p>
    </main>
  );
}
