import { Link, useParams } from 'react-router-dom';
import Icon from '../components/Icon';
import NotFound from './NotFound';
import useDocumentMeta from '../hooks/useDocumentMeta';
import { monthYear, paragraphs } from '../lib/format';
import { projects, site } from '../data/content';
import '../styles/projects.css';

function Facts({ project }) {
  const { role, startedOn, completedOn, skills, liveUrl, repositoryUrl } = project;
  return (
    <aside className="card facts">
      {role && <div><h4>Role</h4><p>{role}</p></div>}
      {(startedOn || completedOn) && (
        <div><h4>Timeline</h4><p>{[monthYear(startedOn), monthYear(completedOn)].filter(Boolean).join(' to ')}</p></div>
      )}
      {skills.length > 0 && (
        <div><h4>Built with</h4><div className="chips">{skills.map((s) => <span key={s}>{s}</span>)}</div></div>
      )}
      {(liveUrl || repositoryUrl) && (
        <div className="cta">
          {liveUrl && <a className="btn" href={liveUrl} rel="noopener" target="_blank">Visit store<Icon name="arrowRight" /></a>}
          {repositoryUrl && <a className="btn ghost" href={repositoryUrl} rel="noopener" target="_blank">Source code</a>}
        </div>
      )}
    </aside>
  );
}

function Detail({ project }) {
  useDocumentMeta(`${project.title} · ${site.name}`, project.summary);
  const highlights = project.highlights ?? [];
  const hasStory = Boolean(project.description) || highlights.length > 0;
  return (
    <>
      <section className="sec-surface">
        <div className="wrap">
          <Link className="back" to="/projects/"><Icon name="arrowLeft" />All projects</Link>
          <div className="sh"><h2>{project.title}</h2><p>{project.summary}</p></div>
          {project.cover && <img className="cover" src={project.cover} alt={project.title} />}
          <div className={`detail${hasStory ? '' : ' detail--facts-only'}`}>
            {hasStory && (
              <div className="card prose">
                {project.description && paragraphs(project.description).map((p) => <p key={p}>{p}</p>)}
                {highlights.length > 0 && (
                  <>
                    <h3>Technical highlights</h3>
                    <ul className="highlights">
                      {highlights.map((h) => (
                        <li key={h.title}><strong>{h.title}</strong><span>{h.text}</span></li>
                      ))}
                    </ul>
                  </>
                )}
              </div>
            )}
            <Facts project={project} />
          </div>
        </div>
      </section>
      <section className="sec-tint">
        <div className="wrap">
          <div className="sh"><h2>Got a store to build or fix?</h2><p>Tell me what’s stuck or what you’re launching.</p></div>
          <Link className="btn" to="/#contact">Start a project<Icon name="arrowRight" /></Link>
        </div>
      </section>
    </>
  );
}

export default function ProjectDetail() {
  const { slug } = useParams();
  const project = projects.find((p) => p.slug === slug);
  return project ? <Detail project={project} /> : <NotFound />;
}
