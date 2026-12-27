// Structured data (schema.org), built from the same facts the pages show.
import { SITE } from './data';
import { EDUCATION_ROWS, CERTIFICATION_ROWS } from './copy';

export const abs = (p) => `${SITE.url}${p}`;
export const PERSON_ID = abs('/#person');
export const COMPANY_ID = `${SITE.company.url}#organization`;
const WEBSITE_ID = abs('/#website');
const person = { '@id': PERSON_ID };

export const siteGraph = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Person', '@id': PERSON_ID, name: SITE.name, alternateName: SITE.alternateNames, jobTitle: SITE.role,
      url: abs('/'), mainEntityOfPage: abs('/about/'), description: SITE.description, image: abs(SITE.photo), email: `mailto:${SITE.email}`,
      worksFor: [{ '@type': 'Organization', name: 'Agoda Services Co. Ltd.' }, { '@id': COMPANY_ID }],
      alumniOf: EDUCATION_ROWS.map((e) => ({ '@type': 'CollegeOrUniversity', name: e.institute })),
      hasCredential: CERTIFICATION_ROWS.map((c) => ({ '@type': 'EducationalOccupationalCredential', name: c.name, credentialCategory: 'certificate' })),
      sameAs: [SITE.github, SITE.linkedin],
      knowsAbout: ['Agentic AI', 'Agentic platforms', 'Enterprise AI adoption', 'AI business integration', 'Model Context Protocol', 'Control planes', 'Cloud architecture', 'Distributed systems', 'Backend engineering', 'Kubernetes', 'AWS', 'Node.js', 'TypeScript'],
    },
    { '@type': 'Organization', '@id': COMPANY_ID, name: SITE.company.name, url: SITE.company.url, sameAs: [SITE.company.github], founder: person },
    { '@type': 'WebSite', '@id': WEBSITE_ID, url: abs('/'), name: SITE.name, inLanguage: 'en', publisher: person },
  ],
};

const crumbs = (items) => ({
  '@type': 'BreadcrumbList',
  itemListElement: items.map(([name, path], i) => ({ '@type': 'ListItem', position: i + 1, name, item: abs(path) })),
});
const graph = (...nodes) => ({ '@context': 'https://schema.org', '@graph': nodes });

export const aboutGraph = (a) => graph(
  { '@type': 'ProfilePage', '@id': abs('/about/'), url: abs('/about/'), name: a.title, description: a.description, dateModified: SITE.updated, isPartOf: { '@id': WEBSITE_ID }, mainEntity: person },
  { '@type': 'FAQPage', '@id': abs('/about/#faq'), mainEntity: a.faq.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) },
  crumbs([['Home', '/'], ['About', '/about/']]),
);

export const projectGraph = (p) => {
  const path = `/projects/${p.slug}/`;
  const base = { '@id': abs(`${path}#project`), name: p.name, description: p.lead, url: p.links[0].href, image: abs(`/images/${p.image}`), creator: person, publisher: { '@id': COMPANY_ID } };
  const work = p.kind === 'code'
    ? { '@type': 'SoftwareSourceCode', ...base, codeRepository: p.code, license: 'https://opensource.org/licenses/MIT' }
    : { '@type': 'SoftwareApplication', ...base, applicationCategory: p.category, operatingSystem: 'Web' };
  return graph(
    { '@type': 'WebPage', '@id': abs(path), url: abs(path), name: p.title, description: p.description, dateModified: SITE.updated, isPartOf: { '@id': WEBSITE_ID }, author: person, mainEntity: { '@id': base['@id'] } },
    work,
    crumbs([['Home', '/'], [p.name, path]]),
  );
};

export const articleGraph = (a) => {
  const path = `/writing/${a.slug}/`;
  return graph(
    { '@type': 'BlogPosting', '@id': abs(`${path}#article`), headline: a.title, description: a.description, datePublished: a.date, dateModified: a.updated || a.date, inLanguage: 'en', image: abs('/og.png'), author: { '@type': 'Person', '@id': PERSON_ID, name: SITE.name, url: abs('/about/') }, publisher: person, mainEntityOfPage: abs(path) },
    crumbs([['Home', '/'], ['Writing', '/writing/'], [a.title, path]]),
  );
};

export const writingGraph = (w, articles) => graph(
  { '@type': 'CollectionPage', '@id': abs('/writing/'), url: abs('/writing/'), name: w.title, description: w.description, isPartOf: { '@id': WEBSITE_ID }, author: person, hasPart: articles.map((a) => ({ '@id': abs(`/writing/${a.slug}/#article`) })) },
  crumbs([['Home', '/'], ['Writing', '/writing/']]),
);

// Page metadata with canonical link and share tags.
export const pageMeta = ({ title, description, path, type = 'website', extra = {} }) => {
  const full = `${title} | ${SITE.name}`;
  const t = title.includes(SITE.name) ? title : full;
  const images = [{ url: '/og.png', width: 1200, height: 630, alt: SITE.ogAlt }];
  return {
    title: t, description, alternates: { canonical: path },
    openGraph: { type, url: abs(path), siteName: SITE.name, title: t, description, images, ...extra },
    twitter: { card: 'summary_large_image', title: t, description, images: ['/og.png'] },
  };
};
