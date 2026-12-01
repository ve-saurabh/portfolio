import Hero from '../components/Hero';
import Marquee from '../components/Marquee';
import Work from '../components/Work';
import About from '../components/About';
import Experience from '../components/Experience';
import Process from '../components/Process';
import Services from '../components/Services';
import Contact from '../components/Contact';
import useDocumentMeta from '../hooks/useDocumentMeta';
import useReveal from '../hooks/useReveal';
import { site } from '../data/content';
import '../styles/home.css';

export default function Home() {
  useDocumentMeta(`${site.name} — ${site.role}`, site.metaDescription);
  useReveal('home');
  return (
    <>
      <Hero />
      <Marquee />
      <Work />
      <About />
      <Experience />
      <Process />
      <Services />
      <Contact />
    </>
  );
}
