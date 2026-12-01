import { useCallback, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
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

/*
 * Mobile menu (below 900px, where the inline nav is hidden): a drawer that
 * slides in from the right. Rendered into <body> because the sticky header's
 * backdrop-filter would otherwise trap position:fixed inside the header.
 * Closes on link tap, overlay tap, Esc, or when the screen grows past 900px.
 */
function MobileMenu({ active, pathname }) {
  const [open, setOpen] = useState(false);
  const btnRef = useRef(null);
  const panelRef = useRef(null);
  const closeRef = useRef(null);

  const close = useCallback((restoreFocus = true) => {
    document.documentElement.classList.remove('mm-lock'); // unlock first so hash links can scroll
    setOpen(false);
    if (restoreFocus) btnRef.current?.focus();
  }, []);

  useEffect(() => {
    if (!open) return undefined;
    document.documentElement.classList.add('mm-lock');
    const raf = requestAnimationFrame(() => closeRef.current?.focus()); // after the drawer becomes visible
    const onKey = (e) => {
      if (e.key === 'Escape') { close(); return; }
      if (e.key !== 'Tab') return;
      const items = panelRef.current.querySelectorAll('a,button');
      const first = items[0], last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    };
    const mq = matchMedia('(min-width:901px)');
    const onWide = () => mq.matches && close(false);
    document.addEventListener('keydown', onKey);
    mq.addEventListener('change', onWide);
    return () => {
      cancelAnimationFrame(raf);
      document.removeEventListener('keydown', onKey);
      mq.removeEventListener('change', onWide);
      document.documentElement.classList.remove('mm-lock');
    };
  }, [open, close]);

  return (
    <>
      <button
        ref={btnRef}
        className="icon-btn menu-btn"
        type="button"
        aria-label="Open menu"
        aria-expanded={open}
        aria-controls="mobile-menu"
        onClick={() => setOpen(true)}
      >
        <Icon name="menu" />
      </button>
      {createPortal(
        <>
          <div className={`mm-overlay${open ? ' open' : ''}`} onClick={() => close()} aria-hidden="true" />
          <div
            id="mobile-menu"
            ref={panelRef}
            className={`mm${open ? ' open' : ''}`}
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
            inert={!open}
          >
            <div className="mm-head">
              <span className="mm-title">Menu</span>
              <button ref={closeRef} className="icon-btn" type="button" aria-label="Close menu" onClick={() => close()}>
                <Icon name="close" />
              </button>
            </div>
            <nav className="mm-nav" aria-label="Mobile">
              {navSections.map(([id, label]) => {
                const on = active === id;
                return (
                  <Link
                    key={id}
                    to={`/#${id}`}
                    className={on ? 'on' : undefined}
                    aria-current={on && pathname !== '/' ? 'page' : undefined}
                    onClick={() => close(false)}
                  >
                    {label}<Icon name="arrowRight" />
                  </Link>
                );
              })}
            </nav>
            <Link className="btn mm-cta" to="/#contact" onClick={() => close(false)}>Let’s talk<Icon name="arrowRight" /></Link>
          </div>
        </>,
        document.body,
      )}
    </>
  );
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
          <MobileMenu active={active} pathname={pathname} />
        </div>
      </div>
    </header>
  );
}
