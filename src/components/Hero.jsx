import { useEffect, useState } from 'react';
import Icon from './Icon';
import ThemeEditor from './ThemeEditor';
import useMagnetic from '../hooks/useMagnetic';
import { hero, site } from '../data/content';

/** Waits for the headline font (at most `cap` ms), then for the page to paint. */
function useHeadlineReady(cap = 700) {
  const [ready, setReady] = useState(false);
  useEffect(() => {
    let done = false, f1 = 0, f2 = 0;
    const go = () => {
      if (done) return;
      done = true;
      // Two frames: the first lets the browser paint the settled layout, the second starts the reveal on a clean frame.
      f1 = requestAnimationFrame(() => { f2 = requestAnimationFrame(() => setReady(true)); });
    };
    const timer = setTimeout(go, cap);
    if (document.fonts?.load) document.fonts.load('800 1em "Bricolage Grotesque"').then(go, go);
    else go();
    return () => { done = true; clearTimeout(timer); cancelAnimationFrame(f1); cancelAnimationFrame(f2); };
  }, [cap]);
  return ready;
}

export default function Hero() {
  const primaryRef = useMagnetic();
  const secondaryRef = useMagnetic();
  const ready = useHeadlineReady();

  return (
    <div className="herowrap">
      <div className="wrap hero">
        <div>
          {site.availability && <span className="status h">{site.availability}</span>}
          <h1 className={ready ? 'is-in' : undefined}>
            {hero.headlineLines.map((line, i) => (
              <span className="ln" key={line}><span style={{ '--i': i }}>{line}</span></span>
            ))}
          </h1>
          {hero.lead && <p className="lead">{hero.lead}</p>}
          <div className="cta">
            <a className="btn" href="#work" ref={primaryRef}>{hero.primaryButton}<Icon name="arrowRight" /></a>
            <a className="btn ghost" href="#contact" ref={secondaryRef}>{hero.secondaryButton}</a>
          </div>
        </div>
        <ThemeEditor />
      </div>
    </div>
  );
}
