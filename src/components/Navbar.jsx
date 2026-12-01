import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import Icon from './Icon';
import useMagnetic from '../hooks/useMagnetic';
import useScrollFrame from '../hooks/useScrollFrame';
import { navSections, site } from '../data/content';

const darkMq = () => matchMedia('(prefers-color-scheme:dark)');
const currentMode = () => document.documentElement.dataset.theme || (darkMq().matches ? 'dark' : 'light');

/** Light/dark toggle, remembered across visits; tells the hero canvas to recolour. */
function ThemeToggle() {
  const [mode, setMode] = useState(currentMode);

  useEffect(() => {
    const mq = darkMq();
    const sync = () => setMode(currentMode());
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  const toggle = () => {
    const next = currentMode() === 'dark' ? 'light' : 'dark';
    document.documentElement.dataset.theme = next;
    try { localStorage.setItem('theme', next); } catch { /* storage unavailable */ }
    setMode(next);
    dispatchEvent(new Event('themechange'));
  };

  return (
    <button
      className="icon-btn"
      id="theme"
      type="button"
      data-mode={mode}
      aria-label={`Switch to ${mode === 'dark' ? 'light' : 'dark'} theme`}
      onClick={toggle}
    >
      <Icon name="moon" className="moon" />
      <Icon name="sun" className="sun" />
    </button>
  );
}

/** Active section: fixed on inner pages, scroll-spy on the home page. */
function useActiveSection(pathname) {
  const [spied, setSpied] = useState(null);
  const isHome = pathname === '/';

  useScrollFrame(() => {
    if (window.location.pathname !== '/') return;
    const vh = innerHeight;
    let current = null;
    navSections.forEach(([id]) => {
      const s = document.getElementById(id);
      if (s && s.getBoundingClientRect().top < vh * 0.4) current = id;
    });
    setSpied(current);
  });

  if (isHome) return spied;
  if (pathname.startsWith('/projects')) return 'work';
  if (pathname.startsWith('/contact')) return 'contact';
  return null;
}

export default function Navbar() {
  const { pathname } = useLocation();
  const active = useActiveSection(pathname);
  const talkRef = useMagnetic();

  return (
    <header className="top">
      <div className="wrap bar">
        <Link className="brand" to="/">
          <span className="mark" aria-hidden="true">{site.initials}</span>
          <span className="brand-name">{site.name}</span>
        </Link>
        <nav aria-label="Main">
          {navSections.map(([id, label]) => {
            const on = active === id;
            return (
              <Link key={id} to={`/#${id}`} className={on ? 'on' : undefined} aria-current={on && pathname !== '/' ? 'page' : undefined}>
                {label}
              </Link>
            );
          })}
        </nav>
        <div className="rgt">
          <ThemeToggle />
          <Link className="btn" to="/#contact" ref={talkRef}>Let’s talk</Link>
        </div>
      </div>
    </header>
  );
}
