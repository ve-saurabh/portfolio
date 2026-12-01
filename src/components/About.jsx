import CodeCard from './CodeCard';
import { paragraphs } from '../lib/format';
import { about, site } from '../data/content';

export default function About() {
  return (
    <section id="about" className="sec-bg">
      <div className="wrap about">
        <div className="pwrap">
          {about.portrait ? (
            <div className="portrait portrait--img"><img src={about.portrait} alt={`Portrait of ${site.name}`} /></div>
          ) : (
            <div className="portrait" role="img" aria-label={`Portrait placeholder for ${site.name}`}>{site.initials}</div>
          )}
          {about.tags.slice(0, 3).map((tag, i) => <span key={tag} className={`float f${i + 1}`}>{tag}</span>)}
          <CodeCard />
        </div>
        <div>
          <h2>{about.title}</h2>
          {paragraphs(about.body).map((p) => (
            <p key={p}>{p.split('\n').flatMap((line, i) => (i ? [<br key={i} />, line] : [line]))}</p>
          ))}
          <div className="cta">
            {site.resumeUrl && <a className="btn" href={site.resumeUrl} download>Download resume</a>}
            <a className={`btn${site.resumeUrl ? ' ghost' : ''}`} href="#contact">Work with me</a>
          </div>
        </div>
      </div>
    </section>
  );
}
