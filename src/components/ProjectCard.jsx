import { Link } from 'react-router-dom';
import Icon from './Icon';

/* Mock page shown when a project has no cover image, cycled a/b/c. */
function MockPage({ palette }) {
  if (palette === 'b') {
    return (
      <div className="page" style={{ background: '#ececec' }}>
        <i className="h" style={{ background: '#cfcfcf' }} />
        <div className="r"><i style={{ background: '#e8b4c4' }} /><i style={{ background: '#b9c7e8' }} /><i style={{ background: '#e8b4c4' }} /></div>
        <div className="r"><i style={{ background: '#b9c7e8' }} /><i style={{ background: '#e8b4c4' }} /><i style={{ background: '#b9c7e8' }} /></div>
        <i className="t" />
      </div>
    );
  }
  if (palette === 'c') {
    return (
      <div className="page" style={{ background: '#f4efe6' }}>
        <i className="h" style={{ background: '#d9cdb8' }} />
        <div className="r"><i style={{ background: '#c9b99b' }} /><i style={{ background: '#e7dfcf' }} /><i style={{ background: '#c9b99b' }} /></div>
        <i className="t" /><i className="t" style={{ width: '45%' }} />
        <i className="h" style={{ background: '#e7dfcf' }} />
      </div>
    );
  }
  return (
    <div className="page" style={{ background: '#f1f6e8' }}>
      <i className="h" style={{ background: '#9bc27a' }} />
      <div className="r"><i style={{ background: '#f6c85f' }} /><i style={{ background: '#cfe3b8' }} /><i style={{ background: '#f6c85f' }} /></div>
      <i className="t" /><i className="t" style={{ width: '50%' }} />
      <i className="h" style={{ background: '#e3eed3' }} />
      <div className="r"><i style={{ background: '#cfe3b8' }} /><i style={{ background: '#f6c85f' }} /><i style={{ background: '#cfe3b8' }} /></div>
    </div>
  );
}

/** Project card from the "Work" bento: a scrolling page preview and a summary. */
export default function ProjectCard({ project, span = 'c6', palette = 'a' }) {
  return (
    <article className={`card ${span}`}>
      <div className="shot" aria-hidden="true">
        {project.cover ? (
          <div className="page page--img"><img src={project.cover} alt="" loading="lazy" /></div>
        ) : (
          <MockPage palette={palette} />
        )}
      </div>
      <div className="cb">
        <h3>{project.title}</h3>
        <p>{project.summary}</p>
        {project.skills.length > 0 && <span className="stack">{project.skills.join(', ')}</span>}
        <Link className="link" to={`/projects/${project.slug}/`}>View case study<Icon name="arrowRight" /></Link>
      </div>
    </article>
  );
}
