import { useEffect, useRef, useState } from 'react';
import { reduceMotion } from '../lib/motion';

const CODE = "{% for p in collection.products %}\n  {% render 'product-card', product: p %}\n{% endfor %}";

/** Wraps each regex match in a span; `inner` further colours both matches and the text between. */
function wrap(src, re, className, inner = (s) => s) {
  const out = [];
  let last = 0;
  for (const m of src.matchAll(re)) {
    if (m.index > last) out.push(<span key={`t${last}`}>{inner(src.slice(last, m.index))}</span>);
    out.push(<span key={m.index} className={className}>{inner(m[0])}</span>);
    last = m.index + m[0].length;
  }
  if (last < src.length) out.push(<span key={`t${last}`}>{inner(src.slice(last))}</span>);
  return out;
}

/** Liquid colouring as in main.js: tags, then strings anywhere (inside tags too). */
const strings = (s) => wrap(s, /'[^']*'/g, 'tg-s');
const highlight = (src) => wrap(src, /\{%.*?%\}/g, 'tg-k', strings);

/** Typed Liquid snippet floating by the About portrait; types once when scrolled into view. */
export default function CodeCard() {
  const preRef = useRef(null);
  const [typed, setTyped] = useState(reduceMotion ? CODE.length : 0);

  useEffect(() => {
    if (reduceMotion) return undefined;
    let timer = 0;
    const io = new IntersectionObserver((es) => {
      if (!es[0].isIntersecting) return;
      io.disconnect();
      let i = 0;
      const tick = () => { setTyped(++i); if (i < CODE.length) timer = setTimeout(tick, 38); };
      tick();
    });
    io.observe(preRef.current);
    return () => { io.disconnect(); clearTimeout(timer); };
  }, []);

  return (
    <div className="codecard" aria-hidden="true">
      <div className="cc-top"><i /><i /><i /><span>featured-collection.liquid</span></div>
      <pre id="code" ref={preRef}>{highlight(CODE.slice(0, typed))}</pre>
    </div>
  );
}
