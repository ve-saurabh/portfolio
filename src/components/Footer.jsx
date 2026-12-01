import { site } from '../data/content';

export default function Footer() {
  return (
    <footer>
      <div className="wrap">© {new Date().getFullYear()} {site.name}</div>
    </footer>
  );
}
