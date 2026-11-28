'use client';
import { useEffect, useState } from 'react';
import { SITE } from '@/lib/data';
import { WORDMARK, NAV_COPY, UI_COPY, EMAIL_SUBJECT } from '@/lib/copy';
import { HERO_COPY } from '@/lib/copy';
import ThemeToggle from './ThemeToggle';

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState('');
  const [atBottom, setAtBottom] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 8);
      setAtBottom(window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => {
        if (e.isIntersecting) setActive(e.target.id);
        else setActive((cur) => (cur === e.target.id ? '' : cur));
      }),
      { rootMargin: '-35% 0px -60% 0px' }
    );
    NAV_COPY.forEach((n) => { const el = document.getElementById(n.id); if (el) io.observe(el); });
    return () => { window.removeEventListener('scroll', onScroll); io.disconnect(); };
  }, []);

  return (
    <header className={`site-header${scrolled ? ' is-scrolled' : ''}`}>
      <div className="container header-inner">
        <a href="#top" className="wordmark">{WORDMARK}<span className="dot" aria-hidden="true">.</span></a>
        <div className="header-actions">
          <nav className="nav-links" aria-label={UI_COPY.mainNav}>
            {NAV_COPY.map((n) => (
              <a key={n.id} href={`#${n.id}`} className="nav-link" aria-current={(atBottom ? 'contact' : active) === n.id ? 'true' : undefined}>{n.label}</a>
            ))}
          </nav>
          <a className="btn" href={`mailto:${SITE.email}?subject=${encodeURIComponent(EMAIL_SUBJECT)}`}>{HERO_COPY.email}</a>
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
