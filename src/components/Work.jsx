import { useState } from 'react';
import { Link } from 'react-router-dom';
import Icon from './Icon';
import ProjectCard from './ProjectCard';
import { useContactForm } from '../context/ContactContext';
import { spanAt } from '../lib/format';
import { projects, site, work } from '../data/content';

const MAX_FEATURED = 5; // Plus the call-to-action card = 3 full rows.
const PALETTES = ['a', 'b', 'c'];

/* Work CTA card: pick a need, see the approach, pre-fill the form. */
function WorkCta({ span }) {
  const { setProjectType } = useContactForm();
  const [current, setCurrent] = useState(0);
  const options = work.options;

  return (
    <article className={`card ${span} cta-card`}>
      <span className="cta-dots" aria-hidden="true" />
      <div className="cta-in">
        {site.availability && <span className="status">{site.availability}</span>}
        <h3>{work.ctaTitle}</h3>
        {work.ctaText && <p>{work.ctaText}</p>}
        {options.length > 0 && (
          <>
            <div className="qk" role="group" aria-label="What do you need?">
              {options.map((o, k) => (
                <button key={o.label} type="button" aria-pressed={current === k} onClick={() => setCurrent(k)}>{o.label}</button>
              ))}
            </div>
            <div className="plan" aria-live="polite">
              <h4>How I’d start</h4>
              <ol id="plan">
                {options[current].steps.map((step, i) => (
                  // Keyed by option so the steps animate in again on each change.
                  <li key={`${current}-${i}`} style={{ '--n': i }}><b>{i + 1}</b>{step}</li>
                ))}
              </ol>
            </div>
          </>
        )}
        <a
          className="btn"
          id="ctaBtn"
          href="#contact"
          onClick={() => { if (options.length) setProjectType(options[current].type); }}
        >
          {work.ctaButton}<Icon name="arrowRight" />
        </a>
      </div>
    </article>
  );
}

export default function Work() {
  const featured = projects.filter((p) => p.featured).slice(0, MAX_FEATURED);
  const n = featured.length;
  // The CTA card completes the last row, or takes a full row on its own.
  const ctaSpan = n % 2 ? spanAt(n) : 'c12';
  const hasMore = projects.length > n;

  return (
    <section id="work" className="sec-surface">
      <div className="wrap">
        <div className="sh"><h2>{work.title}</h2>{work.intro && <p>{work.intro}</p>}</div>
        <div className="bento">
          {featured.map((p, i) => (
            <ProjectCard key={p.slug} project={p} span={spanAt(i)} palette={PALETTES[i % PALETTES.length]} />
          ))}
          <WorkCta span={ctaSpan} />
        </div>
        {hasMore && (
          <p className="more-work">
            <Link className="btn ghost" to="/projects/">See all projects<Icon name="arrowRight" /></Link>
          </p>
        )}
      </div>
    </section>
  );
}
