import Contact from '../components/Contact';
import useDocumentMeta from '../hooks/useDocumentMeta';
import { site } from '../data/content';

export default function ContactPage() {
  useDocumentMeta(`Contact · ${site.name}`, '');
  return <Contact />;
}
