import { useRef, useState, useSyncExternalStore } from 'react';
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

  useScrollFrame(() => {
    const track = trackRef.current;
    if (!track) return;
    const r = track.getBoundingClientRect();
    const total = r.height - (innerHeight - HEADER);
    const p = total > 0 ? clamp01((HEADER - r.top) / total) : 0;
    const s = p * n;
    const idx = Math.min(n - 1, Math.floor(s));
    // Each stage finishes its build a little before the next one starts, then holds.
    const lp = clamp01((s - idx) * 1.35);
    track.style.setProperty('--p', p.toFixed(4));

    scenesRef.current.forEach((el, i) => {
      if (!el) return;
      const v = i < idx ? 1 : i > idx ? 0 : lp;
      el.style.setProperty('--lp', v.toFixed(3));
      if (Math.abs(i - idx) > 1) return;
      el.querySelectorAll('[data-count]').forEach((c) => {
        const k = clamp01((v - Number(c.dataset.from)) * Number(c.dataset.speed));
        c.textContent = Math.round(Number(c.dataset.count) * k);
      });
    });

    if (idx !== activeRef.current) { activeRef.current = idx; setActive(idx); }
  });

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
          <ol className="pj-rail">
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
              <div className="pj-meter"><span /></div>
            </div>

            <div className="pj-stage">
              <div className="pj-grain" />
              <span className="pj-float f-a">Liquid</span>
              <span className="pj-float f-b">JSON</span>
              <span className="pj-float f-c">ES6</span>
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
