import { useRef } from 'react';
import Icon from './Icon';
import useScrollFrame from '../hooks/useScrollFrame';
import { processSection } from '../data/content';

export default function Process() {
  const stepsRef = useRef(null);

  // The progress line fills and each step lights up as the list scrolls into view.
  useScrollFrame(() => {
    const el = stepsRef.current;
    if (!el) return;
    const vh = innerHeight, r = el.getBoundingClientRect();
    const p = Math.max(0, Math.min(1, (vh * 0.85 - r.top) / (vh * 0.5)));
    el.style.setProperty('--p', p);
    const n = el.children.length;
    Array.from(el.children).forEach((li, i) => li.classList.toggle('on', p > i / n + 0.04));
  });

  return (
    <section id="process" className="sec-bg">
      <div className="wrap">
        <div className="sh"><h2>{processSection.title}</h2>{processSection.intro && <p>{processSection.intro}</p>}</div>
        <ol className="steps" id="steps" ref={stepsRef}>
          {processSection.steps.map((step, i) => (
            <li className="step" key={step.title}>
              <div className="top">
                <span className="itile" aria-hidden="true"><Icon name={step.icon} /></span>
                <span className="num">{String(i + 1).padStart(2, '0')}</span>
              </div>
              <h3>{step.title}</h3>
              <p>{step.description}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
