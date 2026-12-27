import './globals.css';
import { Inter } from 'next/font/google';
import { SITE } from '@/lib/data';
import { UI_COPY } from '@/lib/copy';
import { siteGraph } from '@/lib/schema';
import JsonLd from '@/components/JsonLd';

const inter = Inter({ subsets: ['latin'], display: 'swap', weight: ['400', '500', '700', '800'] });

const title = SITE.title;

export const viewport = { width: 'device-width', initialScale: 1 };

// Runs before paint: saved choice, else system preference, else dark.
const themeScript = `(function(){var t='dark';try{var s=localStorage.getItem('theme');if(s==='light'||s==='dark'){t=s}else if(window.matchMedia('(prefers-color-scheme: light)').matches){t='light'}}catch(e){}var d=document.documentElement;d.setAttribute('data-theme',t);var m=document.querySelector('meta[name="theme-color"]');if(m){m.setAttribute('content',t==='light'?'#f3eee4':'#14110f')}})();`;

export const metadata = {
  metadataBase: new URL(SITE.url),
  title,
  description: SITE.description,
  alternates: { canonical: '/' },
  robots: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1 },
  openGraph: {
    type: 'website', url: SITE.url, siteName: SITE.name, title, description: SITE.description,
    images: [{ url: '/og.png', width: 1200, height: 630, alt: SITE.ogAlt }],
  },
  twitter: { card: 'summary_large_image', title, description: SITE.description, images: ['/og.png'] },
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
        <JsonLd data={siteGraph} />
        {children}
      </body>
    </html>
  );
}
