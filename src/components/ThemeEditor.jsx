import { useEffect, useRef, useState } from 'react';
import { reduceMotion } from '../lib/motion';

/* Interactive Shopify theme-editor demo shown in the hero. */
const PRODUCTS = [['Linen candle', '€24'], ['Oil blend', '€18'], ['Ceramic diffuser', '€39'], ['Soy wax melt', '€9'], ['Room spray', '€15'], ['Gift set', '€48']];
const LAYOUTS = [['grid', 'Grid'], ['feature', 'Feature'], ['list', 'List']];
const SCHEMES = [
  { label: 'Light', bg: '#fff', ink: '#1c1c1c', accent: '#2f6f4f' },
  { label: 'Sand', bg: '#f3e9dc', ink: '#3a2a1c', accent: '#a8552b' },
  { label: 'Midnight', bg: '#141a2e', ink: '#f1f3ff', accent: '#6f86ff' },
  { label: 'Forest', bg: '#16241d', ink: '#e9f3ec', accent: '#58c48a' },
];
const FONTS = [['sans', 'Sans', 'Figtree,system-ui,sans-serif'], ['serif', 'Serif', 'Fraunces,Georgia,serif'], ['mono', 'Mono', 'ui-monospace,SFMono-Regular,Menlo,Consolas,monospace']];
const RADII = [['sharp', 'Sharp', '0px'], ['soft', 'Soft', '8px'], ['round', 'Round', '18px']];

/* Guided demo: the fake cursor clicks these, then resets. */
const DEMO_STEPS = ['[data-layout="feature"]', '.sw button:nth-child(3)', '[data-font="serif"]', '[data-r="round"]'];
const DEMO_RESET = ['[data-layout="grid"]', '.sw button:nth-child(1)', '[data-font="sans"]', '[data-r="soft"]'];

function Segmented({ id, title, options, value, onChange, dataKey }) {
  return (
    <div>
      <h3 id={id}>{title}</h3>
      <div className="seg" role="group" aria-labelledby={id}>
        {options.map(([key, label]) => (
          <button key={key} type="button" aria-pressed={value === key} {...{ [`data-${dataKey}`]: key }} onClick={() => onChange(key)}>
            {label}
          </button>
        ))}
      </div>
    </div>
  );
}

export default function ThemeEditor() {
  const [layout, setLayout] = useState('grid');
  const [scheme, setScheme] = useState(0);
  const [font, setFont] = useState('sans');
  const [radius, setRadius] = useState('soft');
  const [announcement, setAnnouncement] = useState(true);
  const [prices, setPrices] = useState(true);
  const [pops, setPops] = useState(0); // Bumped to replay the tile pop-in animation.
  const editorRef = useRef(null);
  const cursorRef = useRef(null);

  const segChange = (setter) => (v) => { setter(v); setPops((n) => n + 1); };

  /* Guided demo: runs once after 2s, stops on any interaction. */
  useEffect(() => {
    const ed = editorRef.current, cur = cursorRef.current;
    if (reduceMotion || !ed || !cur) return undefined;
    let stop = false;
    const timers = [];
    const later = (fn, ms) => timers.push(setTimeout(fn, ms));
    const q = (s) => ed.querySelector(s);
    const aim = (el) => {
      const a = ed.getBoundingClientRect(), r = el.getBoundingClientRect();
      cur.style.transform = `translate(${r.left - a.left + r.width / 2}px,${r.top - a.top + r.height / 2}px)`;
    };
    const end = () => { stop = true; cur.classList.remove('on'); };
    const onInteract = () => { if (!stop) end(); };
    const events = ['pointerdown', 'keydown', 'touchstart'];
    events.forEach((t) => ed.addEventListener(t, onInteract, { passive: true }));

    function run(i) {
      if (stop) return;
      if (i >= DEMO_STEPS.length) {
        later(() => {
          if (stop) return;
          DEMO_RESET.forEach((s) => q(s).click());
          end();
        }, 1400);
        return;
      }
      const el = q(DEMO_STEPS[i]);
      aim(el);
      later(() => {
        if (stop) return;
        el.click();
        later(() => run(i + 1), 900);
      }, 1000);
    }
    let raf = 0;
    later(() => {
      if (stop) return;
      cur.classList.add('on');
      aim(q('.panel'));
      raf = requestAnimationFrame(() => run(0));
    }, 2000);

    return () => {
      stop = true;
      timers.forEach(clearTimeout);
      cancelAnimationFrame(raf);
      events.forEach((t) => ed.removeEventListener(t, onInteract));
    };
  }, []);

  const s = SCHEMES[scheme];
  const previewStyle = {
    '--pb': s.bg,
    '--pi': s.ink,
    '--pa': s.accent,
    '--pf': FONTS.find(([k]) => k === font)[2],
    '--r': RADII.find(([k]) => k === radius)[2],
  };

  return (
    <div className="editor" role="group" aria-label="Interactive theme editor demo" ref={editorRef}>
      <div className="ecur" id="ecur" aria-hidden="true" ref={cursorRef}>
        <svg width="22" height="22" viewBox="0 0 22 22"><path d="M3 2l15 7-6.5 2L9 18z" fill="#fff" stroke="#0B1437" strokeWidth="1.5" strokeLinejoin="round" /></svg>
        <em>Demo</em>
      </div>
      <div className="etop"><span className="dots" aria-hidden="true"><i /><i /><i /></span>Theme editor · Home page</div>
      <div className="ebody">
        <div className="panel">
          <Segmented id="g" title="Layout" options={LAYOUTS} value={layout} onChange={segChange(setLayout)} dataKey="layout" />
          <div>
            <h3 id="s">Colour scheme</h3>
            <div className="sw" role="group" aria-labelledby="s">
              {SCHEMES.map((opt, i) => (
                <button key={opt.label} type="button" aria-label={opt.label} aria-pressed={scheme === i} style={{ background: opt.bg }} onClick={() => setScheme(i)} />
              ))}
            </div>
          </div>
          <Segmented id="f" title="Typography" options={FONTS} value={font} onChange={segChange(setFont)} dataKey="font" />
          <Segmented id="r" title="Corners" options={RADII} value={radius} onChange={segChange(setRadius)} dataKey="r" />
          <label className="tg">Announcement bar<input type="checkbox" id="ann" checked={announcement} onChange={(e) => setAnnouncement(e.target.checked)} /></label>
          <label className="tg">Show prices<input type="checkbox" id="pr" checked={prices} onChange={(e) => setPrices(e.target.checked)} /></label>
        </div>
        <div className={`preview${prices ? '' : ' noprice'}`} id="pv" style={previewStyle}>
          <div className={`annw${announcement ? '' : ' off'}`} id="annw"><div><div className="ann">Free shipping on orders over €50</div></div></div>
          <div className="pnav"><span>Your store</span><span>Shop · Cart (0)</span></div>
          <div className={`grid l-${layout}${pops ? ' pop' : ''}`} id="grid">
            {PRODUCTS.map(([name, price], i) => (
              // Keyed by `pops` so the tiles remount and their animation restarts.
              <div className="it" key={`${name}-${pops}`} style={{ '--k': i }}>
                <b /><i><span className="nm">{name}</span><span className="pr">{price}</span></i>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
