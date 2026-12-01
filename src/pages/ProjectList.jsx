import { Link, useSearchParams } from 'react-router-dom';
import Icon from '../components/Icon';
import ProjectCard from '../components/ProjectCard';
import useDocumentMeta from '../hooks/useDocumentMeta';
import useReveal from '../hooks/useReveal';
import { projects, site } from '../data/content';
import '../styles/projects.css';

const PER_PAGE = 12;
const PALETTES = ['a', 'b', 'c'];

export default function ProjectList() {
  const [params] = useSearchParams();
  const pages = Math.max(1, Math.ceil(projects.length / PER_PAGE));
  const page = Math.min(pages, Math.max(1, parseInt(params.get('page'), 10) || 1));
  const shown = projects.slice((page - 1) * PER_PAGE, page * PER_PAGE);

  useDocumentMeta(`Projects · ${site.name}`, '');
  useReveal(`projects-${page}`);

  return (
    <section className="sec-surface">
      <div className="wrap">
        <Link className="back" to="/#work"><Icon name="arrowLeft" />Back to home</Link>
        <div className="sh"><h2>All projects</h2><p>Shopify stores, storefront features and integrations I’ve built.</p></div>
        <div className="bento">
          {shown.length
            ? shown.map((p, i) => <ProjectCard key={p.slug} project={p} span="c6" palette={PALETTES[i % PALETTES.length]} />)
            : <p className="c12">No projects published yet.</p>}
        </div>
        {pages > 1 && (
          <div className="pager" role="navigation" aria-label="Pagination">
            {page > 1 && <Link className="btn ghost" to={`?page=${page - 1}`}>Previous</Link>}
            <span>Page {page} of {pages}</span>
            {page < pages && <Link className="btn ghost" to={`?page=${page + 1}`}>Next</Link>}
          </div>
        )}
      </div>
    </section>
  );
}
