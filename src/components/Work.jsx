'use client';
import { useEffect, useRef, useState } from 'react';
import { PROJECTS, SECTION_TITLES, UI_COPY, FILTERS, CARD_COPY } from '@/lib/copy';
import Link from 'next/link';
import { withBase } from '@/lib/data';

function CardMedia({ p, svg }) {
  const ref = useRef(null);
  useEffect(() => {
    if (!p.video) return undefined;
    const v = ref.current;
    if (!v) return undefined;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const save = navigator.connection && navigator.connection.saveData;
    if (reduce || save) return undefined;
    let loaded = false;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) {
        if (!loaded) {
          const base = p.video.replace(/\.mp4$/, '');
          v.innerHTML = `<source src="${withBase(`/images/${base}.webm`)}" type="video/webm"><source src="${withBase(`/images/${p.video}`)}" type="video/mp4">`;
          v.load();
          loaded = true;
        }
        v.play().catch(() => {});
      } else {
        v.pause();
      }
    }, { threshold: 0.4 });
    io.observe(v);
    return () => io.disconnect();
  }, [p.video]);
  return (
    <div className={`card-media${svg ? ' card-media-svg' : ''}`}>
      {p.video ? (
        <video ref={ref} muted loop playsInline preload="none" aria-hidden="true" tabIndex={-1}
          poster={withBase(`/images/${p.image}`)} width="640" height="360" />
      ) : (
        <img src={withBase(`/images/${p.image}`)} alt={`${p.title}: ${p.subtitle}`} width="640" height="360" loading="lazy" decoding="async" />
      )}
    </div>
  );
}

function Card({ p, id }) {
  const linked = Boolean(p.href);
  const open = linked && !p.status; // open source entry
  const own = Boolean(p.status); // own product card with a plain status line
  const svg = p.image.endsWith('.svg') || p.plate;
  const inner = (
    <>
      <CardMedia p={p} svg={svg} />
      <div className="card-body">
        <h3 className="card-title" id={id}>
          {p.title}
          {linked && !p.page && <span className="sr-only"> {UI_COPY.newTab}</span>}
        </h3>
        <p className="card-subtitle">{p.subtitle}</p>
        <ul className="card-bullets">
          {p.description.map((d) => <li key={d}>{d}</li>)}
        </ul>
        <div className="card-footer">
          <div className={`card-meta${open ? ' end' : ''}`}>
            {!open && <span>{p.region}</span>}
            <span>{p.duration}</span>
          </div>
          {own ? (
            <div className="card-status"><span>{p.status}</span></div>
          ) : open ? (
            <div className="card-status"><span className="status-open"><span className="status-dot" aria-hidden="true" />{CARD_COPY.openSource}</span></div>
          ) : (
            <div className="card-status"><span>{CARD_COPY.nda}</span><span>{CARD_COPY.ip}</span></div>
          )}
        </div>
      </div>
    </>
  );
  if (p.page) return <Link className="card" href={p.page} aria-labelledby={id}>{inner}</Link>;
  return linked ? (
    <a className="card" href={p.href} target="_blank" rel="noopener noreferrer" aria-labelledby={id}>{inner}</a>
  ) : (
    <article className="card" aria-labelledby={id}>{inner}</article>
  );
}

export default function Work() {
  const [filter, setFilter] = useState('All');
  const tabs = useRef([]);
  const shown = PROJECTS.filter((p) => filter === 'All' || p.tags.includes(filter));

  const onKey = (e, i) => {
    let n = null;
    if (e.key === 'ArrowRight') n = (i + 1) % FILTERS.length;
    else if (e.key === 'ArrowLeft') n = (i - 1 + FILTERS.length) % FILTERS.length;
    else if (e.key === 'Home') n = 0;
    else if (e.key === 'End') n = FILTERS.length - 1;
    if (n === null) return;
    e.preventDefault();
    setFilter(FILTERS[n]);
    tabs.current[n]?.focus();
  };

  return (
    <section id="work" className="section" aria-labelledby="work-h">
      <h2 id="work-h" className="h2">{SECTION_TITLES.work}</h2>
      <div className="filter-row" role="tablist" aria-label={CARD_COPY.filterLabel}>
        {FILTERS.map((f, i) => (
          <button
            key={f} type="button" role="tab" id={`tab-${i}`} ref={(el) => (tabs.current[i] = el)}
            className="filter-tab" aria-selected={filter === f} aria-controls="projects-panel"
            tabIndex={filter === f ? 0 : -1} onClick={() => setFilter(f)} onKeyDown={(e) => onKey(e, i)}
          ><span className="tab-label">{f}</span></button>
        ))}
      </div>
      <div className="projects-grid" id="projects-panel" role="tabpanel" aria-labelledby={`tab-${FILTERS.indexOf(filter)}`}>
        {shown.map((p, i) => <Card key={p.title} p={p} id={`proj-${PROJECTS.indexOf(p)}`} />)}
      </div>
    </section>
  );
}
