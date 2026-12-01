import { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Navbar from './Navbar';
import Footer from './Footer';
import ScrollChrome from './ScrollChrome';
import PointerEffects from './PointerEffects';
import { ContactProvider } from '../context/ContactContext';

/** Scrolls to "#section" after navigation, or to the top on a new page. */
function useHashScroll() {
  const { pathname, hash, key } = useLocation();
  useEffect(() => {
    if (!hash) scrollTo(0, 0);
    else document.getElementById(decodeURIComponent(hash.slice(1)))?.scrollIntoView({ behavior: 'smooth' });
  }, [pathname, hash, key]); // key: clicking the same "#section" link again still scrolls.
}

export default function Layout() {
  useHashScroll();
  return (
    <ContactProvider>
      <ScrollChrome />
      <Navbar />
      <main id="top">
        <Outlet />
      </main>
      <Footer />
      <PointerEffects />
    </ContactProvider>
  );
}
