import { Link } from 'react-router-dom';
import Icon from '../components/Icon';
import useDocumentMeta from '../hooks/useDocumentMeta';
import { site } from '../data/content';

export default function NotFound() {
  useDocumentMeta(`Page not found · ${site.name}`, '');
  return (
    <section className="sec-surface">
      <div className="wrap">
        <div className="sh"><h2>Page not found</h2><p>The page you’re looking for doesn’t exist or has moved.</p></div>
        <Link className="btn" to="/">Back to home<Icon name="arrowRight" /></Link>
      </div>
    </section>
  );
}
