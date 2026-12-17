import { useEffect, useRef, useState, useSyncExternalStore } from 'react';
import Icon from './Icon';
import { SCENES } from './ProcessScenes';
import useScrollFrame from '../hooks/useScrollFrame';
import { reduceMotion } from '../lib/motion';
import { processSection } from '../data/content';
import '../styles/process.css';

const HEADER = 64; // height of the sticky site header (.bar)
const pad = (n) => String(n).padStart(2, '0');
const clamp01 = (v) => Math.max(0, Math.min(1, v));

/* The pinned journey needs room to breathe; short viewports and reduced motion get the static list. */
const TALL = '(min-height: 560px)';
const subscribe = (cb) => {
  const mq = matchMedia(TALL);
  mq.addEventListener('change', cb);
  return () => mq.removeEventListener('change', cb);
};
const usePinned = () => useSyncExternalStore(subscribe, () => !reduceMotion && matchMedia(TALL).matches, () => false);

/** The window that hosts the stage visuals. `children` are the scene layers. */
function Window({ title, children }) {
  return (
    <div className="pj-win" aria-hidden="true">
      <div className="pj-bar"><span className="pj-dots"><i /><i /><i /></span><span className="pj-file" key={title}>{title}</span></div>
      <div className="pj-scenes">{children}</div>
    </div>
  );
}

/** Static layout: every stage with its finished visual (reduced motion, short screens). */
function StaticJourney({ steps }) {
  return (
    <ol className="pj-static">
      {steps.map((step, i) => {
        const Scene = SCENES[i];
        return (
          <li key={step.title}>
            <div className="pj-copy">
              <span className="pj-num">{pad(i + 1)} · {step.label}</span>
              <h3>{step.title}</h3>
              <p>{step.description}</p>
              <ul className="pj-tags">{step.tags.map((t) => <li key={t}>{t}</li>)}</ul>
            </div>
            <Window title={step.file}><div className="sc on" style={{ '--lp': 1 }}><Scene /></div></Window>
          </li>
        );
      })}
    </ol>
  );
}

/** Pinned layout: the window stays put while scrolling moves through the stages. */
function PinnedJourney({ steps }) {
  const n = steps.length;
  const trackRef = useRef(null);
  const scenesRef = useRef([]);
  const [active, setActive] = useState(0);
  const activeRef = useRef(0);
  const motion = useRef({ shown: -1, target: 0, raf: 0, lp: [], counts: new Map() });

  /** Paint progress `p` (0–1). Writes only to the few elements that use it, and only values that changed. */
  const paint = (p) => {
    const track = trackRef.current;
    if (!track) return;
    const m = motion.current;
    const s = p * n;
    const idx = Math.min(n - 1, Math.floor(s));
    // Each stage finishes its build a little before the next one starts, then holds.
    const lp = clamp01((s - idx) * 1.35);
    // --p is set on its users, not on the track: on the track every element inside would be restyled each frame.
    const pv = p.toFixed(4);
    track.querySelectorAll('[data-p]').forEach((el) => el.style.setProperty('--p', pv));

    scenesRef.current.forEach((el, i) => {
      if (!el) return;
      const v = (i < idx ? 1 : i > idx ? 0 : lp).toFixed(3);
      if (m.lp[i] === v) return;
      m.lp[i] = v;
      el.style.setProperty('--lp', v);
      el.querySelectorAll('[data-count]').forEach((c) => {
        const k = clamp01((v - Number(c.dataset.from)) * Number(c.dataset.speed));
        const text = String(Math.round(Number(c.dataset.count) * k));
        if (m.counts.get(c) !== text) { m.counts.set(c, text); c.textContent = text; }
      });
    });

    if (idx !== activeRef.current) { activeRef.current = idx; setActive(idx); }
  };

  /** Eases the shown progress toward the scroll position, so wheel steps glide instead of jumping. */
  const glide = () => {
    const m = motion.current;
    const d = m.target - m.shown;
    m.shown = Math.abs(d) < 0.0004 ? m.target : m.shown + d * 0.2;
    paint(m.shown);
    m.raf = m.shown === m.target ? 0 : requestAnimationFrame(glide);
  };

  useScrollFrame(() => {
    const track = trackRef.current;
    if (!track) return;
    const r = track.getBoundingClientRect();
    const total = r.height - (innerHeight - HEADER);
    const m = motion.current;
    m.target = total > 0 ? clamp01((HEADER - r.top) / total) : 0;
    if (m.shown < 0) { m.shown = m.target; paint(m.shown); return; } // first paint: no easing in
    if (!m.raf) m.raf = requestAnimationFrame(glide);
  });
  useEffect(() => () => cancelAnimationFrame(motion.current.raf), []);

  /** Scroll so stage `i` is shown with its build already under way. */
  const goTo = (i) => {
    const track = trackRef.current;
    const total = track.offsetHeight - (innerHeight - HEADER);
    const top = track.getBoundingClientRect().top + scrollY - HEADER;
    scrollTo({ top: top + ((i + 0.55) / n) * total, behavior: 'smooth' });
  };

  const step = steps[active];

  return (
    <div className="pj" ref={trackRef} style={{ '--n': n }}>
      <div className="pj-pin">
        <div className="wrap pj-grid">
          <ol className="pj-rail" data-p>
            {steps.map((st, i) => (
              <li key={st.title} className={i === active ? 'on' : i < active ? 'done' : undefined}>
                <button type="button" onClick={() => goTo(i)} aria-current={i === active ? 'step' : undefined}>
                  <span className="pj-dot"><Icon name={st.icon} /></span>
                  <span className="pj-num">{pad(i + 1)}</span>
                  <span className="pj-t">{st.title}</span>
                </button>
                <div className="pj-more">
                  <div>
                    <p>{st.description}</p>
                    <ul className="pj-tags">{st.tags.map((t) => <li key={t}>{t}</li>)}</ul>
                  </div>
                </div>
              </li>
            ))}
          </ol>

          <div className="pj-view">
            <div className="pj-pipe" aria-hidden="true">
              <div className="pj-count"><b>{pad(active + 1)}</b> / {pad(n)} <span key={active}>{step.label}</span></div>
              <ol>
                {steps.map((st, i) => (
                  <li key={st.label} className={i === active ? 'on' : i < active ? 'done' : undefined}>
                    <i />{st.label}
                  </li>
                ))}
              </ol>
              <div className="pj-meter"><span data-p /></div>
            </div>

            <div className="pj-stage">
              <div className="pj-grain" data-p />
              <span className="pj-float f-a" data-p>Liquid</span>
              <span className="pj-float f-b" data-p>JSON</span>
              <span className="pj-float f-c" data-p>ES6</span>
              <Window title={step.file}>
                {SCENES.map((Scene, i) => (
                  <div
                    key={i}
                    ref={(el) => { scenesRef.current[i] = el; }}
                    className={`sc${i === active ? ' on' : i < active ? ' past' : ''}`}
                  >
                    <Scene />
                  </div>
                ))}
                <span className="pj-wipe" key={active} />
              </Window>
            </div>

            {/* Small screens: the rail is hidden, so the current stage is described here. */}
            <div className="pj-now" aria-hidden="true">
              <div key={active}>
                <span className="pj-num">{pad(active + 1)} · {step.label}</span>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Process() {
  const { title, intro, steps } = processSection;
  const pinned = usePinned();
  return (
    <section id="process" className={`sec-bg pj-sec${pinned ? ' is-pinned' : ''}`}>
      <div className="wrap">
        <div className="sh"><h2>{title}</h2>{intro && <p>{intro}</p>}</div>
      </div>
      {pinned ? <PinnedJourney steps={steps} /> : <div className="wrap"><StaticJourney steps={steps} /></div>}
    </section>
  );
}
