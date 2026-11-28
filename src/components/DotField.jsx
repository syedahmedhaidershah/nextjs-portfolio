'use client';
import { useEffect, useRef } from 'react';
import { HERO_COPY, DOT_COPY } from '@/lib/copy';
import { PROOF_FIGURES } from '@/lib/data';

const TOTAL = 2000;
const COLS = 50;
const ROWS = 40;
const R = 2.5;
const FINAL_DAILY = 500;
const FINAL_CONCURRENT = 6;

function createRng(seed) {
  let s = seed >>> 0;
  return function () {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function buildDots() {
  const rng = createRng(1984);
  const dots = [];
  for (let r = 0; r < ROWS; r++) {
    for (let c = 0; c < COLS; c++) {
      dots.push({ u: c / (COLS - 1), v: r / (ROWS - 1), jx: (rng() - 0.5) * 2, jy: (rng() - 0.5) * 2, verm: false, prog: 0, ox: 0, oy: 0 });
    }
  }
  const picks = [];
  for (let zy = 0; zy < 4; zy++) {
    for (let zx = 0; zx < 6; zx++) {
      const cMin = Math.floor((zx * COLS) / 6), cMax = Math.floor(((zx + 1) * COLS) / 6) - 1;
      const rMin = Math.floor((zy * ROWS) / 4), rMax = Math.floor(((zy + 1) * ROWS) / 4) - 1;
      const c = cMin + Math.floor(rng() * (cMax - cMin + 1));
      const r = rMin + Math.floor(rng() * (rMax - rMin + 1));
      picks.push(r * COLS + c);
    }
  }
  const order = Array.from({ length: 24 }, (_, i) => i);
  for (let i = 23; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [order[i], order[j]] = [order[j], order[i]];
  }
  const list = [];
  for (let i = 0; i < 24; i++) {
    const d = dots[picks[order[i]]];
    d.verm = true;
    list.push(d);
  }
  return { dots, list };
}

const ease = (t) => 1 - Math.pow(1 - t, 3);

function parseRgb(str, fallback) {
  const m = String(str).match(/\d+(\.\d+)?/g);
  if (m && m.length >= 3) return m.slice(0, 3).map(Number);
  return fallback;
}
function hexToRgb(h) {
  const x = h.trim().replace('#', '');
  if (x.length === 6) return [0, 2, 4].map((i) => parseInt(x.slice(i, i + 2), 16));
  return [229, 71, 43];
}

export default function DotField() {
  const sectionRef = useRef(null);
  const boxRef = useRef(null);
  const canvasRef = useRef(null);
  const dailyRef = useRef(null);
  const concRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const box = boxRef.current;
    const ctx = canvas.getContext('2d');
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const desktop = false; // pointer nudge removed on purpose (house rule: no pointer-following motion)
    const { dots, list } = buildDots();

    let w = 0, h = 0, dpr = 1;
    let state = reduced ? 'done' : 'idle';
    let start = 0, raf = null;
    let px = -9999, py = -9999, pActive = false;

    let colorCache = null;
    const colors = () => colorCache || (colorCache = readColors());
    const readColors = () => {
      const cs = getComputedStyle(document.documentElement);
      return {
        base: parseRgb(cs.getPropertyValue('--dot-rgb'), [243, 238, 228]),
        acc: hexToRgb(cs.getPropertyValue('--accent') || '#e5472b'),
      };
    };

    // One even pitch on both axes, grid centred, no jitter, so rows and columns stay straight at any width.
    const geom = () => {
      const pitch = Math.min((w - 2 * (R * 1.6 + 2)) / (COLS - 1), (h - 2 * (R * 1.6 + 2)) / (ROWS - 1));
      const uw = pitch * (COLS - 1), uh = pitch * (ROWS - 1);
      return { padX: (w - uw) / 2, padY: (h - uh) / 2, uw, uh, mj: 0, r: Math.max(1.5, Math.min(R, pitch * 0.3)) };
    };
    const pos = (d, g) => [g.padX + d.u * g.uw + d.jx * g.mj + d.ox, g.padY + d.v * g.uh + d.jy * g.mj + d.oy];

    // The real text (500M+ and 6M+) never changes. While counting, a visual overlay
    // (CSS ::after from data-count, hidden from assistive tech) shows the running value.
    function setText(daily, conc, counting = true) {
      const set = (el, v) => {
        if (!el) return;
        if (counting) { el.setAttribute('data-count', `${v}M+`); el.classList.add('counting'); }
        else { el.removeAttribute('data-count'); el.classList.remove('counting'); }
      };
      set(dailyRef.current, daily);
      set(concRef.current, conc);
    }

    function drawFrame(rowAlphaFn, vermProgFn) {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);
      const g = geom();
      const { base, acc } = colors();
      for (let r = 0; r < ROWS; r++) {
        const a = rowAlphaFn(r) * 0.24;
        if (a <= 0.001) continue;
        ctx.fillStyle = `rgba(${base[0]},${base[1]},${base[2]},${a.toFixed(4)})`;
        ctx.beginPath();
        for (let c = 0; c < COLS; c++) {
          const d = dots[r * COLS + c];
          if (d.verm) continue;
          const [x, y] = pos(d, g);
          ctx.moveTo(x + g.r, y);
          ctx.arc(x, y, g.r, 0, Math.PI * 2);
        }
        ctx.fill();
      }
      for (let i = 0; i < list.length; i++) {
        const d = list[i];
        const vp = vermProgFn(i);
        const rowA = rowAlphaFn(Math.round(d.v * (ROWS - 1)));
        const [x, y] = pos(d, g);
        const mix = (k) => Math.round(base[k] + (acc[k] - base[k]) * vp);
        const a = (0.24 + 0.76 * vp) * (vp > 0 ? 1 : rowA);
        ctx.fillStyle = `rgba(${mix(0)},${mix(1)},${mix(2)},${a.toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(x, y, g.r * 1.6, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    const drawStatic = () => drawFrame(() => 1, () => 1);

    function resize() {
      dpr = window.devicePixelRatio || 1;
      const rect = box.getBoundingClientRect();
      w = rect.width; h = rect.height;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      if (state === 'done') drawStatic();
    }

    function tick() { if (!raf) raf = requestAnimationFrame(render); }

    function render(now) {
      raf = null;
      let more = false;
      let elapsed = 0;
      if (state === 'running') {
        elapsed = now - start;
        if (elapsed < 2600) more = true;
        else { state = 'done'; setText(FINAL_DAILY, FINAL_CONCURRENT, false); }
      }
      if (desktop && !reduced) {
        const g = geom();
        const radius = 70, maxNudge = 10;
        let any = false;
        for (let i = 0; i < TOTAL; i++) {
          const d = dots[i];
          const bx = g.padX + d.u * g.uw + d.jx * g.mj, by = g.padY + d.v * g.uh + d.jy * g.mj;
          let tx = 0, ty = 0;
          if (pActive) {
            const dx = bx - px, dy = by - py, dist = Math.hypot(dx, dy);
            if (dist < radius && dist > 0.001) {
              const f = 1 - dist / radius;
              tx = (dx / dist) * maxNudge * f; ty = (dy / dist) * maxNudge * f;
            }
          }
          d.ox += (tx - d.ox) * 0.16; d.oy += (ty - d.oy) * 0.16;
          if (Math.abs(d.ox) > 0.02 || Math.abs(d.oy) > 0.02) any = true;
        }
        if (any || pActive) more = true;
      }
      if (state === 'running') {
        const rowAlpha = (r) => {
          const rs = (r / (ROWS - 1)) * 950;
          return elapsed >= rs ? ease(Math.min(1, (elapsed - rs) / 650)) : 0;
        };
        const vp = (i) => {
          const t = elapsed - 1600;
          const vs = (i / 24) * 850;
          return t >= vs ? ease(Math.min(1, (t - vs) / 150)) : 0;
        };
        if (elapsed < 1600) {
          let weight = 0;
          for (let r = 0; r < ROWS; r++) weight += rowAlpha(r) * COLS;
          setText(Math.min(FINAL_DAILY, Math.round(Math.min(1, weight / TOTAL) * FINAL_DAILY)), 0);
          drawFrame(rowAlpha, () => 0);
        } else {
          let lit = 0;
          for (let i = 0; i < 24; i++) lit += vp(i);
          setText(FINAL_DAILY, Math.min(FINAL_CONCURRENT, Math.floor(lit / 4)));
          drawFrame(() => 1, vp);
        }
      } else if (state === 'done') {
        drawStatic();
      }
      if (more) tick();
    }

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(box);

    let io = null;
    if (reduced) {
      drawStatic();
    } else {
      io = new IntersectionObserver((entries) => {
        entries.forEach((e) => {
          // start only when 60 percent of the band is in view (or 60 percent of the screen height on short screens)
          const enough = e.intersectionRatio >= 0.3 || e.intersectionRect.height >= 0.6 * window.innerHeight;
          if (enough && state === 'idle') {
            io.disconnect();
            state = 'running';
            start = performance.now();
            tick();
          }
        });
      }, { threshold: [0, 0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9, 1] });
      io.observe(sectionRef.current);
    }

    const upd = (e) => { const r = canvas.getBoundingClientRect(); px = e.clientX - r.left; py = e.clientY - r.top; };
    const onMove = (e) => { if (e.pointerType === 'touch') return; pActive = true; upd(e); tick(); };
    const onLeave = () => { pActive = false; px = py = -9999; tick(); };
    if (desktop && !reduced) {
      canvas.addEventListener('pointerenter', onMove);
      canvas.addEventListener('pointermove', onMove);
      canvas.addEventListener('pointerleave', onLeave);
    }
    const mo = new MutationObserver(() => { colorCache = null; if (state === 'done') drawStatic(); });
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });

    return () => {
      if (raf) cancelAnimationFrame(raf);
      ro.disconnect(); mo.disconnect(); if (io) io.disconnect();
      canvas.removeEventListener('pointerenter', onMove);
      canvas.removeEventListener('pointermove', onMove);
      canvas.removeEventListener('pointerleave', onLeave);
    };
  }, []);

  return (
    <section className="dot-band" ref={sectionRef}>
      <div className="container dot-grid">
        <div className="dot-left">
          <div className="dot-figures">
            <div className="dot-figure-block">
              <p className="proof-figure" ref={dailyRef}>{PROOF_FIGURES[2]}</p>
              <p className="proof-label">{HERO_COPY.proofLabels[2]}</p>
            </div>
            <div className="dot-figure-block">
              <p className="proof-figure" ref={concRef}>{PROOF_FIGURES[3]}</p>
              <p className="proof-label">{HERO_COPY.proofLabels[3]}</p>
            </div>
          </div>
        </div>
        <div className="dot-right">
          <div className="dot-canvas-box" ref={boxRef}>
            <canvas ref={canvasRef} role="img" aria-label={DOT_COPY.ariaLabel} />
          </div>
          <p className="proof-label dot-legend">{DOT_COPY.legend}</p>
        </div>
      </div>
    </section>
  );
}
