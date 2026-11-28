import './globals.css';
import { Inter } from 'next/font/google';
import { SITE } from '@/lib/data';
import { UI_COPY } from '@/lib/copy';

const inter = Inter({ subsets: ['latin'], display: 'swap', weight: ['400', '500', '700', '800'] });

const title = `${SITE.name} | ${SITE.role}`;

export const viewport = { width: 'device-width', initialScale: 1 };

// Runs before paint: saved choice, else system preference, else dark.
const themeScript = `(function(){var t='dark';try{var s=localStorage.getItem('theme');if(s==='light'||s==='dark'){t=s}else if(window.matchMedia('(prefers-color-scheme: light)').matches){t='light'}}catch(e){}var d=document.documentElement;d.setAttribute('data-theme',t);var m=document.querySelector('meta[name="theme-color"]');if(m){m.setAttribute('content',t==='light'?'#f3eee4':'#14110f')}})();`;

export const metadata = {
  metadataBase: new URL(SITE.url),
  title,
  description: SITE.description,
  alternates: { canonical: '/' },
  robots: { index: true, follow: true },
  openGraph: {
    type: 'website', url: SITE.url, siteName: SITE.name, title, description: SITE.description,
    images: [{ url: '/og.png', width: 1200, height: 630, alt: `${SITE.name}, ${SITE.tagline}` }],
  },
  twitter: { card: 'summary_large_image', title, description: SITE.description, images: ['/og.png'] },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Person', '@id': `${SITE.url}/#person`, name: SITE.name, jobTitle: SITE.role, url: SITE.url,
      description: SITE.description, image: `${SITE.url}/og.png`,
      worksFor: { '@type': 'Organization', name: 'Agoda Services Co. Ltd.' },
      alumniOf: { '@type': 'CollegeOrUniversity', name: 'Usman Institute of Technology' },
      sameAs: [SITE.github, SITE.linkedin, SITE.blog],
      knowsAbout: ['Agentic AI', 'Model Context Protocol', 'Control planes', 'Distributed systems', 'Cloud architecture', 'Kubernetes', 'AWS', 'TypeScript', 'Rust'],
    },
    { '@type': 'WebSite', '@id': `${SITE.url}/#website`, url: SITE.url, name: SITE.name, publisher: { '@id': `${SITE.url}/#person` } },
  ],
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" data-theme="dark" suppressHydrationWarning>
      <head>
        <meta name="theme-color" content="#14110f" />
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className={inter.className}>
        <a href="#main-content" className="skip-link">{UI_COPY.skip}</a>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        {children}
      </body>
    </html>
  );
}
