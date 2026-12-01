import { useState } from 'react';
import Icon from './Icon';
import useScrollFrame from '../hooks/useScrollFrame';
import { reduceMotion } from '../lib/motion';

/**
 * Top progress bar and back-to-top button. Both read --sp (scroll progress
 * 0..1), set on <html> like the original.
 */
export default function ScrollChrome() {
  const [showTop, setShowTop] = useState(false);

  useScrollFrame(() => {
    const root = document.documentElement;
    const max = root.scrollHeight - innerHeight;
    root.style.setProperty('--sp', max > 0 ? Math.min(1, scrollY / max) : 0);
    setShowTop(scrollY > 600);
  });

  return (
    <>
      <div className="progress" aria-hidden="true" />
      <button
        className={`totop${showTop ? ' show' : ''}`}
        id="totop"
        type="button"
        aria-label="Back to top"
        onClick={() => scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' })}
      >
        <svg className="ring" viewBox="0 0 44 44" aria-hidden="true">
          <circle cx="22" cy="22" r="20" style={{ stroke: 'var(--line)', strokeDashoffset: 0 }} />
          <circle cx="22" cy="22" r="20" />
        </svg>
        <Icon name="arrowUp" />
      </button>
    </>
  );
}
