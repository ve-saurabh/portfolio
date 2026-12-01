import { useEffect, useRef } from 'react';
import Icon from './Icon';
import ThemeEditor from './ThemeEditor';
import useMagnetic from '../hooks/useMagnetic';
import createDotField from '../lib/dotField';
import { reduceMotion } from '../lib/motion';
import { hero, site } from '../data/content';

export default function Hero() {
  const wrapRef = useRef(null);
  const canvasRef = useRef(null);
  const primaryRef = useMagnetic();
  const secondaryRef = useMagnetic();

  useEffect(() => createDotField(wrapRef.current, canvasRef.current, reduceMotion), []);

  return (
    <div className="herowrap" ref={wrapRef}>
      <canvas id="dots" aria-hidden="true" ref={canvasRef} />
      <div className="wrap hero">
        <div>
          {site.availability && <span className="status h">{site.availability}</span>}
          <h1>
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
