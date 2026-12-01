import { useRef } from 'react';
import Icon from './Icon';
import useScrollFrame from '../hooks/useScrollFrame';
import { monthYear } from '../lib/format';
import { experienceSection, experiences } from '../data/content';

function TimelineEntry({ item }) {
  return (
    <div className="tl">
      <div className="when">{monthYear(item.start)} to {item.end ? monthYear(item.end) : 'present'}</div>
      <h3>{item.role}</h3>
      <p className="co">
        {item.organizationUrl
          ? <a href={item.organizationUrl} rel="noopener" target="_blank">{item.organization}</a>
          : item.organization}
      </p>
      {(item.description.length > 0 || item.highlights.length > 0) && (
        <div className="cols">
          {item.description.length > 0 && (
            <div className="card">
              <h4><Icon name="code" />What I do</h4>
              <ul>{item.description.map((line) => <li key={line}>{line}</li>)}</ul>
            </div>
          )}
          {item.highlights.length > 0 && (
            <div className="card">
              <h4><Icon name="check" />What I’ve delivered</h4>
              <ul>{item.highlights.map((line) => <li key={line}>{line}</li>)}</ul>
            </div>
          )}
        </div>
      )}
      {item.skills.length > 0 && <div className="chips">{item.skills.map((s) => <span key={s}>{s}</span>)}</div>}
    </div>
  );
}

export default function Experience() {
  const listRef = useRef(null);

  // The timeline line fills with the accent colour as each entry scrolls past.
  useScrollFrame(() => {
    const vh = innerHeight;
    listRef.current?.querySelectorAll('.tl').forEach((tl) => {
      const r = tl.getBoundingClientRect();
      tl.style.setProperty('--p', Math.max(0, Math.min(1, (vh * 0.65 - r.top) / r.height)));
    });
  });

  return (
    <section id="experience" className="sec-surface">
      <div className="wrap exp">
        <div className="sh"><h2>{experienceSection.title}</h2>{experienceSection.intro && <p>{experienceSection.intro}</p>}</div>
        <div className="tl-list" ref={listRef}>
          {experiences.length
            ? experiences.map((item) => <TimelineEntry key={`${item.organization}-${item.start}`} item={item} />)
            : <p>Experience entries will appear here.</p>}
        </div>
      </div>
    </section>
  );
}
